import React, { type ReactNode } from 'react';
import { Box } from '@mui/material';
import Topbar from './Topbar';
import SideNav from './SideNav';
import { motion } from 'framer-motion';

interface AppShellProps {
  children: ReactNode;
}

const DRAWER_WIDTH = 240;

export default function AppShell({ children }: AppShellProps) {
  const [mobileOpen, setMobileOpen] = React.useState(false);

  const handleDrawerToggle = () => {
    setMobileOpen(!mobileOpen);
  };

  return (
    <Box sx={{ display: 'flex', minHeight: '100vh' }}>
      <Topbar onMenuClick={handleDrawerToggle} />
      <SideNav 
        mobileOpen={mobileOpen} 
        onDrawerToggle={handleDrawerToggle}
        drawerWidth={DRAWER_WIDTH}
      />
      <Box
        component="main"
        sx={{
          flexGrow: 1,
          pt: { xs: 9, sm: 10 },
          px: { xs: 2, sm: 3, md: 4 },
          pb: 4,
          width: { sm: `calc(100% - ${DRAWER_WIDTH}px)` },
          minHeight: '100vh',
          backgroundColor: 'background.default',
          transition: 'all 0.3s ease-in-out',
        }}
      >
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          style={{ maxWidth: '1400px', margin: '0 auto' }}
        >
          {children}
        </motion.div>
      </Box>
    </Box>
  );
}
