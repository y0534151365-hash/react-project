import { useEffect } from "react";
import { getPriorities } from "../../api/priorities.api";
import { selectPriorities } from"../../store/meta/meta.selectors";
import { useDispatch, useSelector } from "react-redux";
import { useState } from "react";
import CreatePriorityForm from "../../components/admin/CreatePriorityForm";
import type { StatusAndPriority } from "../../types/meta";
import { Loader } from "../../components/common/Loader";
import { ErrorState } from "../../components/common/ErrorState";
import { EmptyState } from "../../components/common/EmptyState";
import { 
  Container, 
  Card, 
  CardContent, 
  Typography, 
  Box, 
  Button, 
  Dialog,
  DialogTitle,
  DialogContent,
  List,
  ListItem,
  ListItemText,
  Chip
} from "@mui/material";
import AddIcon from "@mui/icons-material/Add";
import FlagIcon from "@mui/icons-material/Flag";
import { showErrorAlert } from "../../utils/alerts";

export default function AdminPrioritiesPage() {   
    const dispatch = useDispatch();
    const priorities = useSelector(selectPriorities);
    const [newPriority, setNewPriority] = useState<boolean>(false);
    const [loading, setLoading] = useState<boolean>(true);
    const [error, setError] = useState<string | null>(null);
    
    const loadPriorities = async () => {
        try {
            setLoading(true);
            setError(null);
            const res = await getPriorities();
        
            dispatch({type: 'meta/setPriorities', payload: res});
        } catch (err: any) {
            console.error("Failed to fetch priorities:", err);
            setError(err.message || "Failed to load priorities");
             showErrorAlert("Error", "Failed to load priorities. Please try again.");
        } finally {
            setLoading(false);
        }
    };
    
    useEffect(() => {
        loadPriorities();
    }, [dispatch]);

    return (
        <Container maxWidth="lg" sx={{ py: 4 }}>
            <Box sx={{ display: "flex", justifyContent: "space-between", alignItems: "center", mb: 3 }}>
                <Box>
                    <Typography variant="h4" fontWeight={600} gutterBottom>
                        Manage Priorities
                    </Typography>
                    <Typography variant="body2" color="text.secondary">
                        View and manage all priorities in the system
                    </Typography>
                </Box>
                <Button
                    variant="contained"
                    startIcon={<AddIcon />}
                    onClick={() => setNewPriority(true)}
                >
                    Add Priority
                </Button>
            </Box>
            
            <Loader isLoading={loading}>
                {error ? (
                    <ErrorState message={`Error: ${error}`} onRetry={loadPriorities} />
                ) : priorities.length === 0 ? (
                    <EmptyState message="No priorities available." />
                ) : (
                    <Card elevation={2}>
                        <CardContent>
                            <List>
                                {priorities.map((priority: StatusAndPriority) => (
                                    <ListItem 
                                        key={priority.id}
                                        sx={{ 
                                            borderBottom: "1px solid",
                                            borderColor: "divider",
                                            "&:last-child": { borderBottom: "none" }
                                        }}
                                    >
                                        <ListItemText 
                                            primary={
                                                <Box sx={{ display: "flex", alignItems: "center", gap: 2 }}>
                                                    <FlagIcon color="error" fontSize="small" />
                                                    <Typography variant="body1" fontWeight={500}>
                                                        {priority.name}
                                                    </Typography>
                                                </Box>
                                            }
                                            secondary={`ID: ${priority.id}`}
                                        />
                                        <Chip label={priority.name} color="error" variant="outlined" />
                                    </ListItem>
                                ))}
                            </List>
                        </CardContent>
                    </Card>
                )}
            </Loader>
        
            <Dialog 
                open={newPriority} 
                onClose={() => setNewPriority(false)}
                maxWidth="sm"
                fullWidth
            >
                <DialogTitle>Add New Priority</DialogTitle>
                <DialogContent>
                    <CreatePriorityForm onClose={() => setNewPriority(false)} onSuccess={loadPriorities} />
                </DialogContent>
            </Dialog>
        </Container>
    );


}