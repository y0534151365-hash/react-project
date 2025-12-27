export const paths = {
    home: "/",
    login: "/login",
    register: "/register",
    dashboard: "/dashboard",
    Tickets: "/tickets",
    ticketDetails: (id= ":id") => `/tickets/${id}`,
    statuses: "/statuses",
    priorities: "/priorities",
    newTicket: "/tickets/new",
    users:"/users",
    notFound: "*"
};
export default paths;