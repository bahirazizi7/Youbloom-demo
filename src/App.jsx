import { BrowserRouter, Routes, Route } from "react-router-dom"
import Login from "./pages/Login"
import Main from "./pages/Main"
import Detail from "./pages/Detail"
import Navbar from "./components/Navbar"
import ProtectedRoute from "./components/ProtectedRoute"
import { Box } from "@chakra-ui/react"

function App() {
  return (
    <BrowserRouter>
      <Navbar />
      <Box maxW="1200px" mx="auto" p={4}>
        <Routes>
          <Route path="/" element={<Login />} />

          <Route
            path="/main"
            element={
              <ProtectedRoute>
                <Main />
              </ProtectedRoute>
            }
          />

          <Route
            path="/detail/:id"
            element={
              <ProtectedRoute>
                <Detail />
              </ProtectedRoute>
            }
          />
        </Routes>
      </Box>
    </BrowserRouter>
  )
}

export default App