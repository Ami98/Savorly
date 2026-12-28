import { allRecipes } from "../data.js";

export const getRelatedRecipes = function (currentRecipe) {
  return allRecipes.filter(function (recipe) {
    // Exclude the currently opened recipe
    if (recipe.id === currentRecipe.id) return false;

    // Check whether both recipes share a category
    return recipe.categories.some(function (category) {
      return currentRecipe.categories.includes(category);
    });
  });
};

/* export const renderRelatedRecipes = function (recipes, currentRecipe) {
  if (!recipes.length) {
    return `
      <div class="related-recipes__empty">
        <p>No related recipes found at the moment.</p>
        <a href="./index.html">Explore all recipes</a>
      </div>
    `;
  }

  return recipes
    .slice(0, 3)
    .map(function (recipe) {
      return `
      <article class="related-recipe-card">

        <a href="./recipe.html?id=${recipe.id}"
           class="related-recipe-card__link">

          <div class="related-recipe-card__image">
            <img
              src="${recipe.image}"
              alt="${recipe.imageAlt}"
              loading="lazy"
              width="400"
              height="300"
            >
          </div>

          <div class="related-recipe-card__content">
           <span class="related-recipe-card__category">
               ${recipe.categories.join(" / ")}
            </span>

            <h3 class="related-recipe-card__title">
              ${recipe.name}
            </h3>

            <span class="related-recipe-card__time">
              ${recipe.cookingTime} min
            </span>
          </div>

        </a>

      </article>
    `;
    })
    .join("");
}; */

export const renderRelatedRecipes = function (recipes, currentRecipe) {
  if (!recipes.length) {
    return `
      <div class="related-recipes__empty">
        <p>No related recipes found at the moment.</p>
        <a href="./index.html#recipes">Explore all recipes</a>
      </div>
    `;
  }

  // Get all categories of the current recipe
  const categories = currentRecipe.categories;

  // Convert categories into a comma-separated URL parameter
  const categoryURL = `./search.html?categories=${encodeURIComponent(
    categories.join(","),
  )}`;

  return `
    ${recipes
      .slice(0, 3)
      .map(function (recipe) {
        return `
          <article class="related-recipe-card">
            <a href="./recipe.html?id=${recipe.id}"
               class="related-recipe-card__link">

              <div class="related-recipe-card__image">
                <img
                  src="${recipe.image}"
                  alt="${recipe.imageAlt}"
                  loading="lazy"
                  width="400"
                  height="300"
                >
              </div>

              <div class="related-recipe-card__content">
                <span class="related-recipe-card__category">
                  ${recipe.categories.join(" / ")}
                </span>

                <h3 class="related-recipe-card__title">
                  ${recipe.name}
                </h3>

                <span class="related-recipe-card__time">
                  ${recipe.cookingTime} min
                </span>
              </div>
            </a>
          </article>
        `;
      })
      .join("")}

    <div class="related-recipes__view-all">
      <a href="${categoryURL}">
        Explore All Recipes →
      </a>
    </div>
  `;
};
