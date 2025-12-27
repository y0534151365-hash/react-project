import {createTicket} from "../../api/tickets.api";
import { useForm } from "react-hook-form";
import { useNavigate } from "react-router-dom";
import paths from "../../routes/paths";
import type { createTicketDTO } from "../../types/ticket";
import { 
  Container, 
  Card, 
  CardContent, 
  TextField, 
  Button, 
  Typography, 
  Box, 
  Stack 
} from "@mui/material";
import AddIcon from "@mui/icons-material/Add";


export default function NewTicketPage() {
    const { register, handleSubmit, formState: { errors,isSubmitting } } = useForm<createTicketDTO>();
    const navigate = useNavigate();
    const onSubmit = async (data: createTicketDTO) => {
        try {
            await createTicket(data);
            navigate(paths.Tickets);
        } catch (error) {
            console.error("Error creating ticket:", error);
        }
    };
    return (
        <Container maxWidth="md" sx={{ py: 4 }}>
            <Box sx={{ mb: 3 }}>
                <Typography variant="h4" fontWeight={600} gutterBottom>
                    Create New Ticket
                </Typography>
                <Typography variant="body2" color="text.secondary">
                    Fill in the following details to create a new service ticket
                </Typography>
            </Box>

            <Card elevation={2}>
                <CardContent sx={{ p: 4 }}>
                    <form onSubmit={handleSubmit(onSubmit)}>
                        <Stack spacing={3}>
                            <TextField
                                label="Subject"
                                fullWidth
                                disabled={isSubmitting}
                                error={!!errors.subject}
                                helperText={errors.subject?.message}
                                {...register("subject", { 
                                    required: "Subject is required",
                                    minLength: {value: 2, message: "Subject must be at least 2 characters"},
                                    maxLength: {value: 100, message: "Subject can be up to 100 characters"}
                                })}
                            />

                            <TextField
                                label="Description"
                                fullWidth
                                multiline
                                rows={6}
                                disabled={isSubmitting}
                                error={!!errors.description}
                                helperText={errors.description?.message}
                                {...register("description", { 
                                    required: "Description is required",
                                    minLength: {value: 10, message: "Description must be at least 10 characters"},
                                    maxLength: {value: 1000, message: "Description can be up to 1000 characters"}
                                })}
                            />
                            <Button
                                type="submit"
                                variant="contained"
                                size="large"
                                disabled={isSubmitting}
                                startIcon={<AddIcon />}
                                fullWidth
                            >
                                {isSubmitting ? "Creating Ticket..." : "Create Ticket"}
                            </Button>
                        </Stack>
                    </form>
                </CardContent>
            </Card>
        </Container>
    );
}