

export interface User {
    user_id: number;
    username: string;
    full_name: string;
    email: string;
    doj: string;
    role: "Admin" | "Manager" | "Employee";
}
