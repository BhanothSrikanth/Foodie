const RecipeItem = (props) => {
    const {recipeDetails} = props
    const{title, description} = recipeDetails
    return (
        <li>
            <h1>{title}</h1>
            <p>{description}<hr /></p>
        </li>
    )
}

export default RecipeItem