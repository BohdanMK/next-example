import { getRecipes } from "@/actions/recipe"
import RecipeList from "./recipe-list"

const RecipeListAsync = async () => {
    const result = await getRecipes()
    return <RecipeList recipes={result?.recipes ?? []} />
}

export default RecipeListAsync
