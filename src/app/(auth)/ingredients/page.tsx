import { Suspense } from "react"
import { Box } from "@mui/material"
import IngredientForm from "@/forms/ingredient"
import IngredientListAsync from "@/components/ingredient-list-async"
import IngredientListSkeleton from "@/components/ingredient-list-skeleton"

const IngredientsPage = () => {
    return (
        <div>
            <h1>Ingredients</h1>
            <Box sx={{ maxWidth: "800px", display: "flex", flexDirection: "column", gap: 2, mb: 4, mx: "auto" }}>
                <IngredientForm />
                <Suspense fallback={<IngredientListSkeleton />}>
                    <IngredientListAsync />
                </Suspense>
            </Box>
        </div>
    )
}

export default IngredientsPage
