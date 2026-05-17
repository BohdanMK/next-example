"use client"

import { useTransition } from "react"
import { Controller, useForm } from "react-hook-form"
import { zodResolver } from "@hookform/resolvers/zod"
import { z } from "zod"
import {
    Box,
    Button,
    FormControl,
    FormHelperText,
    FormLabel,
    MenuItem,
    Select,
    TextField,
    Typography,
} from '@mui/material'
import { CATEGORY_OPTIONS, UNIT_OPTIONS } from "@/constants/select-options"
import { useIngredientStore } from "@/store/ingredient"
import { useRouter } from "next/navigation"
import { ingredientSchema } from "@/shema/zod"

type IngredientFormData = z.infer<typeof ingredientSchema>

const IngredientForm = () => {
    const router = useRouter()
    const addIngredient = useIngredientStore((store) => store.addIngredient)
    const [isPending, startTransition] = useTransition()

    const {
        register,
        handleSubmit,
        control,
        formState: { errors },
    } = useForm<IngredientFormData>({
        resolver: zodResolver(ingredientSchema),
        defaultValues: {
            name: "",
            category: undefined,
            unit: undefined,
            pricePerUnit: undefined,
            description: "",
        }
    })

    const onSubmit = (data: IngredientFormData) => {
        startTransition(async () => {
            const result = await addIngredient?.(data)
            if (result?.error) {
                alert(result.error)
            } else if (result?.success) {
                alert("Інгредієнт успішно додано!")
                router.refresh()
            }
        })
    }

    return (
        <Box component="form" onSubmit={handleSubmit(onSubmit)} sx={{ display: "flex", flexDirection: "column", gap: 2 }}>
            <Typography variant="h4">Додати інгредієнт</Typography>

            <FormControl error={!!errors.name}>
                <FormLabel>Назва *</FormLabel>
                <TextField
                    {...register("name")}
                    error={!!errors.name}
                    helperText={errors.name?.message}
                />
            </FormControl>

            <FormControl error={!!errors.category}>
                <FormLabel>Категорія *</FormLabel>
                <Controller
                    name="category"
                    control={control}
                    render={({ field }) => (
                        <Select {...field} value={field.value ?? ""} displayEmpty>
                            <MenuItem value="" disabled>Оберіть категорію</MenuItem>
                            {CATEGORY_OPTIONS.map(option => (
                                <MenuItem key={option.value} value={option.value}>{option.label}</MenuItem>
                            ))}
                        </Select>
                    )}
                />
                {errors.category && <FormHelperText>{errors.category.message}</FormHelperText>}
            </FormControl>

            <FormControl error={!!errors.unit}>
                <FormLabel>Одиниця виміру *</FormLabel>
                <Controller
                    name="unit"
                    control={control}
                    render={({ field }) => (
                        <Select {...field} value={field.value ?? ""} displayEmpty>
                            <MenuItem value="" disabled>Оберіть одиницю</MenuItem>
                            {UNIT_OPTIONS.map(option => (
                                <MenuItem key={option.value} value={option.value}>{option.label}</MenuItem>
                            ))}
                        </Select>
                    )}
                />
                {errors.unit && <FormHelperText>{errors.unit.message}</FormHelperText>}
            </FormControl>

            <FormControl error={!!errors.pricePerUnit}>
                <FormLabel>Ціна за одиницю</FormLabel>
                <TextField
                    type="number"
                    {...register("pricePerUnit", { valueAsNumber: true })}
                    error={!!errors.pricePerUnit}
                    helperText={errors.pricePerUnit?.message}
                />
            </FormControl>

            <FormControl error={!!errors.description}>
                <FormLabel>Опис</FormLabel>
                <TextField
                    multiline
                    rows={4}
                    {...register("description")}
                    error={!!errors.description}
                    helperText={errors.description?.message}
                />
            </FormControl>

            <Button type="submit" variant="contained" loading={isPending}>
                Додати
            </Button>
        </Box>
    )
}

export default IngredientForm
