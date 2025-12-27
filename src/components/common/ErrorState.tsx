import React from "react";
import { Alert, Box, Button } from "@mui/material";
import RefreshIcon from "@mui/icons-material/Refresh";

type ErrorStateProps = {
  message?: string;
  onRetry?: () => void;
};

export const ErrorState: React.FC<ErrorStateProps> = ({ message = "An error occurred.", onRetry }) => {
  return (
    <Box sx={{ py: 3 }}>
      <Alert 
        severity="error" 
        sx={{ mb: 2 }}
        action={
          onRetry && (
            <Button 
              color="inherit" 
              size="small"
              startIcon={<RefreshIcon />}
              onClick={onRetry}
            >
              Try Again
            </Button>
          )
        }
      >
        {message}
      </Alert>
    </Box>
  );
};