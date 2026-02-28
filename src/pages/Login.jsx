import {
    Box,
    Button,
    FormControl,
    FormLabel,
    Input,
    FormErrorMessage,
    Heading,
    VStack,
    Container,
    useToast
} from "@chakra-ui/react"
import { useState } from "react"
import { useDispatch } from "react-redux"
import { login } from "../features/auth/authSlice"
import { useNavigate } from "react-router-dom"
import { useSelector } from "react-redux"
import { useEffect } from "react"

const Login = () => {
    const [phone, setPhone] = useState("")
    const [error, setError] = useState("")
    const dispatch = useDispatch()
    const navigate = useNavigate()
    const toast = useToast()
    const { isAuthenticated } = useSelector((state) => state.auth)

    useEffect(() => {
        if (isAuthenticated) {
            navigate("/main")
        }
    }, [isAuthenticated, navigate])
    const validatePhone = (value) => {
        if (!value) return "Phone number is required"
        if (!value.startsWith("+254")) return "Phone must start with +254"
        if (value.length !== 13) return "Invalid phone length"
        return ""
    }

    const handleLogin = () => {
        const validationError = validatePhone(phone)
        if (validationError) {
            setError(validationError)
            return
        }

        // Mock login logic
        if (phone === "+254712345678") {
            dispatch(login())
            toast({
                title: "Login Successful",
                status: "success",
                duration: 2000,
                isClosable: true,
            })
            navigate("/main")
        } else {
            setError("Invalid phone number")
        }
    }

    return (
        <Container maxW="md" mt={20}>
            <Box p={8} boxShadow="lg" borderRadius="lg">
                <VStack spacing={6}>
                    <Heading size="lg">Login</Heading>

                    <FormControl isInvalid={error}>
                        <FormLabel>Phone Number</FormLabel>
                        <Input
                            placeholder="+254712345678"
                            value={phone}
                            onChange={(e) => {
                                setPhone(e.target.value)
                                setError("")
                            }}
                        />
                        <FormErrorMessage>{error}</FormErrorMessage>
                    </FormControl>

                    <Button
                        colorScheme="blue"
                        width="full"
                        onClick={handleLogin}
                    >
                        Login
                    </Button>
                </VStack>
            </Box>
        </Container>
    )
}

export default Login