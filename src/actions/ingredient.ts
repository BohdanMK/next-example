"use server"

import { prisma } from "@/lib/prisma"
import { ingredientSchema, IngredientFormData } from "@/shema/zod"
import { Category, Unit } from "@generated/prisma/client"
import { ZodError } from "zod"

export async function createIngredient(data: IngredientFormData) {
    try {
        const validatedData = ingredientSchema.parse(data)

        await prisma.ingredient.create({
            data: {
                ...validatedData,
                category: validatedData.category as Category,
                unit: validatedData.unit as Unit,
            }
        })

        return { success: true }
    } catch (error) {
        if (error instanceof ZodError) {
            return { error: error.issues.map(e => e.message).join(", ") }
        }
        console.error("Error creating ingredient:", error)
        return { error: "Failed to create ingredient" }
    }
}

export async function getIngredients() {
    try {
        const ingredients = await prisma.ingredient.findMany()
        return { success: true, ingredients }
    } catch (error) {
        console.error("Error fetching ingredients:", error)
        return { error: "Failed to fetch ingredients" }
    }
}

export async function deleteIngredient(id: string) {
    try {
        await prisma.ingredient.delete({ where: { id } })
        return { success: true }
    } catch (error) {
        console.error("Error deleting ingredient:", error)
        return { error: "Failed to delete ingredient" }
    }
}