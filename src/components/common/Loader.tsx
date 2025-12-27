import React from "react";
import { Box, CircularProgress, Typography } from "@mui/material";

type LoaferProps = {
  children?: React.ReactNode;
  isLoading: boolean;
};

export const Loader: React.FC<LoaferProps> = ({ children, isLoading }) => {
    if (isLoading) {
        return (
            <Box 
                sx={{ 
                    display: "flex", 
                    flexDirection: "column",
                    alignItems: "center", 
                    justifyContent: "center", 
                    minHeight: "300px",
                    gap: 2
                }}
            >
                <CircularProgress size={48} />
                <Typography variant="body2" color="text.secondary">
                    Loading...
                </Typography>
            </Box>
        );
    }
    return <>{children}</>;
};