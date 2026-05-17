import { array, z } from "zod"
import { object, string, email, number } from "zod"
import { CATEGORY_OPTIONS, UNIT_OPTIONS } from "@/constants/select-options"

type CategoryValue = typeof CATEGORY_OPTIONS[number]['value']
type UnitValue = typeof UNIT_OPTIONS[number]['value']

const categoryValues = CATEGORY_OPTIONS.map(o => o.value) as [CategoryValue, ...CategoryValue[]]
const unitValues = UNIT_OPTIONS.map(o => o.value) as [UnitValue, ...UnitValue[]]

export const signInSchema = object({
  email: string()
    .min(1, "Email is required")
    .check(email("Invalid email")),
  password: string()
    .min(1, "Password is required")
    .min(6, "Password must be more than 6 characters")
    .max(32, "Password must be less than 32 characters"),
})

export const ingredientSchema = object({
    name: string().min(1, "Name is required"),
    category: z.enum(categoryValues, { message: "Invalid category" }),
    unit: z.enum(unitValues, { message: "Invalid unit" }),
    pricePerUnit: number().optional(),
    description: string().optional(),
})

export type IngredientFormData = z.infer<typeof ingredientSchema>


export const recipeSchema = object({
    name: string().min(1, "Name is required"),
    description: string().min(5, "Description is required"),
    imageUrl: string().min(10, "imageUrl is required"),
    ingredients: z.array(z.object({
        ingredientId: string().min(1, "Select an ingredient"),
        quantity: number().min(0.01, "Enter quantity"),
    })).min(1, "At least one ingredient is required"),
})

export type RecipeFormData = z.infer<typeof recipeSchema>