#  Simple Movie Search App (React + Vite)

A simple movie search application built with **React**, **React Router**, and the **OMDb API**.  
This project demonstrates component-based architecture, state management with `useState` and `useEffect`, props passing, routing, and API integration.

---

##  Features
- **Search movies** by title.
- **Movie list** view with poster, title, and year.
- **Movie details** page with full information (plot, rating, actors, etc.).
- **Reusable components**: `SearchBar`, `MovieCard`, `MovieList`.
- **Loading spinner** and error handling.
- **Favorites feature** stored in localStorage (using Context API).
- **Responsive design**.

---

##  Technologies Used
- **Vite** (React project setup)
- **React** + **React Hooks**
- **React Router DOM**
- **OMDb API**
- **CSS** (custom styling)

---

##  Project Structure
src/
api/omdb.js
assets/
components/
SearchBar.jsx
MovieCard.jsx
MovieList.jsx
Spinner.jsx
ErrorMessage.jsx
context/
FavoritesContext.jsx
pages/
Home.jsx
MovieDetails.jsx
App.jsx
App.css
index.css
main.jsx

---

##  Getting Started

### 1 Clone the repository
```bash
git clone https://github.com/your-username/React-Folder.git
cd React-Folder 
```

### 2. Install dependencies 

npm install 


### 3. Get an OMDb API key
 Sign up at http://www.omdbapi.com/apikey.aspx
 You’ll receive a key via email.

### 4. Create .env file in the root folder and add:
echo "VITE_OMDB_API_KEY=YOUR_OMDB_KEY_HERE" > .env

### 5. Start the development server
npm run dev
### App will be running at http://localhost:5173

## Scripts
### Start development server
npm run dev

### Build for production
npm run build

### Preview production build locally
npm run preview
