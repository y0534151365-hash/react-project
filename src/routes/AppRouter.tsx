import {createBrowserRouter} from "react-router-dom"
import LoginPage from "../pages/LoginPage/LoginPage"
import {paths} from "./paths"
import DashboardPage from "../pages/DashboardPage/DashboardPage"
import ProtectedRoute from "./ProtectedRoute"
import RoleRoute from "./RoleRoute" 
import RegisterPage from "../pages/RegisterPage/RegisterPage"  
import TicketDetailsPage from "../pages/TicketDetailsPage/TicketDetailsPage"
import AdminStatusesPage from "../pages/AdminStatusesPage/AdminStatusesPage"
import AdminPrioritiesPage from "../pages/AdminPrioritiesPage/AdminPrioritiesPage"
import NewTicketPage from "../pages/NewTicketPage/NewTicketPage"
import TicketsListPage from "../pages/TicketsListPage/TicketsListPage"
import AdminUsers from "../pages/AdminUsers/AdminUsers"
import NotFoundPage from "../pages/NotFoundPage/NotFoundPage"
import AppShell from "../components/layout/AppShell"
import LandingPage from "../pages/LandingPage/LandingPage"

const router = createBrowserRouter([
    {
      path: paths.home,
      element: <LandingPage/>
    },
    {
      path: paths.login,
      element:<LoginPage/>
    },
    {
      path: paths.dashboard,
      element:<ProtectedRoute><AppShell><DashboardPage/></AppShell></ProtectedRoute>
    },
    {
      path: paths.register,
      element:<RegisterPage/>
    },
    {
      path: paths.Tickets,
      element:<ProtectedRoute><AppShell><TicketsListPage/></AppShell></ProtectedRoute>
    },
    {
      path: paths.statuses,
      element:<ProtectedRoute><RoleRoute allowedRoles={["admin"]}><AppShell><AdminStatusesPage/></AppShell></RoleRoute></ProtectedRoute>

    },
    {
      path: paths.priorities,
      element:<ProtectedRoute><RoleRoute allowedRoles={["admin"]}><AppShell><AdminPrioritiesPage/></AppShell></RoleRoute></ProtectedRoute>
    },
    {
      path: paths.newTicket,
      element:<ProtectedRoute><RoleRoute allowedRoles={["customer"]}><AppShell><NewTicketPage/></AppShell></RoleRoute></ProtectedRoute>
    },
    {
      path: paths.ticketDetails(":id"),
      element:<ProtectedRoute><AppShell><TicketDetailsPage/></AppShell></ProtectedRoute>
    },
    {
      path: paths.users,
      element:<ProtectedRoute><RoleRoute allowedRoles={["admin"]}><AppShell><AdminUsers/></AppShell></RoleRoute></ProtectedRoute>
    },
    {
      path:"*",
      element:<NotFoundPage/>
    }
])
export default router;