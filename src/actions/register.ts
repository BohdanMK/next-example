'use server';
import { IRegisterFormData } from "@/types/form.data";
import { prisma } from "@/lib/prisma";
import { saltAndHashPassword } from "@/utils/password";

export const registerUser = async (formData: IRegisterFormData) => {
    const { email, password } = formData;
    try {
        const existingUser = await prisma.user.findUnique({
            where: { email },
        });

        if (existingUser) {
            throw new Error("User with this email already exists.");
        }

        const hashedPassword = await saltAndHashPassword(password)

        const user = await prisma.user.create({
            data: {
                email,
                password: hashedPassword
            }
        });

        return user;

    } catch (error) {
        console.error("Error registering user:", error);
        throw new Error("Failed to register user");

    }
}

