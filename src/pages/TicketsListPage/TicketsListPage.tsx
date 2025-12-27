import { useEffect, useState } from "react";
import { getTickets } from "../../api/tickets.api";
import { useSelector, useDispatch } from "react-redux";
import { selectAllTickets, selectTicketLoading, selectTicketError } from "../../store/tickets/tickets.selectors";
import { fetchTicketsSuccess, fetchTicketsStart, fetchTicketsFailure } from "../../store/tickets/tickets.slice";
import TicketsTable from "../../components/tickets/TicketsTable";
import TicketsGrid from "../../components/tickets/TicketsGrid";
import { Loader } from "../../components/common/Loader";
import { ErrorState } from "../../components/common/ErrorState";
import { EmptyState } from "../../components/common/EmptyState";
import { Container, Typography, Box, ToggleButton, ToggleButtonGroup, Paper } from "@mui/material";
import ViewListIcon from '@mui/icons-material/ViewList';
import GridViewIcon from '@mui/icons-material/GridView';

export default function TicketsListPage() {
    const dispatch = useDispatch();
    const tickets = useSelector(selectAllTickets);
    const loading = useSelector(selectTicketLoading);
    const error = useSelector(selectTicketError);
    const [viewMode, setViewMode] = useState<'list' | 'grid'>('list');

    const loadTickets = () => {
        dispatch(fetchTicketsStart());
        getTickets().then((data) => {
            dispatch(fetchTicketsSuccess(data));
        }).catch((error) => {
            dispatch(fetchTicketsFailure(error.message));
        });
    };

    useEffect(() => {
        loadTickets();
    }, [dispatch]);

    const handleViewChange = (event: React.MouseEvent<HTMLElement>, newView: 'list' | 'grid' | null) => {
        if (newView !== null) {
            setViewMode(newView);
        }
    };

    return (
        <Container maxWidth="lg" sx={{ py: 4 }}>
            <Box sx={{ mb: 4, display: 'flex', justifyContent: 'space-between', alignItems: 'flex-end' }}>
                <Box>
                    <Typography variant="h4" fontWeight={700} gutterBottom color="text.primary">
                        All Tickets
                    </Typography>
                    <Typography variant="body1" color="text.secondary">
                        View and manage support tickets
                    </Typography>
                </Box>
                
                <Paper 
                    elevation={0} 
                    sx={{ 
                        p: 0.5,
                        bgcolor: 'background.paper',
                        border: '1px solid',
                        borderColor: 'divider',
                        borderRadius: 3,
                        display: 'flex'
                    }}
                >
                    <ToggleButtonGroup
                        value={viewMode}
                        exclusive
                        onChange={handleViewChange}
                        aria-label="view mode"
                        size="small"
                        sx={{ 
                            gap: 0.5,
                            '& .MuiToggleButton-root': { 
                                border: 'none',
                                borderRadius: 2,
                                px: 2,
                                py: 0.8,
                                color: 'text.secondary',
                                transition: 'all 0.2s ease-in-out',
                                '&.Mui-selected': {
                                    bgcolor: 'success.main', // Green as requested/implied
                                    color: 'white',
                                    boxShadow: '0 2px 4px rgba(16, 185, 129, 0.2)',
                                    '&:hover': {
                                        bgcolor: 'success.dark',
                                    }
                                },
                                '&:hover': {
                                    bgcolor: 'action.hover',
                                }
                            }
                        }}
                    >
                        <ToggleButton value="list" aria-label="list view">
                            <ViewListIcon sx={{ mr: 1, fontSize: 20 }} />
                            <Typography variant="button" sx={{ textTransform: 'none', fontWeight: 600 }}>
                                List
                            </Typography>
                        </ToggleButton>
                        <ToggleButton value="grid" aria-label="grid view">
                            <GridViewIcon sx={{ mr: 1, fontSize: 20 }} />
                            <Typography variant="button" sx={{ textTransform: 'none', fontWeight: 600 }}>
                                Grid
                            </Typography>
                        </ToggleButton>
                    </ToggleButtonGroup>
                </Paper>
            </Box>

            <Loader isLoading={loading}>
                {error ? (
                    <ErrorState message={`Error: ${error}`} onRetry={loadTickets} />
                ) : tickets.length === 0 ? (
                    <EmptyState message="No tickets available." />
                ) : (
                    viewMode === 'list' ? (
                        <TicketsTable tickets={tickets} />
                    ) : (
                        <TicketsGrid tickets={tickets} />
                    )
                )}
            </Loader>
        </Container>
    );
}
    





