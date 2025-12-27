import React from 'react';
import { Box, Container, Typography, Button, Stack, Paper } from '@mui/material';
import { useNavigate } from 'react-router-dom';
import paths from '../../routes/paths';
import SupportAgentIcon from '@mui/icons-material/SupportAgent';

export default function LandingPage() {
  const navigate = useNavigate();

  return (
    <Box
      sx={{
        minHeight: '100vh',
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        justifyContent: 'center',
        bgcolor: 'background.default',
        p: 3,
      }}
    >
      <Container maxWidth="md">
        <Box sx={{ textAlign: 'center', mb: 8 }}>
          <Box
            sx={{
              display: 'inline-flex',
              p: 2,
              borderRadius: '50%',
              bgcolor: 'primary.light',
              color: 'white',
              mb: 3,
              boxShadow: 3,
            }}
          >
            <SupportAgentIcon sx={{ fontSize: 64 }} />
          </Box>
          <Typography
            variant="h2"
            component="h1"
            fontWeight={800}
            color="primary.main"
            gutterBottom
            sx={{ 
              background: 'linear-gradient(45deg, #0EA5E9 30%, #14B8A6 90%)',
              WebkitBackgroundClip: 'text',
              WebkitTextFillColor: 'transparent',
            }}
          >
            HelpDesk System
          </Typography>
          <Typography variant="h5" color="text.secondary" sx={{ mb: 4, maxWidth: 600, mx: 'auto' }}>
            Efficiently manage support tickets, track issues, and provide excellent customer service.
          </Typography>
          
          <Stack
            direction={{ xs: 'column', sm: 'row' }}
            spacing={2}
            justifyContent="center"
          >
            <Button
              variant="contained"
              size="large"
              onClick={() => navigate(paths.login)}
              sx={{ px: 4, py: 1.5, fontSize: '1.1rem', borderRadius: 2 }}
            >
              Login
            </Button>
            <Button
              variant="outlined"
              size="large"
              onClick={() => navigate(paths.register)}
              sx={{ px: 4, py: 1.5, fontSize: '1.1rem', borderRadius: 2, borderWidth: 2 }}
            >
              Register
            </Button>
          </Stack>
        </Box>

        <Box sx={{ display: 'grid', gridTemplateColumns: { xs: '1fr', md: 'repeat(3, 1fr)' }, gap: 3 }}>
          <Paper elevation={0} sx={{ p: 3, textAlign: 'center', borderRadius: 4, bgcolor: 'white' }}>
            <Typography variant="h6" fontWeight={600} gutterBottom color="primary">
              Ticket Management
            </Typography>
            <Typography variant="body2" color="text.secondary">
              Create, update, and track support tickets with ease.
            </Typography>
          </Paper>
          <Paper elevation={0} sx={{ p: 3, textAlign: 'center', borderRadius: 4, bgcolor: 'white' }}>
            <Typography variant="h6" fontWeight={600} gutterBottom color="secondary">
              Real-time Updates
            </Typography>
            <Typography variant="body2" color="text.secondary">
              Get instant notifications on ticket status changes.
            </Typography>
          </Paper>
          <Paper elevation={0} sx={{ p: 3, textAlign: 'center', borderRadius: 4, bgcolor: 'white' }}>
            <Typography variant="h6" fontWeight={600} gutterBottom color="info.main">
              User Roles
            </Typography>
            <Typography variant="body2" color="text.secondary">
              Dedicated portals for Admins, Agents, and Customers.
            </Typography>
          </Paper>
        </Box>
      </Container>
    </Box>
  );
}
