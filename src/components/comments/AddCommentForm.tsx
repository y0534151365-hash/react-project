import React from "react";
import { useForm } from "react-hook-form";
import { addCommentToTicket } from "../../api/comments.api";
import type { Comment } from "../../types/comment";
import { Box, TextField, IconButton, Paper } from "@mui/material";
import SendIcon from '@mui/icons-material/Send';

interface AddCommentFormProps {
  ticketId: string | number;
  onClose: () => void;
  onCommentAdded?: () => void;
}

export const AddCommentForm: React.FC<AddCommentFormProps> = ({ ticketId, onClose, onCommentAdded }) => {
  const { register, 
    handleSubmit, 
    reset, 
    formState:{errors ,isSubmitting}, 
} = useForm<{content: string}>();


  const onSubmit = async (data: {content: string}) => {
    try {
      await addCommentToTicket(ticketId, { content: data.content } as Comment);
      reset();
      onCommentAdded && onCommentAdded();
      onClose();
    } catch (error) {
      console.error("Error adding comment:", error);
    }
  };

  return (
    <Paper 
      elevation={3}
      sx={{ 
        p: 2, 
        borderRadius: 3,
        backgroundColor: 'background.paper',
        border: '1px solid',
        borderColor: 'divider'
      }}
    >
      <form onSubmit={handleSubmit(onSubmit)}>
        <Box sx={{ display: 'flex', gap: 1, alignItems: 'flex-start' }}>
          <TextField
            {...register("content", { 
              required: "Content is required",
              minLength: {value: 2, message: "Content must be at least 2 characters long"},
              maxLength: {value: 1000, message: "Content must be at most 1000 characters long"}
            })}
            multiline
            rows={2}
            fullWidth
            placeholder="Type your comment..."
            variant="outlined"
            error={!!errors.content}
            helperText={errors.content?.message}
            sx={{
              '& .MuiOutlinedInput-root': {
                borderRadius: 2,
              }
            }}
          />
          <IconButton 
            type="submit" 
            disabled={isSubmitting}
            color="primary"
            sx={{ 
              mt: 0.5,
              bgcolor: 'primary.main',
              color: 'white',
              '&:hover': {
                bgcolor: 'primary.dark',
              },
              '&:disabled': {
                bgcolor: 'action.disabledBackground',
              }
            }}
          >
            <SendIcon />
          </IconButton>
        </Box>
      </form>
    </Paper>
  );
};
export default AddCommentForm;