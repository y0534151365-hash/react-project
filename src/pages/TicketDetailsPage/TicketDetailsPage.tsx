import { useParams } from "react-router-dom";
import { getTicketById } from "../../api/tickets.api";
import { useEffect, useState } from "react";
import { useDispatch } from "react-redux";
import { useSelector } from "react-redux";
import { selectTicket , fetchTicketsFailure} from "../../store/tickets/tickets.slice";
import {selectSelectedTicket} from "../../store/tickets/tickets.selectors";
import {AddCommentForm} from "../../components/comments/AddCommentForm";
import CommentsList from "../../components/comments/CommentsList";
import {selectAuthRole} from "../../store/auth/auth.selectors";
import TicketDelete from "../../components/tickets/TicketDelete";
import UpdateTicketForm from "../../components/tickets/UpdateTicketForm";
import { Loader } from "../../components/common/Loader";
import { ErrorState } from "../../components/common/ErrorState";
import { 
  Container, 
  Card, 
  CardContent, 
  Typography, 
  Box, 
  Chip, 
  Stack, 
  Button, 
  Divider
} from "@mui/material";
import InfoIcon from "@mui/icons-material/Info";
import PersonIcon from "@mui/icons-material/Person";
import CalendarTodayIcon from "@mui/icons-material/CalendarToday";
import CommentIcon from "@mui/icons-material/Comment";
import EditIcon from "@mui/icons-material/Edit";


export default function TicketDetailsPage() {
    const { id } = useParams<{ id: string }>();
    const dispatch = useDispatch();
    const authRole = useSelector(selectAuthRole);
    const ticket = useSelector(selectSelectedTicket);
    const [toggleAddComment, setToggleAddComment] = useState(false);
    const [showUpdateForm, setShowUpdateForm] = useState(false);
    const [refreshComments, setRefreshComments] = useState(false);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState<string | null>(null);
    const role = useSelector(selectAuthRole);
    
    const refreshTicket = () => {
        if (id) {
            setLoading(true);
            setError(null);
            getTicketById(id).then((data) => {
                dispatch(selectTicket(data));
                setLoading(false);
            }).catch((error) => {
                dispatch(fetchTicketsFailure(error.message));
                setError(error.message || "Failed to load ticket");
                setLoading(false);
            });
        }
    };
    
    useEffect(() => {
        refreshTicket();
        return () => {
            dispatch(selectTicket(null));
        };
    }, [id, dispatch]);
return (
    <Container maxWidth="lg" sx={{ py: 4, overflow: 'hidden' }}>
        <Loader isLoading={loading}>
            {error ? (
                <ErrorState message={`Error: ${error}`} onRetry={refreshTicket} />
            ) : ticket ? (
                <Box sx={{ display: "grid", gridTemplateColumns: { xs: "1fr", md: "5fr 7fr" }, gap: 3, overflow: 'visible' }}>
                    {/* Ticket Details Card */}
                    <Box sx={{ width: "100%" }}>
                        <Card elevation={2}>
                            <CardContent>
                                <Box sx={{ display: "flex", alignItems: "center", gap: 1, mb: 2 }}>
                                    <InfoIcon color="primary" />
                                    <Typography variant="h5" fontWeight={600}>
                                        Ticket #{ticket.id}
                                    </Typography>
                                </Box>

                                <Stack spacing={2}>
                                    <Box>
                                        <Typography variant="subtitle2" color="text.secondary" gutterBottom>
                                            Subject
                                        </Typography>
                                        <Typography variant="body1" fontWeight={500}>
                                            {ticket.subject}
                                        </Typography>
                                    </Box>

                                    <Box>
                                        <Typography variant="subtitle2" color="text.secondary" gutterBottom>
                                            Description
                                        </Typography>
                                        <Typography variant="body2">
                                            {ticket.description}
                                        </Typography>
                                    </Box>

                                    <Divider />

                                    <Box sx={{ display: "flex", gap: 1 }}>
                                        <Chip label={ticket.status_name} color="primary" variant="outlined" />
                                        <Chip label={ticket.priority_name} color="error" variant="outlined" />
                                    </Box>
                                    {role !== "customer" && (
                                    <Box>
                                        <Box sx={{ display: "flex", alignItems: "center", gap: 1, mb: 1 }}>
                                            <PersonIcon fontSize="small" color="action" />
                                            <Typography variant="body2" color="text.secondary">
                                                Created by: {ticket.created_by}
                                            </Typography>
                                        </Box>
                                        <Box sx={{ display: "flex", alignItems: "center", gap: 1 }}>
                                            <PersonIcon fontSize="small" color="action" />
                                            <Typography variant="body2" color="text.secondary">
                                                Assigned to: {ticket.assigned_to || "Not assigned"}
                                            </Typography>
                                        </Box>
                                    </Box>)}

                                    <Box>
                                        <Box sx={{ display: "flex", alignItems: "center", gap: 1, mb: 1 }}>
                                            <CalendarTodayIcon fontSize="small" color="action" />
                                            <Typography variant="body2" color="text.secondary">
                                                Created: {new Date(ticket.created_at).toLocaleString("en-US")}
                                            </Typography>
                                        </Box>
                                        <Box sx={{ display: "flex", alignItems: "center", gap: 1 }}>
                                            <CalendarTodayIcon fontSize="small" color="action" />
                                            <Typography variant="body2" color="text.secondary">
                                                Updated: {ticket.updated_at ? new Date(ticket.updated_at).toLocaleString("en-US") : "Not available"}
                                            </Typography>
                                        </Box>
                                    </Box>

                                    {authRole !== "customer" && (
                                        <Button
                                            variant="outlined"
                                            startIcon={<EditIcon />}
                                            onClick={() => setShowUpdateForm(!showUpdateForm)}
                                            fullWidth
                                        >
                                            Edit Status/Priority
                                        </Button>
                                    )}

                                    {(authRole === "admin" || authRole === "agent") && (
                                        <TicketDelete ticketId={String(ticket.id)} />
                                    )}

                                    {showUpdateForm && (
                                        <UpdateTicketForm 
                                            open={showUpdateForm}
                                            ticketId={String(ticket.id)} 
                                            initialData={{
                                                status_id: ticket.status_id, 
                                                priority_id: ticket.priority_id, 
                                                assigned_to: ticket.assigned_to
                                            }} 
                                            onClose={() => setShowUpdateForm(false)} 
                                            onTicketUpdated={refreshTicket} 
                                            role={authRole} 
                                        />
                                    )}
                                </Stack>
                            </CardContent>
                        </Card>
                    </Box>

                    {/* Comments Section */}
                    <Box sx={{ width: "100%" }}>
                        <Card elevation={2} sx={{ height: "100%", display: "flex", flexDirection: "column" }}>
                            <CardContent sx={{ flexGrow: 1, display: "flex", flexDirection: "column" }}>
                                <Box sx={{ display: "flex", alignItems: "center", gap: 1, mb: 2 }}>
                                    <CommentIcon color="primary" />
                                    <Typography variant="h6" fontWeight={600}>
                                        Comments
                                    </Typography>
                                </Box>

                                <Box sx={{ flexGrow: 1, overflowY: "auto", mb: 2 }}>
                                    <CommentsList ticketId={ticket.id} refreshTrigger={refreshComments} />
                                </Box>

                                <Box>
                                    <Button
                                        variant="contained"
                                        startIcon={<CommentIcon />}
                                        onClick={() => setToggleAddComment(!toggleAddComment)}
                                        fullWidth
                                    >
                                        Add Comment
                                    </Button>
                                    {toggleAddComment && (
                                        <Box sx={{ mt: 2 }}>
                                            <AddCommentForm 
                                                ticketId={ticket.id} 
                                                onClose={() => setToggleAddComment(false)} 
                                                onCommentAdded={() => setRefreshComments(!refreshComments)} 
                                            />
                                        </Box>
                                    )}
                                </Box>
                            </CardContent>
                        </Card>
                    </Box>
                </Box>
            ) : null}
        </Loader>
    </Container>
);
}
