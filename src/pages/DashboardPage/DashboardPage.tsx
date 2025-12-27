import { useNavigate } from "react-router-dom";
import { useSelector, useDispatch } from "react-redux";
import { useEffect } from "react";
import paths from "../../routes/paths";
import type { User } from "../../types/auth";
import { selectCurrentUser, selectIsAuthenticated } from "../../store/auth/auth.selectors";
import { selectAllTickets } from "../../store/tickets/tickets.selectors";
import { selectStatuses, selectPriorities } from "../../store/meta/meta.selectors";
import { getTickets } from "../../api/tickets.api";
import { getStatuses } from "../../api/statuses.api";
import { getPriorities } from "../../api/priorities.api";
import { fetchTicketsStart, fetchTicketsSuccess, fetchTicketsFailure } from "../../store/tickets/tickets.slice";
import { setStatuses, setPriorities } from "../../store/meta/meta.slice";
import { Container, Card, CardContent, Typography, Box, Stack, useTheme, Grid } from "@mui/material";
import DashboardIcon from "@mui/icons-material/Dashboard";
import ConfirmationNumberIcon from "@mui/icons-material/ConfirmationNumber";
import PeopleIcon from "@mui/icons-material/People";
import FlagIcon from "@mui/icons-material/Flag";
import CategoryIcon from "@mui/icons-material/Category";
import AddIcon from "@mui/icons-material/Add";
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer } from 'recharts';

export default function DashboardPage() {
    
    const IscurrentUser = useSelector(selectIsAuthenticated);
    const currentUser = useSelector(selectCurrentUser);
    const tickets = useSelector(selectAllTickets);
    const statuses = useSelector(selectStatuses);
    const priorities = useSelector(selectPriorities);
    const navigate = useNavigate();
    const theme = useTheme();
    const dispatch = useDispatch();

    useEffect(() => {
        if (currentUser?.role === 'admin') {
            // Fetch tickets for chart
            dispatch(fetchTicketsStart());
            getTickets()
                .then(data => dispatch(fetchTicketsSuccess(data)))
                .catch(err => dispatch(fetchTicketsFailure(err.message)));

            // Fetch statuses for chart labels
            if (statuses.length === 0) {
                getStatuses().then(data => dispatch(setStatuses(data)));
            }
            
            // Fetch priorities for chart labels
            if (priorities.length === 0) {
                getPriorities().then(data => dispatch(setPriorities(data)));
            }
        }
    }, [currentUser, dispatch, statuses.length, priorities.length]);

    let userObj: User;
    if (!IscurrentUser) {
        navigate(paths.login);
        return null;
    }

    // Calculate ticket stats by status
    const statusChartData = statuses.map(status => {
        const count = tickets.filter(t => t.status_name === status.name).length;
        return {
            name: status.name,
            count: count
        };
    });

    // Calculate ticket stats by priority
    const priorityChartData = priorities.map(priority => {
        const count = tickets.filter(t => t.priority_name === priority.name).length;
        return {
            name: priority.name,
            count: count
        };
    });

    if (IscurrentUser) {
        userObj = currentUser as User;
        return (
            <Container maxWidth="lg" sx={{ py: 4 }}>
                <Stack spacing={4}>
                    {/* Welcome Card */}
                    <Card elevation={2}>
                        <CardContent>
                            <Box sx={{ display: "flex", alignItems: "center", gap: 2, mb: 2 }}>
                                <DashboardIcon color="primary" sx={{ fontSize: 40 }} />
                                <Box>
                                    <Typography variant="h4" fontWeight={600}>
                                        Welcome, {userObj.name}!
                                    </Typography>
                                    <Typography variant="body1" color="text.secondary">
                                        Your Role: {userObj.role}
                                    </Typography>
                                </Box>
                            </Box>
                        </CardContent>
                    </Card>

                    {/* Statistics Charts */}
                    {currentUser?.role === "admin" && (
                        <Stack direction={{ xs: 'column', md: 'row' }} spacing={4}>
                            <Box sx={{ flex: 1, minWidth: 0 }}>
                                <Card elevation={3} sx={{ borderRadius: 4, height: '100%' }}>
                                    <CardContent sx={{ p: 4 }}>
                                        <Typography variant="h5" fontWeight={600} gutterBottom sx={{ mb: 4 }}>
                                            Tickets by Status
                                        </Typography>
                                        <Box sx={{ height: 320, width: '100%' }}>
                                            <ResponsiveContainer width="100%" height="100%">
                                                <BarChart data={statusChartData} margin={{ top: 20, right: 30, left: 20, bottom: 5 }}>
                                                    <CartesianGrid strokeDasharray="3 3" vertical={false} />
                                                    <XAxis 
                                                        dataKey="name" 
                                                        axisLine={false}
                                                        tickLine={false}
                                                        tick={{ fill: theme.palette.text.secondary }}
                                                        dy={10}
                                                    />
                                                    <YAxis 
                                                        allowDecimals={false} 
                                                        axisLine={false}
                                                        tickLine={false}
                                                        tick={{ fill: theme.palette.text.secondary }}
                                                    />
                                                    <Tooltip 
                                                        cursor={{ fill: 'transparent' }}
                                                        contentStyle={{ 
                                                            borderRadius: 8, 
                                                            border: 'none', 
                                                            boxShadow: theme.shadows[3] 
                                                        }}
                                                    />
                                                    <Legend wrapperStyle={{ paddingTop: '20px' }} />
                                                    <Bar 
                                                        dataKey="count" 
                                                        fill={theme.palette.primary.main} 
                                                        name="Tickets" 
                                                        radius={[4, 4, 0, 0]}
                                                        barSize={60}
                                                    />
                                                </BarChart>
                                            </ResponsiveContainer>
                                        </Box>
                                    </CardContent>
                                </Card>
                            </Box>
                            <Box sx={{ flex: 1, minWidth: 0 }}>
                                <Card elevation={3} sx={{ borderRadius: 4, height: '100%' }}>
                                    <CardContent sx={{ p: 4 }}>
                                        <Typography variant="h5" fontWeight={600} gutterBottom sx={{ mb: 4 }}>
                                            Tickets by Priority
                                        </Typography>
                                        <Box sx={{ height: 320, width: '100%' }}>
                                            <ResponsiveContainer width="100%" height="100%">
                                                <BarChart data={priorityChartData} margin={{ top: 20, right: 30, left: 20, bottom: 5 }}>
                                                    <CartesianGrid strokeDasharray="3 3" vertical={false} />
                                                    <XAxis 
                                                        dataKey="name" 
                                                        axisLine={false}
                                                        tickLine={false}
                                                        tick={{ fill: theme.palette.text.secondary }}
                                                        dy={10}
                                                    />
                                                    <YAxis 
                                                        allowDecimals={false} 
                                                        axisLine={false}
                                                        tickLine={false}
                                                        tick={{ fill: theme.palette.text.secondary }}
                                                    />
                                                    <Tooltip 
                                                        cursor={{ fill: 'transparent' }}
                                                        contentStyle={{ 
                                                            borderRadius: 8, 
                                                            border: 'none', 
                                                            boxShadow: theme.shadows[3] 
                                                        }}
                                                    />
                                                    <Legend wrapperStyle={{ paddingTop: '20px' }} />
                                                    <Bar 
                                                        dataKey="count" 
                                                        fill={theme.palette.secondary.main} 
                                                        name="Tickets" 
                                                        radius={[4, 4, 0, 0]}
                                                        barSize={60}
                                                    />
                                                </BarChart>
                                            </ResponsiveContainer>
                                        </Box>
                                    </CardContent>
                                </Card>
                            </Box>
                        </Stack>
                    )}

                    {/* Admin Actions */}
                    {currentUser?.role === "admin" && (
                        <Box>
                        <Typography variant="h5" fontWeight={600} gutterBottom>
                            Admin Panel
                        </Typography>
                        <Typography variant="body2" color="text.secondary" sx={{ mb: 3 }}>
                            Manage users and system settings here.
                        </Typography>
                        <Box sx={{ display: "grid", gridTemplateColumns: { xs: "1fr", sm: "repeat(2, 1fr)", md: "repeat(4, 1fr)" }, gap: 2 }}>
                                <Card 
                                    sx={{ 
                                        cursor: "pointer", 
                                        transition: "transform 0.2s, box-shadow 0.2s",
                                        "&:hover": { transform: "translateY(-4px)", boxShadow: 4 }
                                    }}
                                    onClick={() => navigate(paths.Tickets)}
                                >
                                    <CardContent>
                                        <Box sx={{ textAlign: "center" }}>
                                            <ConfirmationNumberIcon color="primary" sx={{ fontSize: 48, mb: 1 }} />
                                            <Typography variant="h6" fontWeight={600}>All Tickets</Typography>
                                        </Box>
                                    </CardContent>
                                </Card>
                                <Card 
                                    sx={{ 
                                        cursor: "pointer", 
                                        transition: "transform 0.2s, box-shadow 0.2s",
                                        "&:hover": { transform: "translateY(-4px)", boxShadow: 4 }
                                    }}
                                    onClick={() => navigate(paths.users)}
                                >
                                    <CardContent>
                                        <Box sx={{ textAlign: "center" }}>
                                            <PeopleIcon color="primary" sx={{ fontSize: 48, mb: 1 }} />
                                            <Typography variant="h6" fontWeight={600}>Manage Users</Typography>
                                        </Box>
                                    </CardContent>
                                </Card>
                                <Card 
                                    sx={{ 
                                        cursor: "pointer", 
                                        transition: "transform 0.2s, box-shadow 0.2s",
                                        "&:hover": { transform: "translateY(-4px)", boxShadow: 4 }
                                    }}
                                    onClick={() => navigate(paths.statuses)}
                                >
                                    <CardContent>
                                        <Box sx={{ textAlign: "center" }}>
                                            <CategoryIcon color="primary" sx={{ fontSize: 48, mb: 1 }} />
                                            <Typography variant="h6" fontWeight={600}>Manage Statuses</Typography>
                                        </Box>
                                    </CardContent>
                                </Card>
                                <Card 
                                    sx={{ 
                                        cursor: "pointer", 
                                        transition: "transform 0.2s, box-shadow 0.2s",
                                        "&:hover": { transform: "translateY(-4px)", boxShadow: 4 }
                                    }}
                                    onClick={() => navigate(paths.priorities)}
                                >
                                    <CardContent>
                                        <Box sx={{ textAlign: "center" }}>
                                            <FlagIcon color="primary" sx={{ fontSize: 48, mb: 1 }} />
                                            <Typography variant="h6" fontWeight={600}>Manage Priorities</Typography>
                                        </Box>
                                    </CardContent>
                                </Card>
                        </Box>
                    </Box>
                )}

                {/* Agent Actions */}
                {currentUser?.role==="agent" && (
                    <Box>
                        <Typography variant="h5" fontWeight={600} gutterBottom>
                            Agent Panel
                        </Typography>
                        <Typography variant="body2" color="text.secondary" sx={{ mb: 3 }}>
                            Manage tickets and view your assigned tasks.
                        </Typography>
                        <Box sx={{ display: "grid", gridTemplateColumns: { xs: "1fr", sm: "repeat(2, 1fr)", md: "repeat(4, 1fr)" }, gap: 2 }}>
                                <Card 
                                    sx={{ 
                                        cursor: "pointer", 
                                        transition: "transform 0.2s, box-shadow 0.2s",
                                        "&:hover": { transform: "translateY(-4px)", boxShadow: 4 }
                                    }}
                                    onClick={() => navigate(paths.Tickets)}
                                >
                                    <CardContent>
                                        <Box sx={{ textAlign: "center" }}>
                                            <ConfirmationNumberIcon color="primary" sx={{ fontSize: 48, mb: 1 }} />
                                            <Typography variant="h6" fontWeight={600}>My Tickets</Typography>
                                        </Box>
                                    </CardContent>
                                </Card>
                        </Box>
                    </Box>
                )}
                {/* Customer Actions */}
                {currentUser?.role==="customer" && (
                    <Box>
                        <Typography variant="h5" fontWeight={600} gutterBottom>
                            Customer Panel
                        </Typography>
                        <Typography variant="body2" color="text.secondary" sx={{ mb: 3 }}>
                            Create and view your tickets here.
                        </Typography>
                        <Box sx={{ display: "grid", gridTemplateColumns: { xs: "1fr", sm: "repeat(2, 1fr)" }, gap: 2 }}>
                                <Card 
                                    sx={{ 
                                        cursor: "pointer", 
                                        transition: "transform 0.2s, box-shadow 0.2s",
                                        "&:hover": { transform: "translateY(-4px)", boxShadow: 4 }
                                    }}
                                    onClick={() => navigate(paths.Tickets)}
                                >
                                    <CardContent>
                                        <Box sx={{ textAlign: "center" }}>
                                            <ConfirmationNumberIcon color="primary" sx={{ fontSize: 48, mb: 1 }} />
                                            <Typography variant="h6" fontWeight={600}>My Tickets</Typography>
                                        </Box>
                                    </CardContent>
                                </Card>
                                <Card
                                    sx={{ 
                                        cursor: "pointer", 
                                        transition: "transform 0.2s, box-shadow 0.2s",
                                        "&:hover": { transform: "translateY(-4px)", boxShadow: 4 }
                                    }}
                                    onClick={() => navigate(paths.newTicket)}
                                >
                                    <CardContent>
                                        <Box sx={{ textAlign: "center" }}>
                                            <AddIcon color="primary" sx={{ fontSize: 48, mb: 1 }} />
                                            <Typography variant="h6" fontWeight={600}>New Ticket</Typography>
                                        </Box>
                                    </CardContent>
                                </Card>
                        </Box>
                    </Box>
                )}
            </Stack>
        </Container>
        
    ) }
}

