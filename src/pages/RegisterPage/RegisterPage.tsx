import { useForm} from "react-hook-form"
import { registerCostumer} from "../../api/auth.api"
import { saveToStorage } from "../../utils/storage"
import { useNavigate } from "react-router-dom"
import paths from "../../routes/paths"
import type { SubmitHandler } from "react-hook-form"
import { 
  Container, 
  Card, 
  CardContent, 
  TextField, 
  Button, 
  Typography, 
  Box, 
  Link 
} from "@mui/material"
import PersonAddIcon from "@mui/icons-material/PersonAdd"

type InputsOfLogin = {
  email: string
  password: string
  customerName: string
}

export default function RegisterPage() {
    const navigate = useNavigate()
  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
  } = useForm<InputsOfLogin>()
  const onSubmit: SubmitHandler<InputsOfLogin> = async (data) => {
    return registerCostumer(data.customerName, data.email, data.password).then((response) => {
      saveToStorage("user", JSON.stringify(response.user))
      saveToStorage("token", response.token)

      navigate(paths.login)
    }).catch((error: any) => {
      console.error("Register failed:", error)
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
              <PersonAddIcon color="primary" sx={{ fontSize: 48, mb: 1 }} />
              <Typography variant="h4" fontWeight={700}>
                Register
              </Typography>
              <Typography variant="body2" color="text.secondary" sx={{ mt: 1 }}>
                Create a new account
              </Typography>
            </Box>

            <form onSubmit={handleSubmit(onSubmit)}>
              <Box sx={{ display: "flex", flexDirection: "column", gap: 2 }}>
                <TextField
                  label="Full Name"
                  type="text"
                  fullWidth
                  disabled={isSubmitting}
                  error={!!errors.customerName}
                  helperText={errors.customerName?.message}
                  {...register("customerName", {
                    required: "Required field",
                  })}
                />

                <TextField
                  label="Email"
                  type="email"
                  fullWidth
                  disabled={isSubmitting}
                  error={!!errors.email}
                  helperText={errors.email?.message}
                  {...register("email", {
                    required: "Required field",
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
                    required: "Required field",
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
                  {isSubmitting ? "Registering..." : "Register"}
                </Button>

                <Box sx={{ textAlign: "center", mt: 2 }}>
                  <Typography variant="body2" color="text.secondary">
                    Already have an account?{" "}
                    <Link
                      component="button"
                      type="button"
                      onClick={() => navigate(paths.login)}
                      sx={{ cursor: "pointer", textDecoration: "none" }}
                    >
                      Login here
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