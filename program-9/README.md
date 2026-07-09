# Program 9: React Search Filter Functionality

**Objective:** Develop a React application to build a simple search filter functionality to display a filtered list based on the user's query.

### Execution Steps (Manual Instructions)

1. **Check Environment:**
   ```bash
   node -v
   npm -v
   ```

2. **Create React Project:**
   ```bash
   npx create-react-app search-app
   ```

3. **Navigate to Project:**
   ```bash
   cd search-app
   ```

4. **Replace App.js:**
   Replace the contents of `search-app/src/App.js` with the code found in `program-9/App.js`.

5. **Start the Application:**
   ```bash
   npm start
   ```

### Code Explanation
- **`useState`**: Stores the current search query.
- **`items`**: An array of strings (fruits) to be searched.
- **`.filter()`**: Creates a new array with items that match the search query.
- **`.map()`**: Renders the filtered list items.
