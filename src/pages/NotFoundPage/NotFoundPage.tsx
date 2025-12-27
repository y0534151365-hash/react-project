//page not fount

import { useNavigate } from 'react-router-dom';
import { useSelector } from 'react-redux';
import { selectIsAuthenticated } from '../../store/auth/auth.selectors';
import { haveTokenInStorage } from '../../utils/storage';
import paths from '../../routes/paths';
import { Box, Container, Typography, Button, Paper } from '@mui/material';
import ErrorOutlineIcon from '@mui/icons-material/ErrorOutline';
import HomeIcon from '@mui/icons-material/Home';
import LoginIcon from '@mui/icons-material/Login';
import { motion } from 'framer-motion';

export default function NotFoundPage() {
    const navigate = useNavigate();
    const isAuthenticated = useSelector(selectIsAuthenticated);
    const hasToken = haveTokenInStorage();
    const isLoggedIn = isAuthenticated || hasToken;
    
    return (
        <Box
            sx={{
                minHeight: "100vh",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                bgcolor: "background.default",
                p: 3
            }}
        >
            <Container maxWidth="sm">
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.5 }}
                >
                    <Paper 
                        elevation={3} 
                        sx={{ 
                            p: 6, 
                            textAlign: "center", 
                            borderRadius: 4,
                            background: 'rgba(255, 255, 255, 0.9)',
                            backdropFilter: 'blur(10px)'
                        }}
                    >
                        <motion.div
                            initial={{ scale: 0 }}
                            animate={{ scale: 1 }}
                            transition={{ delay: 0.2, type: "spring", stiffness: 200 }}
                        >
                            <Box 
                                sx={{ 
                                    display: 'inline-flex', 
                                    p: 3, 
                                    borderRadius: '50%', 
                                    bgcolor: 'error.light', 
                                    color: 'white',
                                    mb: 3,
                                    boxShadow: '0 4px 12px rgba(239, 68, 68, 0.2)'
                                }}
                            >
                                <ErrorOutlineIcon sx={{ fontSize: 64 }} />
                            </Box>
                        </motion.div>

                        <Typography variant="h1" fontWeight={800} color="primary" sx={{ fontSize: "4rem", mb: 1 }}>
                            404
                        </Typography>
                        
                        <Typography variant="h5" fontWeight={600} color="text.primary" sx={{ mb: 2 }}>
                            Page Not Found
                        </Typography>
                        
                        <Typography variant="body1" color="text.secondary" sx={{ mb: 4 }}>
                            Oops! The page you are looking for might have been removed, had its name changed, or is temporarily unavailable.
                        </Typography>

                        <Box sx={{ display: "flex", gap: 2, justifyContent: "center" }}>
                            <Button
                                variant="contained"
                                size="large"
                                startIcon={isLoggedIn ? <HomeIcon /> : <LoginIcon />}
                                onClick={() => navigate(isLoggedIn ? paths.dashboard : paths.login)}
                                sx={{ 
                                    px: 4,
                                    py: 1.5,
                                    borderRadius: 2,
                                    textTransform: 'none',
                                    fontSize: '1.1rem'
                                }}
                            >
                                {isLoggedIn ? 'Back to Dashboard' : 'Go to Login'}
                            </Button>
                        </Box>
                    </Paper>
                </motion.div>
            </Container>
        </Box>
    );
}   
