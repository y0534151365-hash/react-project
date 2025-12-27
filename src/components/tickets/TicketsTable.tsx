import React from 'react';
import type { Ticket } from '../../types/ticket';
import { useNavigate } from 'react-router-dom';
import paths from '../../routes/paths';
import { 
    Box, 
    Paper, 
    Table, 
    TableBody, 
    TableCell, 
    TableContainer, 
    TableHead, 
    TableRow,
    Typography,
    Chip
} from '@mui/material';
import CircleIcon from '@mui/icons-material/Circle';
import TagIcon from '@mui/icons-material/Tag';
import SubjectIcon from '@mui/icons-material/Subject';
import PriorityHighIcon from '@mui/icons-material/PriorityHigh';
import AccessTimeIcon from '@mui/icons-material/AccessTime';
import InfoOutlinedIcon from '@mui/icons-material/InfoOutlined';
import { format } from 'date-fns';

interface TicketsTableProps {
    tickets: Ticket[];
}

const getStatusColor = (status: string | null) => {
    switch (status?.toLowerCase()) {
        case 'open': return '#10B981'; // Green
        case 'in progress': return '#F59E0B'; // Orange
        case 'closed': return '#6B7280'; // Gray
        default: return '#3B82F6'; // Blue
    }
};

const getPriorityColor = (priority: string | null) => {
    switch (priority?.toLowerCase()) {
        case 'high': return '#EF4444'; // Red
        case 'medium': return '#F59E0B'; // Orange
        case 'low': return '#10B981'; // Green
        default: return '#6B7280'; // Gray
    }
};

export default function TicketsTable({ tickets }: TicketsTableProps) { 
    const navigate = useNavigate();
    
    return (
        <TableContainer component={Paper} elevation={0} sx={{ borderRadius: 3, border: '1px solid', borderColor: 'divider' }}>
            <Table sx={{ minWidth: 650 }} aria-label="tickets table">
                <TableHead>
                    <TableRow>
                        <TableCell sx={{ color: 'text.secondary', fontWeight: 600, fontSize: '0.75rem', textTransform: 'uppercase' }}>
                            <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
                                <TagIcon sx={{ fontSize: 16 }} /> ID
                            </Box>
                        </TableCell>
                        <TableCell sx={{ color: 'text.secondary', fontWeight: 600, fontSize: '0.75rem', textTransform: 'uppercase' }}>
                            <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
                                <SubjectIcon sx={{ fontSize: 16 }} /> Subject
                            </Box>
                        </TableCell>
                        <TableCell sx={{ color: 'text.secondary', fontWeight: 600, fontSize: '0.75rem', textTransform: 'uppercase' }}>
                            <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
                                <InfoOutlinedIcon sx={{ fontSize: 16 }} /> Status
                            </Box>
                        </TableCell>
                        <TableCell sx={{ color: 'text.secondary', fontWeight: 600, fontSize: '0.75rem', textTransform: 'uppercase' }}>
                            <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
                                <PriorityHighIcon sx={{ fontSize: 16 }} /> Priority
                            </Box>
                        </TableCell>
                        <TableCell sx={{ color: 'text.secondary', fontWeight: 600, fontSize: '0.75rem', textTransform: 'uppercase' }}>
                            <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
                                <AccessTimeIcon sx={{ fontSize: 16 }} /> Created
                            </Box>
                        </TableCell>
                    </TableRow>
                </TableHead>
                <TableBody>
                    {tickets.map((ticket) => (
                        <TableRow
                            key={ticket.id}
                            hover
                            onClick={() => navigate(paths.ticketDetails(String(ticket.id)))}
                            sx={{ 
                                cursor: 'pointer',
                                '&:last-child td, &:last-child th': { border: 0 },
                                transition: 'background-color 0.2s'
                            }}
                        >
                            <TableCell component="th" scope="row">
                                <Typography variant="body2" fontWeight={600} color="primary">
                                    #{ticket.id}
                                </Typography>
                            </TableCell>
                            <TableCell>
                                <Typography variant="body2" fontWeight={500}>
                                    {ticket.subject}
                                </Typography>
                            </TableCell>
                            <TableCell>
                                <Typography 
                                    variant="body2" 
                                    sx={{ 
                                        color: getStatusColor(ticket.status_name),
                                        fontWeight: 600,
                                        textTransform: 'capitalize'
                                    }}
                                >
                                    {ticket.status_name}
                                </Typography>
                            </TableCell>
                            <TableCell>
                                <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
                                    <CircleIcon sx={{ fontSize: 8, color: getPriorityColor(ticket.priority_name) }} />
                                    <Typography variant="body2" sx={{ textTransform: 'capitalize' }}>
                                        {ticket.priority_name}
                                    </Typography>
                                </Box>
                            </TableCell>
                            <TableCell>
                                <Typography variant="body2" color="text.secondary">
                                    {format(new Date(ticket.created_at), 'dd.MM.yyyy, HH:mm')}
                                </Typography>
                            </TableCell>
                        </TableRow>
                    ))}
                </TableBody>
            </Table>
        </TableContainer>
    );
}