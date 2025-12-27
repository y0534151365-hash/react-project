export interface User {
    id: number;
    name: string;
    email: string;
    role: string;
    createdAt: string;
}
export type Role = "admin" | "customer" | "agent"
export type FormData = {
  name: string
  email: string
  password: string
  role: Role
}

