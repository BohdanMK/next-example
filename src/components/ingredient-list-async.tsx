import { getIngredients } from "@/actions/ingredient"
import IngredientList from "./ingredient-list"

const IngredientListAsync = async () => {
    const result = await getIngredients()
    return <IngredientList ingredients={result?.ingredients ?? []} />
}

export default IngredientListAsync
