//This should contain form functionality to assign an agent to a ticket with a select box
import {useForm} from "react-hook-form";
import {updateTicket} from "../../api/tickets.api";
import type {updateTicketDTO} from "../../types/ticket";
import { getAgents } from "../../api/users.api";
import { useEffect ,useState} from "react";
import { useNavigate } from "react-router-dom";
import paths from "../../routes/paths";


interface AsiggnedAgentFormProps {
    ticketId: number;
    initialData: updateTicketDTO;
    onClose?: () => void;
}
export default function AsiggnedAgentForm({ticketId, initialData, onClose}: AsiggnedAgentFormProps) {
    const { register, handleSubmit, formState: { errors,isSubmitting } } = useForm<updateTicketDTO>({
        defaultValues: initialData
    });
    const navigate = useNavigate();
    const [users, setUsers] = useState<Array<{id:number, name:string}>>([]);

    useEffect(() => {
        const fetchUsers = async () => {
            try {
                const usersData = await getAgents();
                setUsers(usersData);
            } catch (error) {
                console.error("Failed to fetch users:", error);
            }
        };
        fetchUsers();
    }, []);

    const onSubmit = async (data: updateTicketDTO) => {
        try {
            const payload: Partial<updateTicketDTO> = {};
            if (data.assigned_to !== null && data.assigned_to !== undefined) {
                payload.assigned_to = data.assigned_to;
            }
            console.log("Submitting payload:", payload);
            await updateTicket(ticketId, payload as updateTicketDTO);
            navigate(paths.ticketDetails(ticketId.toString()));
            onClose && onClose();
        } catch (error: any) {
            console.error("Failed to update ticket:", error);
            console.error("Error response:", error.response?.data);
        }   
    };

    return (
        <form onSubmit={handleSubmit(onSubmit)}>
            <div>
                <label htmlFor="assigned_to">Assign Agent</label>
                <select id="assigned_to" {...register("assigned_to", { valueAsNumber: true })}>
                    <option value="">-- Select an agent --</option>
                    {users.map(user => (
                        <option key={user.id} value={user.id}>{user.name}</option>
                    ))}
                </select>
                {errors.assigned_to && <p>{errors.assigned_to.message}</p>}
            </div>
            <button type="submit" disabled={isSubmitting}>
                {isSubmitting ? "Assigning..." : "Assign Agent"}
            </button>
            <button type="button" onClick={onClose}>Cancel</button>
        </form>
    );
}



