const input = document.getElementById("recipe-id");
const getBtn = document.getElementById("get-btn");
const getStatus = document.getElementById("status");
const recipeArea = document.getElementById("recipe");

async function getRecipe(){
recipeArea.textContent = "";

    const response = await fetch(`https://dummyjson.com/recipes/${input.value}`);
    const recipe = await response.json();
    console.log(recipe);

  

    recipeArea.appendChild(card);
}

getBtn.addEventListener("click", getRecipe);