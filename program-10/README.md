# Program 10: Fetch Data from REST API (React)

**Objective:** Develop a React application that fetches user data from a mock REST API (`jsonplaceholder`) and displays it in a list.

### Execution Steps (Manual Instructions)

1. **Check Environment:**
   Ensure you have Node.js and npm installed:
   ```bash
   node -v
   npm -v
   ```

2. **Create React Project:**
   In your terminal, run:
   ```bash
   npx create-react-app rest-app
   ```

3. **Navigate to Project:**
   ```bash
   cd rest-app
   ```

4. **Replace App.js:**
   Replace the contents of `rest-app/src/App.js` with the code found in `program-10/App.js`.

5. **Start the Application:**
   ```bash
   npm start
   ```

### Code Explanation
- **`useState`**: Used to store the `users` array fetched from the API.
- **`useEffect`**: Triggers the `fetch` call once when the component mounts.
- **`fetch`**: Standard JavaScript API to make network requests.
- **`.map()`**: Used to iterate over the users array and render them as list items (`<li>`).
