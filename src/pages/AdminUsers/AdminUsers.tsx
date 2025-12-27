import { getUsers } from "../../api/users.api";
import { useEffect } from "react";
import { useState } from "react";
import  CreateUserForm  from "../../components/admin/CreateUserForm";
import { Loader } from "../../components/common/Loader";
import { ErrorState } from "../../components/common/ErrorState";
import { EmptyState } from "../../components/common/EmptyState";
import { 
  Container, 
  Card, 
  CardContent, 
  Typography, 
  Box, 
  Button, 
  Dialog,
  DialogTitle,
  DialogContent
} from "@mui/material";
import PersonAddIcon from "@mui/icons-material/PersonAdd";
import UsersTable from "../../components/admin/UsersTable";

export default function AdminUsers() {   

    const [users, setUsers] = useState<Array<{id:number, name:string, email:string, role:string}>>([]);
    const [toggleCreateUserForm, setToggleCreateUserForm] = useState<boolean>(false);
    const [loading, setLoading] = useState<boolean>(true);
    const [error, setError] = useState<string | null>(null);
    
    const loadUsers = async () => {
        try {
            setLoading(true);
            setError(null);
            const usersData = await getUsers();
            setUsers(usersData);
        } catch (error: any) {
            console.error("Failed to fetch users:", error);
            setError(error.message || "Failed to load users");
        } finally {
            setLoading(false);
        }
    };
    
    useEffect(() => {
        loadUsers();
    }, []);
     
 return (
    <Container maxWidth="lg" sx={{ py: 4 }}>
      <Box sx={{ display: "flex", justifyContent: "space-between", alignItems: "center", mb: 3 }}>
        <Box>
          <Typography variant="h4" fontWeight={600} gutterBottom>
            Manage Users
          </Typography>
          <Typography variant="body2" color="text.secondary">
            View and manage all users in the system
          </Typography>
        </Box>
        <Button
          variant="contained"
          startIcon={<PersonAddIcon />}
          onClick={() => setToggleCreateUserForm(true)}
        >
          Add User
        </Button>
      </Box>
      
      <Loader isLoading={loading}>
        {error ? (
          <ErrorState message={`Error: ${error}`} onRetry={loadUsers} />
        ) : users.length === 0 ? (
          <EmptyState message="No users available." />
        ) : (
          <Card elevation={2}>
            <CardContent>
              <UsersTable users={users} />
            </CardContent>
          </Card>
        )}
      </Loader>
      
      <Dialog 
        open={toggleCreateUserForm} 
        onClose={() => setToggleCreateUserForm(false)}
        maxWidth="sm"
        fullWidth
      >
        <DialogTitle>Create New User</DialogTitle>
        <DialogContent>
          <CreateUserForm 
            onClose={() => setToggleCreateUserForm(false)} 
            onUserCreated={(newUser) => {
              setUsers(prevUsers => [...prevUsers, newUser]);
              setToggleCreateUserForm(false);
            }} 
          />
        </DialogContent>
      </Dialog>
    </Container>
  )
}