import { useEffect } from "react";
import { getStatuses } from "../../api/statuses.api";
import { selectStatuses } from"../../store/meta/meta.selectors";
import { useDispatch, useSelector } from "react-redux";
import { useState } from "react";
import CreateStatusesForm from "../../components/admin/CreateStatusForm";
import type {StatusAndPriority} from "../../types/meta";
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
import CategoryIcon from "@mui/icons-material/Category";

export default function AdminStatusesPage() {   
    const dispatch = useDispatch();
    const statuses = useSelector(selectStatuses);
    const [newStatus, setNewStatus] = useState<boolean>(false);
    const [loading, setLoading] = useState<boolean>(true);
    const [error, setError] = useState<string | null>(null);

    const loadStatuses = async () => {
        try {
            setLoading(true);
            setError(null);
            const res = await getStatuses();
            dispatch({ type: "meta/setStatuses", payload: res });
        } catch (err: any) {
            console.error("Failed to fetch statuses:", err);
            setError(err.message || "Failed to load statuses");
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        loadStatuses();
    }, [dispatch]);
     
 return (
    <Container maxWidth="lg" sx={{ py: 4 }}>
      <Box sx={{ display: "flex", justifyContent: "space-between", alignItems: "center", mb: 3 }}>
        <Box>
          <Typography variant="h4" fontWeight={600} gutterBottom>
            Manage Statuses
          </Typography>
          <Typography variant="body2" color="text.secondary">
            View and manage all statuses in the system
          </Typography>
        </Box>
        <Button
          variant="contained"
          startIcon={<AddIcon />}
          onClick={() => setNewStatus(true)}
        >
          Add Status
        </Button>
      </Box>

      <Loader isLoading={loading}>
        {error ? (
          <ErrorState message={`Error: ${error}`} onRetry={loadStatuses} />
        ) : statuses.length === 0 ? (
          <EmptyState message="No statuses available." />
        ) : (
          <Card elevation={2}>
            <CardContent>
              <List>
                {statuses.map((s: StatusAndPriority) => (
                  <ListItem 
                    key={s.id}
                    sx={{ 
                      borderBottom: "1px solid",
                      borderColor: "divider",
                      "&:last-child": { borderBottom: "none" }
                    }}
                  >
                    <ListItemText 
                      primary={
                        <Box sx={{ display: "flex", alignItems: "center", gap: 2 }}>
                          <CategoryIcon color="primary" fontSize="small" />
                          <Typography variant="body1" fontWeight={500}>
                            {s.name}
                          </Typography>
                        </Box>
                      }
                      secondary={`ID: ${s.id}`}
                    />
                    <Chip label={s.name} color="primary" variant="outlined" />
                  </ListItem>
                ))}
              </List>
            </CardContent>
          </Card>
        )}
      </Loader>

      <Dialog 
        open={newStatus} 
        onClose={() => setNewStatus(false)}
        maxWidth="sm"
        fullWidth
      >
        <DialogTitle>Add New Status</DialogTitle>
        <DialogContent>
          <CreateStatusesForm onClose={() => setNewStatus(false)} onSuccess={loadStatuses} />
        </DialogContent>
      </Dialog>
    </Container>
  )
}   