import { useForm} from "react-hook-form"
import { login } from "../../api/auth.api"
import React from "react"
import { useNavigate } from "react-router-dom"
import paths from "../../routes/paths"
import type { SubmitHandler } from "react-hook-form"
import { useDispatch } from "react-redux"
import { loginSuccess } from "../../store/auth/auth.slice"
import { saveToStorage } from "../../utils/storage"
import { 
  Container, 
  Card, 
  CardContent, 
  TextField, 
  Button, 
  Typography, 
  Box, 
  Link,
  Alert 
} from "@mui/material"
import LoginIcon from "@mui/icons-material/Login"
import { showErrorAlert } from "../../utils/alerts"

type InputsOfLogin = {
  email: string
  password: string
}

export default function LoginPage() {
    const navigate = useNavigate()
    const dispatch = useDispatch()
  const {
    register,
    handleSubmit,
    watch,
    setError,
    formState: { errors, isSubmitting },
  } = useForm<InputsOfLogin>()

  const onSubmit: SubmitHandler<InputsOfLogin> = async (data) => {

    return login(data.email, data.password).then((response) => {
             if (!response?.token || !response?.user) {
        setError("password", { type: "manual", message: "אימייל או סיסמה לא נכונים" })
         showErrorAlert("Error", "Failed to login. Please check your credentials and try again.");
        return
    }
      dispatch(loginSuccess({token: response.token,user: response.user,}))
      navigate(paths.dashboard)
    }).catch((error) => {
      console.error("Login failed:", error)
      showErrorAlert("Error", "Failed to login. Please check your credentials and try again.");
    })
  }
    return (
    <Box
      sx={{
        minHeight: "100vh",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        bgcolor: "background.default",
      }}
    >
      <Container maxWidth="xs">
        <Card elevation={6}>
          <CardContent sx={{ p: 4 }}>
            <Box sx={{ textAlign: "center", mb: 3 }}>
              <LoginIcon color="primary" sx={{ fontSize: 48, mb: 1 }} />
              <Typography variant="h4" fontWeight={700}>
                Login
              </Typography>
              <Typography variant="body2" color="text.secondary" sx={{ mt: 1 }}>
                Enter your credentials to continue
              </Typography>
            </Box>

            <form onSubmit={handleSubmit(onSubmit)}>
              <Box sx={{ display: "flex", flexDirection: "column", gap: 2 }}>
                <TextField
                  label="Email"
                  type="email"
                  fullWidth
                  disabled={isSubmitting}
                  error={!!errors.email}
                  helperText={errors.email?.message}
                  {...register("email", {
                    required: "Email is required",
                    pattern: {
                      value: /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/,
                      message: "Invalid email address",
                    },
                  })}
                />

                <TextField
                  label="Password"
                  type="password"
                  fullWidth
                  disabled={isSubmitting}
                  error={!!errors.password}
                  helperText={errors.password?.message}
                  {...register("password", {
                    required: "Password is required",
                    minLength: {
                      value: 6,
                      message: "Password must be at least 6 characters",
                    },
                    maxLength: {
                      value: 20,
                      message: "Password can be up to 20 characters",
                    },
                  })}
                />

                <Button
                  type="submit"
                  variant="contained"
                  size="large"
                  disabled={isSubmitting}
                  fullWidth
                  sx={{ mt: 1 }}
                >
                  {isSubmitting ? "Logging in..." : "Login"}
                </Button>

                <Box sx={{ textAlign: "center", mt: 2 }}>
                  <Typography variant="body2" color="text.secondary">
                    Don't have an account?{" "}
                    <Link
                      component="button"
                      type="button"
                      onClick={() => navigate(paths.register)}
                      sx={{ cursor: "pointer", textDecoration: "none" }}
                    >
                      Register here
                    </Link>
                  </Typography>
                </Box>
              </Box>
            </form>
          </CardContent>
        </Card>
      </Container>
    </Box>
  )
}