import {useState, useEffect} from "react";
import {getComments} from "../../api/comments.api";
import type { Comment } from "../../types/comment";
import { Box, Typography, Stack, Avatar, Paper, CircularProgress } from "@mui/material";
import { useSelector } from "react-redux";
import { selectCurrentUser } from "../../store/auth/auth.selectors";

interface CommentsListProps {
    ticketId: string | number;
    refreshTrigger?: boolean;
}

const CommentsList: React.FC<CommentsListProps> = ({ ticketId, refreshTrigger }) => {
    const [comments, setComments] = useState<Comment[]>([]);
    const [loading, setLoading] = useState<boolean>(false);
    const [error, setError] = useState<string | null>(null);
    const currentUser = useSelector(selectCurrentUser);
    
    useEffect(() => {
        setLoading(true);
        getComments(ticketId)
            .then((data) => {
                setComments(data);
                setLoading(false);
            })
            .catch((err) => {
                setError(err.message || 'Failed to load comments');
                setLoading(false);
            });
    }, [ticketId, refreshTrigger]);
    
    if (loading) {
        return (
            <Box sx={{ display: 'flex', justifyContent: 'center', py: 4 }}>
                <CircularProgress />
            </Box>
        );
    }
    
    if (error) {
        return (
            <Box sx={{ textAlign: 'center', py: 4 }}>
                <Typography color="error">Error: {error}</Typography>
            </Box>
        );
    }
    
    if (comments.length === 0) {
        return (
            <Box sx={{ textAlign: 'center', py: 4 }}>
                <Typography color="text.secondary">No comments yet</Typography>
            </Box>
        );
    }
    
    return (
        <Stack spacing={3} sx={{ maxHeight: '500px', overflowY: 'auto', pr: 1, p: 2 }}>
            {comments.map((comment) => {
                const isOwnComment = currentUser?.id === comment.author_id;
                
                return (
                    <Box
                        key={comment.id}
                        sx={{
                            display: 'flex',
                            flexDirection: 'column',
                            alignItems: isOwnComment ? 'flex-end' : 'flex-start',
                        }}
                    >
                        <Box sx={{ 
                            display: 'flex', 
                            alignItems: 'center', 
                            gap: 1, 
                            mb: 1,
                            flexDirection: isOwnComment ? 'row-reverse' : 'row'
                        }}>
                            <Avatar
                                sx={{
                                    width: 32,
                                    height: 32,
                                    bgcolor: isOwnComment ? 'primary.main' : 'secondary.main',
                                    fontSize: '0.875rem'
                                }}
                            >
                                {comment.author_name.charAt(0).toUpperCase()}
                            </Avatar>
                            <Typography variant="subtitle2" fontWeight="bold">
                                {comment.author_name}
                            </Typography>
                            <Typography variant="caption" color="text.secondary">
                                {new Date(comment.created_at).toLocaleString('en-GB', {
                                    day: '2-digit',
                                    month: 'short',
                                    hour: '2-digit',
                                    minute: '2-digit'
                                })}
                            </Typography>
                        </Box>

                        <Paper
                            elevation={0}
                            sx={{
                                p: 2,
                                borderRadius: 4,
                                borderTopLeftRadius: isOwnComment ? 16 : 0,
                                borderTopRightRadius: isOwnComment ? 0 : 16,
                                bgcolor: 'background.paper',
                                border: '1px solid',
                                borderColor: 'divider',
                                maxWidth: '80%',
                                position: 'relative',
                                boxShadow: '0 2px 4px rgba(0,0,0,0.05)'
                            }}
                        >
                            <Typography variant="body1" sx={{ whiteSpace: 'pre-wrap', wordBreak: 'break-word' }}>
                                {comment.content}
                            </Typography>
                        </Paper>
                    </Box>
                );
            })}
        </Stack>
    );
};

export default CommentsList;
