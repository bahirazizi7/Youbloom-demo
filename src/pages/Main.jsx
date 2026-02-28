import {
  Box,
  Heading,
  Spinner,
  Text,
  VStack,
  Card,
  CardBody,
  Stack,
  Input,
  InputGroup,
  InputLeftElement,
} from "@chakra-ui/react"
import { SearchIcon } from "@chakra-ui/icons"
import { useEffect, useState } from "react"
import { useNavigate } from "react-router-dom"
import axios from "axios"

const Main = () => {
  const [users, setUsers] = useState([])
  const [search, setSearch] = useState("")
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState("")
  const navigate = useNavigate()

  useEffect(() => {
    const fetchUsers = async () => {
      try {
        const response = await axios.get(
          "https://jsonplaceholder.typicode.com/users"
        )
        setUsers(response.data)
      } catch (err) {
        setError("Failed to fetch users")
      } finally {
        setLoading(false)
      }
    }

    fetchUsers()
  }, [])

  // 🔎 Filter logic
  const filteredUsers = users.filter((user) =>
    user.name.toLowerCase().includes(search.toLowerCase())
  )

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
      <Heading mb={6}>Users List</Heading>

      {/* 🔎 Search Input */}
      <InputGroup mb={6}>
        <InputLeftElement pointerEvents="none">
          <SearchIcon color="gray.400" />
        </InputLeftElement>
        <Input
          placeholder="Search users..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
        />
      </InputGroup>

      {/* Users List */}
      <VStack spacing={4} align="stretch">
        {filteredUsers.length > 0 ? (
          filteredUsers.map((user) => (
            <Card
              key={user.id}
              cursor="pointer"
              _hover={{ shadow: "md" }}
              onClick={() => navigate(`/detail/${user.id}`)}
            >
              <CardBody>
                <Stack>
                  <Text fontWeight="bold">{user.name}</Text>
                  <Text fontSize="sm" color="gray.600">
                    {user.email}
                  </Text>
                </Stack>
              </CardBody>
            </Card>
          ))
        ) : (
          <Text>No users found.</Text>
        )}
      </VStack>
    </Box>
  )
}

export default Main