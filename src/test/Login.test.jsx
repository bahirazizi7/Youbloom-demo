
import { render, screen, fireEvent } from "@testing-library/react"
import { Provider } from "react-redux"
import { BrowserRouter } from "react-router-dom"
import configureStore from "redux-mock-store"
import Login from "../pages/Login"
import { ChakraProvider } from "@chakra-ui/react"

const mockStore = configureStore([])

describe("Login Page", () => {
  let store

  beforeEach(() => {
    store = mockStore({
      auth: { isAuthenticated: false }
    })
    store.dispatch = jest.fn()
  })

  test("shows error for empty phone number", () => {
    render(
      <Provider store={store}>
        <ChakraProvider>
          <BrowserRouter>
            <Login />
          </BrowserRouter>
        </ChakraProvider>
      </Provider>
    )

    const loginButton = screen.getByRole("button", { name: /login/i })
    fireEvent.click(loginButton)

    expect(screen.getByText(/phone number is required/i)).toBeInTheDocument()
  })

  test("shows error for invalid phone format", () => {
    render(
      <Provider store={store}>
        <ChakraProvider>
          <BrowserRouter>
            <Login />
          </BrowserRouter>
        </ChakraProvider>
      </Provider>
    )

    const input = screen.getByPlaceholderText("+254712345678")
    fireEvent.change(input, { target: { value: "+1234567890" } })

    const loginButton = screen.getByRole("button", { name: /login/i })
    fireEvent.click(loginButton)

    expect(screen.getByText(/phone must start with \+254/i)).toBeInTheDocument()
  })

  test("accepts valid phone number and dispatches login", () => {
    render(
      <Provider store={store}>
        <ChakraProvider>
          <BrowserRouter>
            <Login />
          </BrowserRouter>
        </ChakraProvider>
      </Provider>
    )

    const input = screen.getByPlaceholderText("+254712345678")
    fireEvent.change(input, { target: { value: "+254712345678" } })

    const loginButton = screen.getByRole("button", { name: /login/i })
    fireEvent.click(loginButton)

    // Expect dispatch to have been called
    expect(store.dispatch).toHaveBeenCalled()
    // Error message should not appear
    expect(screen.queryByText(/invalid phone/i)).not.toBeInTheDocument()
  })
})