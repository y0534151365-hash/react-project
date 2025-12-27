import { useEffect } from "react";
import {useForm} from "react-hook-form";
import {updateTicket} from "../../api/tickets.api";
import type {updateTicketDTO} from "../../types/ticket";
import type { StatusAndPriority } from "../../types/meta";
import type { User } from "../../types/auth";
import { getPriorities } from "../../api/priorities.api";
import { getStatuses } from "../../api/statuses.api";
import { getAgents } from "../../api/users.api";
import { showSuccessAlert, showErrorAlert } from "../../utils/alerts";
import { 
    Dialog, 
    DialogTitle, 
    DialogContent, 
    DialogActions, 
    Button, 
    TextField, 
    MenuItem,
    Stack,
    Box,
    Typography,
    IconButton
} from "@mui/material";
import CloseIcon from "@mui/icons-material/Close";
import SaveIcon from "@mui/icons-material/Save";
import { useState } from "react";


interface UpdateTicketFormProps {
    ticketId: string;
    role?: string;
    initialData: updateTicketDTO;
    onClose?: () => void;
    onTicketUpdated?: () => void;
    open: boolean;
}
export default function UpdateTicketForm({ticketId, role, initialData, onClose, onTicketUpdated, open}: UpdateTicketFormProps) {
    const { register, handleSubmit, formState: { errors,isSubmitting } } = useForm<updateTicketDTO>({
        defaultValues: initialData
    });
    const [changedpriority, setChangedPriority] = useState<StatusAndPriority[]>([]);
    const [changedstatus, setChangedStatus] = useState<StatusAndPriority[]>([]);
    const [changeagent, setChangeAgent] = useState<User[]>([]);
    useEffect( () => {
        const fetchData = async () => {
            try {
                const [priorities, statuses] = await Promise.all([
                    getPriorities(),
                    getStatuses()
                ]);
                if(role=="admin"){
                    try {
                        const agentsData  = await getAgents();
                        setChangeAgent(agentsData);
                    } catch (error) {
                        console.error("Failed to fetch agents:", error);
                    }
                }
                return { priorities, statuses };
            } catch (error) {
                console.error("Error fetching priorities or statuses:", error);
                return { priorities: [], statuses: [] };
            }
        };
        fetchData().then(({ priorities, statuses }) => {
            setChangedPriority(priorities);
            setChangedStatus(statuses);
        });
        
    }, [role]);
        

    const onSubmit = async (data: updateTicketDTO) => {
        try {
            // Filter null fields - don't send them to server
            // and agent doesn't send assigned_to at all
            const payload: Partial<updateTicketDTO> = {};
            if (data.status_id !== null && data.status_id !== undefined) {
                payload.status_id = data.status_id;
            }
            if (data.priority_id !== null && data.priority_id !== undefined) {
                payload.priority_id = data.priority_id;
            }
            if (role === "admin" && data.assigned_to !== null && data.assigned_to !== undefined) {
                payload.assigned_to = data.assigned_to;
            }
            // Don't send assigned_to at all - only admin can change it
            
            console.log("Submitting payload:", payload);
            await updateTicket(Number(ticketId), payload as updateTicketDTO);
            showSuccessAlert("Success", "Ticket updated successfully!");
            onTicketUpdated && onTicketUpdated();
            onClose && onClose();
        } catch (error: any) {
            console.error("Failed to update ticket:", error);
            console.error("Error response:", error.response?.data);
            const errorMessage = error.response?.data?.message || "Failed to update ticket";
            showErrorAlert("Error", errorMessage);
        }
    };

    return (
        <Dialog 
            open={open} 
            onClose={onClose}
            maxWidth="sm"
            fullWidth
            PaperProps={{
                sx: {
                    borderRadius: 2,
                    boxShadow: 4
                }
            }}
        >
            <DialogTitle>
                <Box sx={{ display: "flex", alignItems: "center", justifyContent: "space-between" }}>
                    <Typography variant="h6" fontWeight={600}>
                        Edit Ticket
                    </Typography>
                    <IconButton onClick={onClose} size="small">
                        <CloseIcon />
                    </IconButton>
                </Box>
            </DialogTitle>
            
            <form onSubmit={handleSubmit(onSubmit)}>
                <DialogContent dividers>
                    <Stack spacing={3}>
                        {(role !== "customer") && (
                            <>
                                <TextField
                                    select
                                    label="Status"
                                    fullWidth
                                    {...register("status_id", { valueAsNumber: true })}
                                    defaultValue={initialData.status_id || ""}
                                    error={!!errors.status_id}
                                    helperText={errors.status_id?.message}
                                >
                                    <MenuItem value="">Select Status</MenuItem>
                                    {changedstatus.map((status) => (
                                        <MenuItem key={status.id} value={status.id}>
                                            {status.name}
                                        </MenuItem>
                                    ))}
                                </TextField>

                                <TextField
                                    select
                                    label="Priority"
                                    fullWidth
                                    {...register("priority_id", { valueAsNumber: true })}
                                    defaultValue={initialData.priority_id || ""}
                                    error={!!errors.priority_id}
                                    helperText={errors.priority_id?.message}
                                >
                                    <MenuItem value="">Select Priority</MenuItem>
                                    {changedpriority.map((priority) => (
                                        <MenuItem key={priority.id} value={priority.id}>
                                            {priority.name}
                                        </MenuItem>
                                    ))}
                                </TextField>
                            </>
                        )}

                        {role === "admin" && (
                            <TextField
                                select
                                label="Assign to Agent"
                                fullWidth
                                {...register("assigned_to", { valueAsNumber: true })}
                                defaultValue={initialData.assigned_to || ""}
                                error={!!errors.assigned_to}
                                helperText={errors.assigned_to?.message}
                            >
                                <MenuItem value="">Select Agent</MenuItem>
                                {changeagent.map((agent) => (
                                    <MenuItem key={agent.id} value={agent.id}>
                                        {agent.name}
                                    </MenuItem>
                                ))}
                            </TextField>
                        )}
                    </Stack>
                </DialogContent>

                <DialogActions sx={{ px: 3, py: 2 }}>
                    <Button onClick={onClose} variant="outlined">
                        Cancel
                    </Button>
                    <Button 
                        type="submit" 
                        variant="contained" 
                        disabled={isSubmitting}
                        startIcon={<SaveIcon />}
                    >
                        {isSubmitting ? "Saving..." : "Save Changes"}
                    </Button>
                </DialogActions>
            </form>
        </Dialog>
    );
}

