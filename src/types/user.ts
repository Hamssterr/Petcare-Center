export interface User {
  id?: string;
  email: string;
  password?: string;
  name?: string | null;
  image?: string | null;
  role: Role;
}

export type Role = "USER" | "ADMIN";
