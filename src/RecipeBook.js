import { useState } from "react";

function RecipeBook() {
  const [recipeName, setRecipeName] = useState("");
  const [recipeDesc, setRecipeDesc] = useState("");
  const [recipes, setRecipes] = useState([]);

  const addRecipe = (e) => {
    e.preventDefault();

    if (recipeName.trim() === "" || recipeDesc.trim() === "") {
      alert("Please enter recipe name and description!");
      return;
    }

    const newRecipe = {
      id: Date.now(),
      name: recipeName,
      desc: recipeDesc,
    };

    setRecipes([...recipes, newRecipe]);
    setRecipeName("");
    setRecipeDesc("");
  };

  const deleteRecipe = (id) => {
    const updatedRecipes = recipes.filter((recipe) => recipe.id !== id);
    setRecipes(updatedRecipes);
  };

  return (
    <div style={{ padding: "20px", maxWidth: "500px", margin: "auto" }}>
      <h2>🍲 Recipe Book App</h2>

      {/* Add Recipe Form */}
      <form onSubmit={addRecipe}>
        <input
          type="text"
          placeholder="Recipe Name"
          value={recipeName}
          onChange={(e) => setRecipeName(e.target.value)}
          style={{ width: "100%", padding: "8px", marginBottom: "8px" }}
        />

        <textarea
          placeholder="Recipe Description"
          value={recipeDesc}
          onChange={(e) => setRecipeDesc(e.target.value)}
          style={{ width: "100%", padding: "8px", marginBottom: "8px" }}
        />

        <button type="submit">Add Recipe</button>
      </form>

      <hr />

      {/* View Recipes */}
      <h3>All Recipes 📋</h3>

      {recipes.length === 0 && <p>No recipes added yet.</p>}

      {recipes.map((recipe) => (
        <div
          key={recipe.id}
          style={{
            border: "1px solid #ccc",
            padding: "10px",
            marginBottom: "10px",
          }}
        >
          <h4>{recipe.name}</h4>
          <p>{recipe.desc}</p>
          <button onClick={() => deleteRecipe(recipe.id)}>Delete ❌</button>
        </div>
      ))}
    </div>
  );
}

export default RecipeBook;
