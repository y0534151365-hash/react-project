import React from 'react';
import type { Ticket } from '../../types/ticket';
import { useNavigate } from 'react-router-dom';
import paths from '../../routes/paths';
import { Box, Card, CardContent, Typography, Chip, Stack } from '@mui/material';
import ConfirmationNumberIcon from '@mui/icons-material/ConfirmationNumber';
import AccessTimeIcon from '@mui/icons-material/AccessTime';
import FlagIcon from '@mui/icons-material/Flag';
import CategoryIcon from '@mui/icons-material/Category';
import EmailIcon from '@mui/icons-material/Email';
import { format } from 'date-fns';

interface TicketsGridProps {
    tickets: Ticket[];
}

const getPriorityColor = (priority: string | null) => {
    switch (priority?.toLowerCase()) {
        case 'high': return 'error';
        case 'medium': return 'warning';
        case 'low': return 'success';
        default: return 'default';
    }
};

const getStatusColor = (status: string | null) => {
    switch (status?.toLowerCase()) {
        case 'open': return 'info';
        case 'in progress': return 'warning';
        case 'closed': return 'success';
        default: return 'default';
    }
};

export default function TicketsGrid({ tickets }: TicketsGridProps) {
    const navigate = useNavigate();

    return (
        <Box sx={{ display: 'grid', gridTemplateColumns: { xs: '1fr', sm: 'repeat(2, 1fr)', lg: 'repeat(3, 1fr)' }, gap: 3 }}>
            {tickets.map((ticket) => (
                <Card 
                    key={ticket.id}
                    sx={{ 
                        cursor: 'pointer',
                        transition: 'all 0.3s ease',
                        '&:hover': { 
                            transform: 'translateY(-8px)', 
                            boxShadow: 6 
                        },
                        height: '100%',
                        display: 'flex',
                        flexDirection: 'column'
                    }}
                    onClick={() => navigate(paths.ticketDetails(String(ticket.id)))}
                >
                    <CardContent sx={{ flexGrow: 1, display: 'flex', flexDirection: 'column', gap: 2 }}>
                        {/* Header with ID */}
                        <Box sx={{ display: 'flex', alignItems: 'center', gap: 1, pb: 1, borderBottom: 1, borderColor: 'divider' }}>
                            <ConfirmationNumberIcon color="primary" />
                            <Typography variant="body2" color="text.secondary" fontWeight={600}>
                                Ticket #{ticket.id}
                            </Typography>
                        </Box>

                        {/* Title */}
                        <Typography 
                            variant="h6" 
                            fontWeight={600}
                            sx={{ 
                                overflow: 'hidden',
                                textOverflow: 'ellipsis',
                                display: '-webkit-box',
                                WebkitLineClamp: 2,
                                WebkitBoxOrient: 'vertical',
                                minHeight: '64px'
                            }}
                        >
                            {ticket.subject}
                        </Typography>

                        {/* Status and Priority Chips */}
                        <Stack direction="row" spacing={1} flexWrap="wrap" gap={1}>
                            <Chip 
                                icon={<CategoryIcon />}
                                label={ticket.status_name}
                                color={getStatusColor(ticket.status_name || '')}
                                size="small"
                                sx={{ fontWeight: 500 }}
                            />
                            <Chip 
                                icon={<FlagIcon />}
                                label={ticket.priority_name}
                                color={getPriorityColor(ticket.priority_name || '')}
                                size="small"
                                sx={{ fontWeight: 500 }}
                            />
                        </Stack>

                        {/* Email & Date Section */}
                        <Box sx={{ mt: 'auto', pt: 2, display: 'flex', flexDirection: 'column', gap: 1 }}>
                            <Box sx={{ display: 'flex', alignItems: 'center', gap: 1, color: 'text.secondary' }}>
                                <EmailIcon sx={{ fontSize: 18 }} />
                                <Typography variant="body2" sx={{ overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>
                                    {ticket.created_by}
                                </Typography>
                            </Box>
                            
                            <Box sx={{ display: 'flex', alignItems: 'center', gap: 1, color: 'text.secondary' }}>
                                <AccessTimeIcon sx={{ fontSize: 18 }} />
                                <Typography variant="body2">
                                    {format(new Date(ticket.created_at), 'dd.MM.yyyy, HH:mm')}
                                </Typography>
                            </Box>
                        </Box>
                    </CardContent>
                </Card>
            ))}
        </Box>
    );
}
