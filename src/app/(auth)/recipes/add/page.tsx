import { Box, Typography } from "@mui/material"
import RecipeForm from "@/forms/recipe"

const AddRecipePage = () => {
    return (
        <Box sx={{ maxWidth: "800px", mx: "auto", p: 2 }}>
            {/* <Typography variant="h4" mb={3}>Додати рецепт</Typography> */}
            <RecipeForm type="add" />
        </Box>
    )
}

export default AddRecipePage
