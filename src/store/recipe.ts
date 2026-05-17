import { create } from "zustand"
import { getRecipes, createRecipe, updateRecipe, deleteRecipe } from "@/actions/recipe"
import { IRecipe } from "@/types/recipe"
import { RecipeFormData } from "@/shema/zod"

interface IActionResult {
    success?: boolean;
    error?: string;
    recipe?: IRecipe;
}

interface RecipeState {
    recipes: IRecipe[];
    loading: boolean;
    loadingAdd: boolean;
    loadingUpdate: boolean;
    loadingDelete: boolean;
    error: string | null;
    errorAdd: string | null;
    errorUpdate: string | null;
    errorDelete: string | null;
    fetchRecipes: () => Promise<void>;
    addRecipe?: (data: RecipeFormData) => Promise<IActionResult>;
    updateRecipe?: (id: string, data: RecipeFormData) => Promise<IActionResult>;
    deleteRecipe?: (id: string) => Promise<{ success?: boolean; error?: string } | undefined>;
}

export const useRecipeStore = create<RecipeState>((set) => ({
    recipes: [],
    loading: false,
    loadingAdd: false,
    loadingUpdate: false,
    loadingDelete: false,
    error: null,
    errorAdd: null,
    errorUpdate: null,
    errorDelete: null,
    fetchRecipes: async () => {
        set({ loading: true, error: null });
        try {
            const result = await getRecipes();
            set({ recipes: result.recipes, loading: false });
        } catch (error) {
            console.error("Error fetching recipes:", error);
            set({ error: "Failed to fetch recipes", loading: false });
        }
    },
    addRecipe: async (data) => {
        set({ loadingAdd: true, errorAdd: null });
        try {
            const result = await createRecipe(data);
            if (result.success) {
                set((state) => ({ recipes: [...state.recipes, result.recipe!], loadingAdd: false }));
            } else {
                set({ errorAdd: result.error || "Failed to add recipe", loadingAdd: false });
            }
            return result;
        } catch (error) {
            console.error("Error adding recipe:", error);
            set({ errorAdd: "Failed to add recipe", loadingAdd: false });
            return { success: false, error: "Failed to add recipe" };
        }
    },
    updateRecipe: async (id, data) => {
        set({ loadingUpdate: true, errorUpdate: null });
        try {
            const result = await updateRecipe(id, data);
            if (result.success) {
                set((state) => ({
                    recipes: state.recipes.map((r) => (r.id === id ? result.recipe! : r)),
                    loadingUpdate: false,
                }));
            } else {
                set({ errorUpdate: result.error || "Failed to update recipe", loadingUpdate: false });
            }
            return result;
        } catch (error) {
            console.error("Error updating recipe:", error);
            set({ errorUpdate: "Failed to update recipe", loadingUpdate: false });
            return { success: false, error: "Failed to update recipe" };
        }
    },
    deleteRecipe: async (id) => {
        set({ loadingDelete: true, errorDelete: null });
        try {
            const result = await deleteRecipe(id);
            if (result?.success) {
                set((state) => ({ recipes: state.recipes.filter((r) => r.id !== id), loadingDelete: false }));
            } else {
                set({ errorDelete: result?.error || "Failed to delete recipe", loadingDelete: false });
            }
            return result;
        } catch (error) {
            console.error("Error deleting recipe:", error);
            set({ errorDelete: "Failed to delete recipe", loadingDelete: false });
            return { success: false, error: "Failed to delete recipe" };
        }
    },
}))
