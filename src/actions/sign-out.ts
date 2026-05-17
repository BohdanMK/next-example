import { signOut } from "next-auth/react"

export async function signOutUser() {
    try {
        await signOut({ redirect: false }) // Prevent automatic redirection
    } catch (error) {
        console.error("Error signing out:", error)
    }
}