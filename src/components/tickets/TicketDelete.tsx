import {deleteTicket} from "../../api/tickets.api";
import { useNavigate } from "react-router-dom";
import { Button } from "@mui/material";
import DeleteIcon from "@mui/icons-material/Delete";
import { showConfirmDialog, showErrorAlert, showSuccessAlert } from "../../utils/alerts";

interface TicketDeleteProps {
    ticketId: string;
    onDeleteSuccess?: () => void;
}
export default function TicketDelete({ticketId, onDeleteSuccess}: TicketDeleteProps) {
    const navigate = useNavigate();
    const handleDelete = async () => {
        const confirmed = await showConfirmDialog(
            "Delete Ticket",
            "Are you sure you want to delete this ticket?",
            "Yes, Delete",
            "Cancel"
        );

        if (confirmed) {
            try {
                await deleteTicket(ticketId);
                showSuccessAlert("Success", "Ticket deleted successfully");
                navigate("/tickets");
                onDeleteSuccess && onDeleteSuccess();
            } catch (error) {
                showErrorAlert("Error", "Failed to delete ticket");
            }
        }
    };
    return (
        <Button 
            variant="outlined" 
            color="primary" // Changed from error to primary (blue)
            startIcon={<DeleteIcon />}
            onClick={handleDelete}
            fullWidth
        >
            Delete Ticket
        </Button>
    );
}