import {useForm} from "react-hook-form";
import {createPriority} from "../../api/priorities.api";
import type {StatusAndPriority} from "../../types/meta";
import { TextField, Button, Stack, Box } from "@mui/material";
import AddIcon from "@mui/icons-material/Add";
import { showErrorAlert } from "../../utils/alerts";

interface CreatePriorityFormProps {
    onClose?: () => void;
    onSuccess?: () => void;
}

export default function CreatePriorityForm({ onClose, onSuccess }: CreatePriorityFormProps) {
    const { register, handleSubmit, formState: { errors, isSubmitting } } = useForm<StatusAndPriority>({
        defaultValues: {
            name: "",
            id: 0
        }
    });

    const onSubmit = async (data: StatusAndPriority) => {
        try {
            await createPriority(data);
            onSuccess && onSuccess();
            onClose && onClose();
        } catch (error) {
             showErrorAlert("Error", "Failed to create priority,there is already a priority with this name. Please try again.");
        }
    };

    return (
        <Box sx={{ pt: 1 }}>
            <form onSubmit={handleSubmit(onSubmit)}>
                <Stack spacing={3}>
                    <TextField
                        label="Priority Name"
                        fullWidth
                        {...register("name", { required: "Name is required" })}
                        error={!!errors.name}
                        helperText={errors.name?.message}
                        autoFocus
                    />
                    
                    <Button 
                        type="submit" 
                        variant="contained" 
                        disabled={isSubmitting}
                        startIcon={<AddIcon />}
                        size="large"
                        fullWidth
                    >
                        {isSubmitting ? "Creating..." : "Create Priority"}
                    </Button>
                </Stack>
            </form>
        </Box>
    );
}