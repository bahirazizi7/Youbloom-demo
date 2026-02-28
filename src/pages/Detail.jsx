import {
  Box,
  Heading,
  Text,
  Spinner,
  Button,
  Stack,
  Card,
  CardBody,
} from "@chakra-ui/react"
import { useEffect, useState } from "react"
import { useParams, useNavigate } from "react-router-dom"
import axios from "axios"

const Detail = () => {
  const { id } = useParams()
  const navigate = useNavigate()

  const [user, setUser] = useState(null)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState("")

  useEffect(() => {
    const fetchUser = async () => {
      try {
        const response = await axios.get(
          `https://jsonplaceholder.typicode.com/users/${id}`
        )
        setUser(response.data)
      } catch (err) {
        setError("Failed to fetch user details")
      } finally {
        setLoading(false)
      }
    }

    fetchUser()
  }, [id])

  if (loading) {
    return (
      <Box textAlign="center" mt={20}>
        <Spinner size="xl" />
      </Box>
    )
  }

  if (error) {
    return (
      <Box textAlign="center" mt={20}>
        <Text color="red.500">{error}</Text>
      </Box>
    )
  }

  return (
    <Box mt={10}>
      <Button mb={6} onClick={() => navigate(-1)}>
        Back
      </Button>

      <Card>
        <CardBody>
          <Stack spacing={3}>
            <Heading size="md">{user.name}</Heading>
            <Text><strong>Email:</strong> {user.email}</Text>
            <Text><strong>Phone:</strong> {user.phone}</Text>
            <Text><strong>Website:</strong> {user.website}</Text>
            <Text>
              <strong>Company:</strong> {user.company?.name}
            </Text>
            <Text>
              <strong>Address:</strong> {user.address?.city}
            </Text>
          </Stack>
        </CardBody>
      </Card>
    </Box>
  )
}

export default Detail