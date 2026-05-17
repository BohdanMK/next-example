import { create }  from 'zustand'
import { Session } from 'next-auth'

type SessionStatus = "loading" | "authenticated" | "unauthenticated"

interface IAuthState {
    user: {
        id: string
        email: string
    } | null
    status: SessionStatus,
    session: Session | null
    isAuthenticated: boolean
    setAuthState: (status: SessionStatus, session: Session | null) => void

}

export const useAushStore = create<IAuthState>((set) => ({
    user: null,
    isAuthenticated: false,
    status: "loading",
    session: null,
    setAuthState: (status, session) => set({ status, session, isAuthenticated: status === "authenticated" }),
}))