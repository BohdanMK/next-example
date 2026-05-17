"use client"

import { IIngredient } from "@/types/ingredient"
import {
    Table,
    TableBody,
    TableCell,
    TableContainer,
    TableHead,
    TableRow,
    Paper,
    Typography,
    IconButton,
} from "@mui/material"
import DeleteIcon from "@mui/icons-material/Delete"
import { useIngredientStore } from "@/store/ingredient"
import { useRouter } from "next/navigation"

interface IProps {
    ingredients: IIngredient[]
}

const IngredientList = ({ ingredients }: IProps) => {
    const router = useRouter()
    const deleteIngredient = useIngredientStore((store) => store.deleteIngredient)
    const loadingDelete = useIngredientStore((store) => store.loadingDelete)

    const handleDelete = async (id: string) => {
        const result = await deleteIngredient?.(id)
        if (result?.error) {
            alert(result.error)
        } else if (result?.success) {
            router.refresh()
        }
    }

    if (!ingredients.length) {
        return <Typography color="text.secondary">Інгредієнтів ще немає</Typography>
    }

    return (
        <TableContainer component={Paper}>
            <Table>
                <TableHead>
                    <TableRow>
                        <TableCell>Назва</TableCell>
                        <TableCell>Категорія</TableCell>
                        <TableCell>Одиниця</TableCell>
                        <TableCell>Ціна</TableCell>
                        <TableCell>Опис</TableCell>
                        <TableCell />
                    </TableRow>
                </TableHead>
                <TableBody>
                    {ingredients.map((ing) => (
                        <TableRow key={ing.id}>
                            <TableCell>{ing.name}</TableCell>
                            <TableCell>{ing.category}</TableCell>
                            <TableCell>{ing.unit}</TableCell>
                            <TableCell>{ing.pricePerUnit ?? "—"}</TableCell>
                            <TableCell>{ing.description ?? "—"}</TableCell>
                            <TableCell align="right">
                                <IconButton
                                    size="small"
                                    color="error"
                                    disabled={loadingDelete}
                                    onClick={() => handleDelete(ing.id)}
                                >
                                    <DeleteIcon fontSize="small" />
                                </IconButton>
                            </TableCell>
                        </TableRow>
                    ))}
                </TableBody>
            </Table>
        </TableContainer>
    )
}

export default IngredientList
