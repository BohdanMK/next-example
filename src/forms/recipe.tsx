"use client"

import { useEffect, useState, useTransition } from "react"
import Image from "next/image"
import { Controller, useFieldArray, useForm } from "react-hook-form"
import { zodResolver } from "@hookform/resolvers/zod"
import {
    Box,
    Button,
    FormControl,
    FormHelperText,
    FormLabel,
    MenuItem,
    Select,
    Typography,
    TextField,
} from '@mui/material';
import { useIngredientStore } from "@/store/ingredient";
import { useRecipeStore } from "@/store/recipe";
import { IRecipe } from "@/types/recipe";
import { useRouter } from "next/navigation";
import { recipeSchema, RecipeFormData } from "@/shema/zod"

interface RecipeFormProps {
    initialRecipe?: IRecipe
    type?: 'edit' | 'add'
}

export default function RecipeForm({ initialRecipe, type = 'add' }: RecipeFormProps) {
    const [error, setError] = useState<string | null>(null)
    const fetchIngredients = useIngredientStore((state) => state.fetchIngredients)
    const ingredients = useIngredientStore((state) => state.ingredients)
    const addRecipe = useRecipeStore((state) => state.addRecipe)
    const updateRecipe = useRecipeStore((state) => state.updateRecipe)
    const [isPending, startTransition] = useTransition()
    const router = useRouter()

    const {
        register,
        handleSubmit,
        control,
        watch,
        reset,
        formState: { errors },
    } = useForm<RecipeFormData>({
        resolver: zodResolver(recipeSchema),
        defaultValues: {
            name: initialRecipe?.name ?? "",
            description: initialRecipe?.description ?? "",
            imageUrl: initialRecipe?.imageUrl ?? "",
            ingredients: initialRecipe?.ingredients?.map(ing => ({
                ingredientId: ing.ingredientId,
                quantity: ing.quantity,
            })) ?? [{ ingredientId: "", quantity: 0 }],
        }
    })

    const { fields, append, remove } = useFieldArray({ control, name: "ingredients" })

    useEffect(() => {
        void fetchIngredients()
    }, [fetchIngredients])

    useEffect(() => {
        if (initialRecipe) {
            reset({
                name: initialRecipe.name,
                description: initialRecipe.description ?? "",
                imageUrl: initialRecipe.imageUrl ?? "",
                ingredients: initialRecipe.ingredients?.map(ing => ({
                    ingredientId: ing.ingredientId,
                    quantity: ing.quantity,
                })) ?? [{ ingredientId: "", quantity: 0 }],
            })
        }
    }, [initialRecipe, reset])

    const imageUrl = watch("imageUrl")

    const onSubmit = (data: RecipeFormData) => {
        startTransition(async () => {
            let result
            if (type === 'edit' && initialRecipe) {
                result = await updateRecipe?.(initialRecipe.id, data)
            } else {
                result = await addRecipe?.(data)
            }

            if (result?.error) {
                setError(result.error)
            } else if (result?.success) {
                router.push("/recipes")
                router.refresh()
            }
        })
    }

    return (
        <Box component="form" onSubmit={handleSubmit(onSubmit)} sx={{ display: "flex", flexDirection: "column", gap: 2 }}>
            <Typography variant="h4">
                {type === 'edit' ? 'Редагувати рецепт' : 'Додати рецепт'}
            </Typography>

            <FormControl error={!!errors.name}>
                <FormLabel>Назва *</FormLabel>
                <TextField {...register("name")} error={!!errors.name} helperText={errors.name?.message} />
            </FormControl>

            <FormControl error={!!errors.description}>
                <FormLabel>Опис</FormLabel>
                <TextField multiline rows={3} {...register("description")} error={!!errors.description} helperText={errors.description?.message} />
            </FormControl>

            <FormControl error={!!errors.imageUrl}>
                <FormLabel>URL зображення *</FormLabel>
                {imageUrl && (
                    <Box sx={{ position: "relative", width: "100%", height: 200, mb: 1 }}>
                        <Image
                            src={imageUrl}
                            alt="Preview"
                            fill
                            unoptimized
                            style={{ objectFit: "cover", borderRadius: 8 }}
                            onError={(e) => { (e.target as HTMLImageElement).style.display = "none" }}
                        />
                    </Box>
                )}
                <TextField {...register("imageUrl")} error={!!errors.imageUrl} helperText={errors.imageUrl?.message} />
            </FormControl>

            <Typography variant="h6">Інгредієнти</Typography>
            {errors.ingredients?.root && (
                <Typography color="error" variant="body2">{errors.ingredients.root.message}</Typography>
            )}

            {fields.map((field, index) => (
                <Box key={field.id} sx={{ display: "flex", gap: 1, alignItems: "flex-start" }}>
                    <FormControl sx={{ flex: 2 }} error={!!errors.ingredients?.[index]?.ingredientId}>
                        <Controller
                            name={`ingredients.${index}.ingredientId`}
                            control={control}
                            render={({ field: f }) => (
                                <Select {...f} value={f.value ?? ""} displayEmpty>
                                    <MenuItem value="" disabled>Оберіть інгредієнт</MenuItem>
                                    {ingredients.map(ing => (
                                        <MenuItem key={ing.id} value={ing.id}>{ing.name}</MenuItem>
                                    ))}
                                </Select>
                            )}
                        />
                        {errors.ingredients?.[index]?.ingredientId && (
                            <FormHelperText>{errors.ingredients[index].ingredientId?.message}</FormHelperText>
                        )}
                    </FormControl>

                    <FormControl sx={{ flex: 1 }} error={!!errors.ingredients?.[index]?.quantity}>
                        <TextField
                            type="number"
                            placeholder="Кількість"
                            {...register(`ingredients.${index}.quantity`, { valueAsNumber: true })}
                            error={!!errors.ingredients?.[index]?.quantity}
                            helperText={errors.ingredients?.[index]?.quantity?.message}
                        />
                    </FormControl>

                    <Button
                        variant="outlined"
                        color="error"
                        onClick={() => remove(index)}
                        disabled={fields.length === 1}
                        sx={{ mt: 0.5 }}
                    >−</Button>
                </Box>
            ))}

            <Button
                variant="outlined"
                onClick={() => append({ ingredientId: "", quantity: 0 })}
                disabled={fields.length >= 10}
            >
                + Додати інгредієнт
            </Button>

            <Button type="submit" variant="contained" loading={isPending}>
                {type === 'edit' ? 'Зберегти' : 'Створити'}
            </Button>
        </Box>
    )
}
