import { 
  Box, 
  Flex, 
  Heading, 
  Button, 
  Spacer 
} from "@chakra-ui/react"
import { useDispatch, useSelector } from "react-redux"
import { logout } from "../features/auth/authSlice"
import { useNavigate } from "react-router-dom"

const Navbar = () => {
  const dispatch = useDispatch()
  const navigate = useNavigate()
  const { isAuthenticated } = useSelector((state) => state.auth)

  const handleLogout = () => {
    dispatch(logout())
    navigate("/")
  }

  return (
    <Box bg="blue.600" px={6} py={4} boxShadow="md">
      <Flex align="center">
        <Heading
          size="md"
          color="white"
          cursor="pointer"
          onClick={() => navigate("/main")}
        >
          React Demo App
        </Heading>

        <Spacer />

        {isAuthenticated && (
          <Button 
            colorScheme="whiteAlpha" 
            variant="outline"
            onClick={handleLogout}
          >
            Logout
          </Button>
        )}
      </Flex>
    </Box>
  )
}

export default Navbar