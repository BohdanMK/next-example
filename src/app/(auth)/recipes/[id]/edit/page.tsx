import { Box, Typography } from "@mui/material"
import { notFound } from "next/navigation"
import RecipeForm from "@/forms/recipe"
import { getRecipeById } from "@/actions/recipe"

interface IProps {
    params: Promise<{ id: string }>
}

const EditRecipePage = async ({ params }: IProps) => {
    const { id } = await params
    const result = await getRecipeById(id)

    if (!result.success || !result.recipe) {
        notFound()
    }

    return (
        <Box sx={{ maxWidth: "800px", mx: "auto", p: 2 }}>
            {/* <Typography variant="h4" mb={3}>Редагувати рецепт</Typography> */}
            <RecipeForm type="edit" initialRecipe={result.recipe} />
        </Box>
    )
}

export default EditRecipePage
