import { Suspense } from "react"
import { Box, Button, Typography } from "@mui/material"
import Link from "next/link"
import RecipeListAsync from "@/components/recipe-list-async"
import RecipeListSkeleton from "@/components/recipe-list-skeleton"

const Home = () => {
    return (
        <Box sx={{ maxWidth: "900px", mx: "auto", p: 2 }}>
            <Box sx={{ display: "flex", justifyContent: "space-between", alignItems: "center", mb: 3 }}>
                <Typography variant="h4">Рецепти</Typography>
                <Link href="/recipes/add">
                    <Button variant="contained">+ Додати рецепт</Button>
                </Link>
            </Box>
            <Suspense fallback={<RecipeListSkeleton />}>
                <RecipeListAsync />
            </Suspense>
        </Box>
    )
}

export default Home
