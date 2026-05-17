import { prisma } from "@/lib/prisma"

export const getUserFromDb = async (email: string) => {
    try {
        const user = await prisma.user.findUnique({
            where: { email },
        })
        return user
    } catch (error) {
        console.error("Error fetching user from database:", error)
        return null
    }
}

