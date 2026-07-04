import { createContext, useContext } from "react";
import type { User } from "../types";

interface AuthContextType {
  token: string | null;
  user: User | null;
  login: (token: string, user: User) => void;
  logout: () => void;
}

// create context
export const AuthContext = createContext<AuthContextType | null>(null);

export default function useAuth() {
  // create custom hook to consume the context
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error("useAuth must be used within AuthProvider");
  }
  return context;
}
