export type UserRole = 
    | "OWNER"
    | "ADMIN"
    | "MEMBER";

export interface User {
    id: string,
    email: string,
    firstName: string,
    lastName: string,
    role: UserRole
}

