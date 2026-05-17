"use client"

import { IRecipe } from "@/types/recipe"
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
import EditIcon from "@mui/icons-material/Edit"
import { useRecipeStore } from "@/store/recipe"
import { useRouter } from "next/navigation"

interface IProps {
    recipes: IRecipe[]
}

const RecipeList = ({ recipes }: IProps) => {
    const router = useRouter()
    const deleteRecipe = useRecipeStore((store) => store.deleteRecipe)
    const loadingDelete = useRecipeStore((store) => store.loadingDelete)

    const handleDelete = async (id: string) => {
        const result = await deleteRecipe?.(id)
        if (result?.error) {
            alert(result.error)
        } else if (result?.success) {
            router.refresh()
        }
    }

    if (!recipes.length) {
        return <Typography color="text.secondary">Рецептів ще немає</Typography>
    }

    return (
        <TableContainer component={Paper}>
            <Table>
                <TableHead>
                    <TableRow>
                        <TableCell>Назва</TableCell>
                        <TableCell>Опис</TableCell>
                        <TableCell>Інгредієнти</TableCell>
                        <TableCell />
                    </TableRow>
                </TableHead>
                <TableBody>
                    {recipes.map((recipe) => (
                        <TableRow key={recipe.id}>
                            <TableCell>{recipe.name}</TableCell>
                            <TableCell>{recipe.description ?? "—"}</TableCell>
                            <TableCell>{recipe.ingredients.length}</TableCell>
                            <TableCell align="right">
                                <IconButton
                                    size="small"
                                    onClick={() => router.push(`/recipes/${recipe.id}/edit`)}
                                >
                                    <EditIcon fontSize="small" />
                                </IconButton>
                                <IconButton
                                    size="small"
                                    color="error"
                                    disabled={loadingDelete}
                                    onClick={() => handleDelete(recipe.id)}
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

export default RecipeList
