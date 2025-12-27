import {postUser} from "../../api/users.api";
import {useForm} from "react-hook-form";
import type { User } from "../../types/auth";
import type {Role, FormData} from "../../types/auth";
import { 
    TextField, 
    Button, 
    MenuItem, 
    Stack, 
    Box 
} from "@mui/material";
import PersonAddIcon from "@mui/icons-material/PersonAdd";

interface CreateUserFormProps {
    onClose?: () => void;
    onUserCreated?: (user: User) => void;
}

export default function CreateUserForm({onUserCreated}: CreateUserFormProps) {
    const { register, handleSubmit, formState: { errors,isSubmitting } } = useForm<FormData>({
        defaultValues: {
            name: "",
            email: "",
            password: "",
            role: "customer" as Role
        }
    });

    const onSubmit = async (data: FormData) => {    
        try {
            const payload: Partial<FormData> = {
                name: data.name,
                email: data.email,
                password: data.password,
                role: data.role
            };
            console.log("Submitting payload:", payload);
            await postUser(payload);       
            onUserCreated && onUserCreated(payload as User);
        } catch (error: any) {
            console.error("Failed to create user:", error);
            console.error("Error response:", error.response?.data);
        }
    };

    return (
        <Box sx={{ p: 2 }}>
            <form onSubmit={handleSubmit(onSubmit)}>    
                <Stack spacing={3}>
                    <TextField
                        label="Name"
                        type="text"
                        fullWidth
                        {...register("name", { required: "Name is required" })}
                        error={!!errors.name}
                        helperText={errors.name?.message}
                    />

                    <TextField
                        label="Email"
                        type="email"
                        fullWidth
                        {...register("email", { required: "Email is required" })}
                        error={!!errors.email}
                        helperText={errors.email?.message}
                    />

                    <TextField
                        label="Password"
                        type="password"
                        fullWidth
                        {...register("password", { required: "Password is required" })} 
                        error={!!errors.password}
                        helperText={errors.password?.message}
                    />

                    <TextField
                        select
                        label="Role"
                        fullWidth
                        {...register("role", { required: "Role is required" })}
                        defaultValue="customer"
                        error={!!errors.role}
                        helperText={errors.role?.message}
                    >
                        <MenuItem value="customer">Customer</MenuItem>
                        <MenuItem value="agent">Agent</MenuItem>
                        <MenuItem value="admin">Admin</MenuItem>
                    </TextField>

                    <Button 
                        type="submit" 
                        variant="contained" 
                        disabled={isSubmitting}
                        startIcon={<PersonAddIcon />}
                        size="large"
                        fullWidth
                    >
                        {isSubmitting ? "Creating..." : "Create User"}
                    </Button>
                </Stack>
            </form>
        </Box>
    );
}
