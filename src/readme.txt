we'll treat Savorly as a real, production-ready website, not just a practice project or a visual clone.

I want us to think like two people working together:
1. A professional frontend developer: Is the code clean, maintainable, reusable, secure and scalable?
2. A website user: Is the website attractive, responsive, accessible, fast and easy to use?
I'll keep both perspectives in mind throughout the project.

Our stack remains:
- HTML5
- SCSS
- Vanilla JavaScript (ES6 modules)
- npm
- Parcel
- Git and GitHub
No React, no MVC and no unnecessary frameworks.


Our Savorly development standards
Here is the checklist we'll follow.
1. HTML and code quality

- Semantic HTML5 elements.
- Correct heading hierarchy (H1, H2, H3).
- Meaningful class names and clean file structure.
- Reusable code without unnecessary duplication.
- Modern SCSS using @use.
- Vanilla JavaScript with ES6 modules.

2. SEO (Search Engine Optimization)

- Unique page titles and meta descriptions.
- Semantic headings and meaningful content.
- Descriptive image alt attributes.
- Clean URLs and internal linking.
- Open Graph metadata for social sharing.
- Sitemap.xml and robots.txt.
- Structured data (Schema.org) for recipes where appropriate.

3. Accessibility

- Keyboard navigation.
- Visible focus indicators.
- Good color contrast.
- Accessible forms and labels.
- Appropriate ARIA attributes when needed.
- Screen-reader-friendly content.

4. Responsive design

- Mobile-first thinking.
- Desktop, tablet and mobile layouts.
- Flexible CSS Grid and Flexbox.
- Responsive typography and images.
- Touch-friendly buttons and navigation.

5. Performance

- Optimized images (WebP/AVIF where suitable).
- Lazy loading for below-the-fold images.
- Proper image dimensions.
- Minified production assets.
- Avoid unnecessary JavaScript.
- Efficient API requests and caching where appropriate.

6. Security and reliability

- Validate and sanitize user input.
- Avoid unsafe DOM insertion.
- Handle API errors properly.
- Protect API keys and secrets.
- Use HTTPS in production.
- Test forms and interactive features.

7. Production and deployment

- Separate development and production builds.
- Git and GitHub version control.
- Browser and device testing.
- SEO and accessibility checks.
- Lighthouse performance audits.
- Domain, hosting and deployment configuration.




3. Suggested project development order
Stage	Functionality	Priority
1	Recipe data structure	First
2	Dynamic recipe cards	First
3	Recipe search	First
4	Category filtering	First
5	Recipe details	High
6	Favourite recipes	High
7	Ingredients checklist	High
8	Serving calculator	Medium
9	Print and share	Medium
10	Newsletter integration	Production

We'll maintain documentation, Git commits, feature branches, proper code architecture, testing, and deployment throughout.

One important thing: We'll distinguish learning shortcuts from production implementations. For example, localStorage is fine for an initial favorites feature, but a multi-device user account system needs a backend and database.

After these, we can consider recipe sorting, pagination, loading states, error handling and connecting a recipe API.

1. Recommended JavaScript functionality roadmap : 

1. Recipe search

Start here
Allow users to search recipes by name, ingredients or keywords.
Example: Search Pasta and display matching recipes.
Learn: input events, strings, array filter(), DOM manipulation.

2. Category filtering

Let users select Breakfast, Lunch, Dinner, Desserts or Healthy and see relevant recipes.
Learn: click events, filter(), array methods, combining conditions.

3. Recipe details page

When users click a recipe card, show its full details:
- Recipe image and description
- Ingredients
- Cooking instructions
- Preparation and cooking time
Learn: objects, arrays, dynamic HTML rendering, URL parameters or routing.

4. Favourite recipes

Add a heart icon to each recipe card. Users can save and remove their favourite recipes.
Store favourites using localStorage so they remain saved after refreshing the page.
Learn: localStorage, JSON.stringify(), JSON.parse(), array operations.

5. Interactive ingredients checklist

Users can tick ingredients as they prepare a recipe.
Learn: checkbox events, DOM manipulation, state management.

6. Serving size calculator

If a recipe serves 2 people, users can change it to 4 or 6 people. Ingredient quantities update automatically.
Learn: calculations, numbers, objects, updating the DOM.

7. Print and share recipes

Allow users to print a recipe or share it with others.
Learn: window.print(), Web Share API, Clipboard API.

8. Newsletter functionality

Validate email addresses and connect the form to an actual subscription service or backend.
Learn: form events, validation, fetch(), asynchronous JavaScript.

--------------------------------------------------------

Stage 1 — Recipe Data Structure
Starting now
 Our first goal: Store recipe information in JavaScript instead of manually writing every recipe card in HTML.
 1. Understand what we're building
Currently, our recipe cards are written directly in index.html.

For example, the HTML contains information like:
- Creamy Garlic Mushroom Pasta
- Pasta
- 25 minutes
- Easy

This works for a static website, but imagine we eventually have 50 or 100 recipes.

Writing every card manually in HTML would become difficult to maintain.

Instead, we'll store recipe information in JavaScript and generate the cards automatically.

Our new application structure :-
data.js:
Stores recipe information: names, categories, images, cooking times, ingredients, etc.

script.js:
Reads the recipe data and controls the application functionality.

index.html:
Displays the generated recipe cards to visitors.


*****************  MODULE-2 : Favourite Recipes  *******************
-> files: favourite.html,favourite.js,script.js,index.html,recipes.js

Planned functionality: 
1. Favourite button: Add a heart icon to each recipe card.
2. Add favourite: Clicking the heart saves that recipe.
3. Remove favourite: Clicking again removes it.
4. Persistence: Use localStorage so favourites remain after refreshing.
5. Favourite collection: Create a page where users can view saved recipes.

=> JavaScript needs to do three things:

    1. Identify the recipe
    Every recipe already has a unique id in your allRecipes array.
    2. Store its ID in a favourites array
    3. Save the IDs in localStorage
    - localStorage stores data as strings. JSON.stringify() converts our JavaScript array into a string so the browser can save it.
    - When we retrieve the data, we'll use JSON.parse() to convert it back into an array.


*****************  MODULE-3 : Recipes Detail page *******************

=> Our first implementation step
We'll start with three JavaScript concepts:
1. URLSearchParams – reads the ID from the URL.
2. find() – finds the recipe matching that ID.
3. insertAdjacentHTML() – inserts the recipe details into the page.
For example:
recipe.html?id=1

JavaScript reads 1, searches allRecipes, and finds the matching recipe.