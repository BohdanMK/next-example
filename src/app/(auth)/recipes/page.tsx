import { Box } from "@mui/material"
import RecipeForm from "@/forms/recipe"

const RecipesPage = () => {
    return (
        <div>
            <h1>Recipes</h1>
            <Box sx={{ maxWidth: "800px", display: "flex", flexDirection: "column", gap: 2, mb: 4, mx: "auto" }}>
                <RecipeForm />
            </Box>
        </div>
    )
}

export default RecipesPage
