"use server"

import { prisma } from '../lib/prisma';
import { recipeSchema, RecipeFormData } from "@/shema/zod"
import { ZodError } from "zod"

export async function getRecipes() {
    try {
        const recipes = await prisma.recipe.findMany({
            include: {
                ingredients: {
                    include: {
                        ingredient: true,
                    },
                },
            },
        });
        return { success: true, recipes };
    } catch (error) {
        console.error("Error fetching recipes:", error);
        return { success: false, error: "Failed to fetch recipes" };
    }
}


export async function getRecipeById(id: string) {
    try {
        const recipe = await prisma.recipe.findUnique({
            where: { id },
            include: {
                ingredients: {
                    include: {
                        ingredient: true,
                    },
                },
            },
        });
        if (!recipe) return { success: false, error: "Recipe not found" };
        return { success: true, recipe };
    } catch (error) {
        console.error("Error fetching recipe:", error);
        return { success: false, error: "Failed to fetch recipe" };
    }
}

export async function createRecipe(data: RecipeFormData) {
    try {
        const validatedData = recipeSchema.parse(data)

        const recipe = await prisma.recipe.create({
            data: {
                name: validatedData.name,
                description: validatedData.description,
                imageUrl: validatedData.imageUrl,
                ingredients: {
                    create: validatedData.ingredients.map(({ ingredientId, quantity }) => ({
                        ingredientId,
                        quantity,
                    })),
                },
            },
            include: {
                ingredients: { include: { ingredient: true } },
            },
        });
        return { success: true, recipe };
    } catch (error) {
        if (error instanceof ZodError) {
            return { success: false, error: error.issues.map(e => e.message).join(", ") }
        }
        console.error("Error creating recipe:", error);
        return { success: false, error: "Failed to create recipe" };
    }
}


export async function updateRecipe(id: string, data: RecipeFormData) {
    try {
        const validatedData = recipeSchema.parse(data)

        const recipe = await prisma.recipe.update({
            where: { id },
            data: {
                name: validatedData.name,
                description: validatedData.description,
                imageUrl: validatedData.imageUrl,
                ingredients: {
                    deleteMany: {},
                    create: validatedData.ingredients.map(({ ingredientId, quantity }) => ({
                        ingredientId,
                        quantity,
                    })),
                },
            },
            include: {
                ingredients: { include: { ingredient: true } },
            },
        });
        return { success: true, recipe };
    } catch (error) {
        if (error instanceof ZodError) {
            return { success: false, error: error.issues.map(e => e.message).join(", ") }
        }
        console.error("Error updating recipe:", error);
        return { success: false, error: "Failed to update recipe" };
    }
}

export async function deleteRecipe(id: string) {
    try {
        await prisma.recipeIngredient.deleteMany({
            where: { recipeId: id },
        });

        await prisma.recipe.delete({
            where: { id },
        });
        return { success: true };
    } catch (error) {
        console.error("Error deleting recipe:", error);
        return { success: false, error: "Failed to delete recipe" };
    }
}

