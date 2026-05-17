import { Box, Skeleton } from "@mui/material"

interface IProps {
    length?: number
}

const RecipeListSkeleton = ({ length = 5 }: IProps) => (
    <Box sx={{ display: "flex", flexDirection: "column", gap: 1 }}>
        {Array.from({ length }).map((_, i) => (
            <Skeleton key={i} variant="rectangular" height={52} />
        ))}
    </Box>
)

export default RecipeListSkeleton
