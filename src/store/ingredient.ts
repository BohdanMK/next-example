import {create} from "zustand"
import { getIngredients, createIngredient, deleteIngredient } from "@/actions/ingredient"
import { IIngredient } from "@/types/ingredient"
import { IngredientFormData } from "@/shema/zod"



interface IngredientState {
    ingredients: IIngredient[];
    loading: boolean;
    loadingAdd: boolean;
    loadingDelete: boolean;
    error: string | null;
    errorAdd: string | null;
    errorDelete: string | null;
    fetchIngredients: () => Promise<void>;
    addIngredient?: (data: IngredientFormData) => Promise<{ success?: boolean; error?: string } | undefined>;
    deleteIngredient?: (id: string) => Promise<{ success?: boolean; error?: string } | undefined>;
}


export const useIngredientStore = create<IngredientState>((set) => ({
    ingredients: [],
    loading: false,
    loadingAdd: false,
    loadingDelete: false,
    error: null,
    errorAdd: null,
    errorDelete: null,
    fetchIngredients: async () => {
        set({ loading: true, error: null });
        try {
            const result = await getIngredients();
            if (result?.error) {
                set({ error: result.error, loading: false });
            } else if (result?.success) {
                set({ ingredients: result.ingredients, loading: false });
            }
        } catch (error) {
            set({ error: "Failed to fetch ingredients", loading: false });
        }
    },
    addIngredient: async (data: IngredientFormData) => {
        set({ loadingAdd: true, errorAdd: null });
        try {
            const result = await createIngredient(data);
            if (result?.error) {
                set({ errorAdd: result.error, loadingAdd: false });
                return { error: result.error };
            }
            set({ errorAdd: null, loadingAdd: false });
            return { success: true };
        } catch (error) {
            set({ errorAdd: "Failed to add ingredient", loadingAdd: false });
            return { error: "Failed to add ingredient" };
        }
    },
    deleteIngredient: async (id: string) => {
        set({ loadingDelete: true, errorDelete: null });
        try {
            const result = await deleteIngredient(id);
            if (result?.error) {
                set({ errorDelete: result.error, loadingDelete: false });
                return { error: result.error };
            }
            set({ loadingDelete: false });
            return { success: true };
        } catch (error) {
            set({ errorDelete: "Failed to delete ingredient", loadingDelete: false });
            return { error: "Failed to delete ingredient" };
        }
    }
}))

