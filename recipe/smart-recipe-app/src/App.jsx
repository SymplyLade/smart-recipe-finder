// import { useState } from "react";
// import LandingPage from "./components/LandingPage";
// import RecipeCard from "./components/RecipeCard";

// // Full recipe list (including many popular and Nigerian foods)
// const recipes = [
//   {
//     name: "Spaghetti Carbonara",
//     category: "Dinner",
//     ingredients: ["Spaghetti", "Eggs", "Bacon", "Parmesan cheese", "Pepper"],
//     instructions: "Cook spaghetti. Mix eggs and cheese. Fry bacon. Combine all with pepper.",
//   },
//   {
//     name: "Avocado Toast",
//     category: "Breakfast",
//     ingredients: ["Bread", "Avocado", "Salt", "Pepper", "Lemon juice"],
//     instructions: "Toast bread. Mash avocado with salt, pepper, lemon. Spread on toast.",
//   },
//   {
//     name: "Chicken Salad",
//     category: "Lunch",
//     ingredients: ["Chicken breast", "Lettuce", "Tomatoes", "Cucumber", "Olive oil"],
//     instructions: "Grill chicken. Chop veggies. Mix all with olive oil.",
//   },
//   {
//     name: "Pancakes",
//     category: "Breakfast",
//     ingredients: ["Flour", "Milk", "Eggs", "Sugar", "Baking powder"],
//     instructions: "Mix ingredients. Pour batter on skillet. Cook until golden.",
//   },
//   {
//     name: "Fruit Smoothie",
//     category: "Snack",
//     ingredients: ["Banana", "Strawberries", "Yogurt", "Honey"],
//     instructions: "Blend all ingredients until smooth.",
//   },
//   {
//     name: "Jollof Rice",
//     category: "Lunch",
//     ingredients: ["Rice", "Tomato paste", "Onions", "Bell peppers", "Vegetable oil", "Spices"],
//     instructions: "Cook rice. Fry tomato paste with onions and peppers. Mix with rice.",
//   },
//   {
//     name: "Ofada Rice & Ayamase",
//     category: "Lunch",
//     ingredients: ["Ofada rice", "Green pepper sauce", "Palm oil", "Beef", "Spices"],
//     instructions: "Cook rice. Prepare sauce with palm oil and green peppers. Serve together.",
//   },
//   {
//     name: "Amala & Ewedu",
//     category: "Dinner",
//     ingredients: ["Yam flour", "Ewedu leaves", "Palm oil", "Beef", "Spices"],
//     instructions: "Cook amala. Prepare ewedu soup. Serve together with meat.",
//   },
//   {
//     name: "Shawarma",
//     category: "Snack",
//     ingredients: ["Flatbread", "Chicken", "Lettuce", "Tomatoes", "Sauce"],
//     instructions: "Cook chicken. Assemble in flatbread with veggies and sauce.",
//   },
//   {
//     name: "Pizza",
//     category: "Dinner",
//     ingredients: ["Pizza base", "Tomato sauce", "Cheese", "Toppings"],
//     instructions: "Spread sauce on base. Add cheese and toppings. Bake in oven.",
//   },
//   {
//     name: "Fried Plantain",
//     category: "Snack",
//     ingredients: ["Ripe plantains", "Vegetable oil", "Salt"],
//     instructions: "Slice plantains. Fry in hot oil until golden. Sprinkle salt.",
//   },
//   {
//     name: "Egusi Soup",
//     category: "Dinner",
//     ingredients: ["Melon seeds", "Spinach", "Palm oil", "Beef", "Fish", "Spices"],
//     instructions: "Grind melon seeds. Cook with palm oil, spinach, meat, and spices.",
//   },
//   {
//     name: "Okra Soup",
//     category: "Dinner",
//     ingredients: ["Okra", "Palm oil", "Meat", "Fish", "Spices"],
//     instructions: "Chop okra. Cook with palm oil, meat, and spices until thick.",
//   },
//   {
//     name: "Beans & Dodo",
//     category: "Lunch",
//     ingredients: ["Black-eyed beans", "Ripe plantains", "Vegetable oil", "Onions", "Spices"],
//     instructions: "Cook beans. Fry plantains. Serve together with seasoning.",
//   },
//   {
//     name: "Egusi & Fufu",
//     category: "Dinner",
//     ingredients: ["Melon seeds", "Fufu", "Palm oil", "Meat", "Spices"],
//     instructions: "Cook egusi soup. Serve with fufu.",
//   },
//   {
//     name: "Tea",
//     category: "Breakfast",
//     ingredients: ["Water", "Tea leaves", "Milk", "Sugar"],
//     instructions: "Boil water. Add tea leaves. Pour milk and sugar as desired.",
//   },
//   {
//     name: "Coffee",
//     category: "Breakfast",
//     ingredients: ["Water", "Coffee powder", "Sugar", "Milk"],
//     instructions: "Boil water. Add coffee powder. Mix in sugar and milk.",
//   },
//   {
//     name: "Bread & Egg",
//     category: "Breakfast",
//     ingredients: ["Bread", "Eggs", "Butter", "Salt", "Pepper"],
//     instructions: "Toast bread. Fry or boil eggs. Serve together.",
//   },
//   // Add as many foods as you like
// ];

// export default function App() {
//   const [started, setStarted] = useState(false);
//   const [recipeName, setRecipeName] = useState("");
//   const [recipe, setRecipe] = useState(null);
//   const [error, setError] = useState("");

//   const getRecipe = () => {
//     const found = recipes.find(
//       (r) => r.name.toLowerCase() === recipeName.toLowerCase()
//     );
//     if (found) {
//       setRecipe(found);
//       setError("");
//     } else {
//       setRecipe(null);
//       setError("Recipe not found. Try another!");
//     }
//   };

//   if (!started) {
//     return <LandingPage onStart={() => setStarted(true)} />;
//   }

//   return (
//     <div className="min-h-screen bg-green-50 flex flex-col items-center p-6">
//       <h1 className="text-4xl font-extrabold mb-8 text-green-800 text-center">
//         Custom Recipe Finder
//       </h1>

//       <div className="mb-6 flex flex-col sm:flex-row gap-3">
//         <input
//           type="text"
//           placeholder="Enter recipe name..."
//           value={recipeName}
//           onChange={(e) => setRecipeName(e.target.value)}
//           className="px-4 py-2 rounded-lg border border-green-400 focus:outline-none focus:ring-2 focus:ring-green-600"
//         />
//         <button
//           onClick={getRecipe}
//           className="bg-green-600 hover:bg-green-700 text-white px-6 py-2 rounded-lg transition"
//         >
//           Get Recipe
//         </button>
//       </div>            <FaExclamationTriangle style={{ marginRight:"0.45rem", verticalAlign:"-2px" }} /> {error}
//       {recipe && <RecipeCard recipe={recipe} />}
//     </div>
//   );
// }





import { useState, useRef, useEffect } from "react";
import { AuthProvider, useAuth } from "./context/AuthContext";
import { ThemeProvider, useTheme } from "./context/ThemeContext";
import LandingPage from "./components/LandingPage";
import AboutPage from "./components/AboutPage";
import ServicesPage from "./components/ServicesPage";
import RecipeCard from "./components/RecipeCard";
import LoginPage from "./components/auth/LoginPage";
import SignupPage from "./components/auth/SignupPage";
import ForgotPasswordPage from "./components/auth/ForgotPasswordPage";
import ResetPasswordPage from "./components/auth/ResetPasswordPage";
import { FaUtensils, FaHandSparkles, FaHeart, FaExclamationTriangle, FaTimes, FaMoon, FaSun } from "react-icons/fa";
import { recipeUrl } from "./config/api";

const CATEGORIES = [
  "Snack",
  "Nigerian recipes",
  "Other West African",
  "European",
  "Asian",
  "Americas & Caribbean",
  "Middle East & North Africa",
  "Continental Africa",
  "More International",
];

const CATEGORY_MEALS = {
  "Snack": [
    "Puff Puff",
    "Chin Chin",
    "Suya",
    "Kilishi",
    "Akara (Bean Fritters)",
  ],
  "Nigerian recipes": [
    "Jollof Rice",
    "Fried Rice",
    "Coconut Rice",
    "Ofada Rice and Ayamase",
    "White Rice and Stew",
    "Native Rice",
    "Party Jollof",
    "Moi Moi",
    "Akara",
    "Beans and Plantain",
    "Ewa Agoyin",
    "Porridge Beans",
    "Yam Porridge",
    "Boiled Yam and Egg Sauce",
    "Asaro (Yam Pottage)",
    "Pounded Yam and Egusi",
    "Amala and Ewedu",
    "Semovita and Okra Soup",
    "Tuwo Shinkafa",
    "Tuwo Masara",
    "Egusi Soup",
    "Ogbono Soup",
    "Afang Soup",
    "Edikang Ikong",
    "Banga Soup",
    "Oha Soup",
    "Bitterleaf Soup",
    "Nsala Soup",
    "Okra Soup",
    "Pepper Soup",
    "Nkwobi",
    "Isi Ewu",
    "Asun",
    "Suya",
    "Kilishi",
    "Boli and Fish",
    "Puff Puff",
    "Chin Chin",
    "Buns",
    "Zobo Drink",
    "Kunu Aya",
    "Kunu Zaki",
    "Fura da Nono",
    "Palm Wine",
    "Chapman",
    "Tiger Nut Milk",
    "Sobo and Pineapple Mix",
    "Ginger Drink",
    "Tamarind Drink",
  ],
  "Other West African": [
    "Ghanaian Waakye",
    "Senegalese Thieboudienne",
    "Ghanaian Banku and Tilapia",
    "Fufu and Light Soup",
    "Afang Soup",
    "Yassa Chicken",
  ],
  "European": [
    "Spaghetti Carbonara",
    "Paella",
    "Coq au Vin",
    "Moussaka",
    "Beef Stroganoff",
    "Ratatouille",
  ],
  "Asian": [
    "Chicken Biryani",
    "Pad Thai",
    "Sushi Roll",
    "Ramen",
    "Butter Chicken",
    "Kimchi Fried Rice",
  ],
  "Americas & Caribbean": [
    "Jamaican Jerk Chicken",
    "Cuban Ropa Vieja",
    "Tacos al Pastor",
    "Cajun Gumbo",
    "Arroz con Pollo",
    "Dominican Mangu",
  ],
  "Middle East & North Africa": [
    "Shawarma",
    "Moroccan Tagine",
    "Egyptian Koshari",
    "Falafel",
    "Hummus and Pita",
    "Couscous Royale",
  ],
  "Continental Africa": [
    "Ethiopian Doro Wat",
    "South African Bobotie",
    "Kenyan Pilau",
    "Tanzanian Ugali and Sukuma Wiki",
    "Mozambican Peri-Peri Chicken",
    "Somali Bariis Iskukaris",
  ],
  "More International": [
    "Avocado Toast",
    "Chicken Caesar Salad",
    "Chocolate Lava Cake",
    "Grilled Salmon Bowl",
    "Vegetable Stir Fry",
    "Mushroom Risotto",
  ],
};

// â”€â”€â”€ Spinner â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€
function Spinner() {
  return (
    <div style={{ display:"flex", flexDirection:"column", alignItems:"center", justifyContent:"center", padding:"3rem", gap:"1rem" }}>
      <div style={{ width:44, height:44, border:"4px solid #f0e6d3", borderTop:"4px solid #c8502a", borderRadius:"50%", animation:"spin 0.8s linear infinite" }} />
      <p style={{ color:"#b08060", fontFamily:"'Georgia',serif", fontStyle:"italic", fontSize:"0.9rem" }}>Cooking up your recipeâ€¦</p>
      <style>{`@keyframes spin { to { transform: rotate(360deg); } }`}</style>
    </div>
  );
}

// â”€â”€â”€ Recipe App (protected) â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€
function RecipeApp({ onLogout, onNavigate }) {
  const { user } = useAuth();
  const { theme } = useTheme();
  const isDark = theme === "dark";
  const [query, setQuery]         = useState("");
  const [category, setCategory]   = useState("");
  const [recipes, setRecipes]     = useState([]);
  const [loading, setLoading]     = useState(false);
  const [error, setError]         = useState("");
  const [favorites, setFavorites] = useState([]);
  const [showFav, setShowFav]     = useState(false);
  const [history, setHistory]     = useState([]);
  const [selectedMeal, setSelectedMeal] = useState("");
  const [isListening, setIsListening] = useState(false);
  const [isSpeaking, setIsSpeaking] = useState(false);
  const [availableCategories, setAvailableCategories] = useState([]);
  const [availableMealsByCategory, setAvailableMealsByCategory] = useState({});
  const inputRef = useRef(null);
  const recognitionRef = useRef(null);

  useEffect(() => { inputRef.current?.focus(); }, []);
  useEffect(() => () => window.speechSynthesis?.cancel(), []);
  useEffect(() => {
    const loadCatalog = async () => {
      try {
        const res = await fetch(recipeUrl("/recipes?limit=500"));
        const data = await res.json();
        if (!res.ok) return;
        const items = Array.isArray(data?.recipes) ? data.recipes : [];
        const grouped = {};
        const snackMeals = [];
        for (const recipe of items) {
          const cat = String(recipe?.category || "").trim();
          const meal = String(recipe?.name || "").trim();
          const kind = String(recipe?.type || "").trim().toLowerCase();
          if (!cat || !meal) continue;
          if (!grouped[cat]) grouped[cat] = [];
          grouped[cat].push(meal);
          if (kind.includes("snack")) snackMeals.push(meal);
        }
        const uniqueSorted = {};
        Object.keys(grouped).forEach((cat) => {
          uniqueSorted[cat] = Array.from(new Set(grouped[cat])).sort((a, b) => a.localeCompare(b));
        });
        if (snackMeals.length) {
          uniqueSorted["Snack"] = Array.from(new Set(snackMeals)).sort((a, b) => a.localeCompare(b));
        }
        const cats = Object.keys(uniqueSorted).sort((a, b) => a.localeCompare(b));
        setAvailableMealsByCategory(uniqueSorted);
        setAvailableCategories(cats);
        setCategory((prev) => (prev && cats.includes(prev) ? prev : (cats[0] || "")));
      } catch {
        // Keep fallback UI if catalog fetch fails.
      }
    };
    loadCatalog();
  }, []);

  const toggleFav = (name) =>
    setFavorites(f => f.includes(name) ? f.filter(n => n !== name) : [...f, name]);

  const normalizeCategory = (incoming) => {
    const value = String(incoming || "").trim().toLowerCase();
    const valid = availableCategories;
    const exact = valid.find((c) => c.toLowerCase() === value);
    if (exact) return exact;
    if (category) return category;
    return valid[0] || "";
  };

  const normalizeRecipe = (recipe) => {
    return {
      ...recipe,
      category: normalizeCategory(recipe?.category),
    };
  };

  const supportsSpeechRecognition = Boolean(window.SpeechRecognition || window.webkitSpeechRecognition);
  const supportsSpeechSynthesis = Boolean(window.speechSynthesis);

  const buildSpeechText = (list) => {
    if (!Array.isArray(list) || list.length === 0) return "";
    const first = list[0];
    const ingredientText = Array.isArray(first.ingredients)
      ? first.ingredients
          .slice(0, 6)
          .map((ing) => {
            if (typeof ing === "string") return ing;
            return `${ing.name}${ing.measurement ? `, ${ing.measurement}` : ""}`;
          })
          .join(", ")
      : "";
    const stepsText = Array.isArray(first.steps) ? first.steps.slice(0, 4).join(". ") : "";
    return `Recipe found: ${first.name}. ` +
      `Ingredients include: ${ingredientText}. Steps: ${stepsText}.`;
  };

  const speakRecipes = (list) => {
    if (!supportsSpeechSynthesis) return;
    const text = buildSpeechText(list);
    if (!text) return;
    window.speechSynthesis.cancel();
    const utterance = new SpeechSynthesisUtterance(text);
    utterance.rate = 0.95;
    utterance.pitch = 1;
    utterance.onend = () => setIsSpeaking(false);
    utterance.onerror = () => setIsSpeaking(false);
    setIsSpeaking(true);
    window.speechSynthesis.speak(utterance);
  };
  const stopSpeaking = () => {
    if (!supportsSpeechSynthesis) return;
    window.speechSynthesis.cancel();
    setIsSpeaking(false);
  };
  const fetchSearchRecipes = async (term) => {
    const cleaned = term.trim();
    if (!cleaned) return [];

    const params = new URLSearchParams({ search: cleaned, limit: "10" });
    if (category === "Snack") {
      params.set("type", "Snack");
    } else {
      params.set("category", category);
    }
    const res = await fetch(recipeUrl(`/recipes?${params.toString()}`));
    const data = await res.json();
    if (!res.ok) throw new Error(data?.detail || "Recipe search failed");
    return Array.isArray(data?.recipes) ? data.recipes : [];
  };

  const runSearch = async (term) => {
    const activeQuery = term.trim();
    if (!activeQuery) return;
    setLoading(true);
    setError("");

    try {
      const webResults = await fetchSearchRecipes(activeQuery);
      const normalized = webResults.map(normalizeRecipe);
      const queryLower = activeQuery.toLowerCase();
      const exact = normalized.filter(
        (r) => String(r.name || "").trim().toLowerCase() === queryLower
      );
      const startsWith = normalized.filter(
        (r) => String(r.name || "").trim().toLowerCase().startsWith(queryLower)
      );
      const contains = normalized.filter(
        (r) => String(r.name || "").trim().toLowerCase().includes(queryLower)
      );
      const bestMatchPool = exact.length
        ? exact
        : startsWith.length
          ? startsWith
          : contains;
      const filtered = bestMatchPool.length ? [bestMatchPool[0]] : [];

      if (!filtered.length) {
        setRecipes([]);
        setError("No recipes found for that search. Try another dish name.");
      } else {
        setRecipes(filtered);
      }

      setHistory((h) => [activeQuery, ...h.filter((q) => q !== activeQuery)].slice(0, 5));
    } catch (err) {
      setRecipes([]);
      const message = String(err?.message || "");
      setError(message || "Could not search recipes right now. Please try again.");
    }

    setLoading(false);
  };

  const handleSearch = async () => runSearch(query);
  const handleCategoryChange = (cat) => {
    setCategory(cat);
    setSelectedMeal("");
  };

  const startVoiceInput = () => {
    if (!supportsSpeechRecognition || isListening) return;
    const SpeechRecognition = window.SpeechRecognition || window.webkitSpeechRecognition;
    const recognition = new SpeechRecognition();
    recognition.lang = "en-US";
    recognition.interimResults = false;
    recognition.maxAlternatives = 1;
    recognition.onstart = () => setIsListening(true);
    recognition.onend = () => setIsListening(false);
    recognition.onerror = () => {
      setIsListening(false);
      setError("Voice input failed. Please try again.");
    };
    recognition.onresult = (event) => {
      const transcript = event.results?.[0]?.[0]?.transcript?.trim() || "";
      if (!transcript) return;
      setQuery(transcript);
      runSearch(transcript);
    };
    recognitionRef.current = recognition;
    recognition.start();
  };

  const stopVoiceInput = () => {
    recognitionRef.current?.stop();
    setIsListening(false);
  };
  const displayed = showFav ? recipes.filter(r => favorites.includes(r.name)) : recipes;

  return (
    <div className="app-shell" style={{ minHeight:"100vh", background:isDark ? "#0b1220" : "#f3f6fb", color: isDark ? "#e2e8f0" : "#0f172a", fontFamily:"'Merriweather', Georgia, serif" }}>
      <style>{`
        @keyframes spin    { to { transform: rotate(360deg); } }
        @keyframes fadeUp  { from { opacity:0; transform:translateY(18px); } to { opacity:1; transform:translateY(0); } }
        * { box-sizing: border-box; }
        ::placeholder { color: #94a3b8; }
        input:focus { outline: none; }

        @media (max-width: 1024px) {
          .app-main { padding: 1.5rem 1.25rem !important; }
          .search-card { padding: 1.4rem !important; }
        }

        @media (max-width: 768px) {
          .app-header { padding: 0.8rem 1rem !important; }
          .header-actions { width: 100%; }
          .app-main { padding: 1rem !important; }
          .search-card { border-radius: 12px !important; }
          .controls-row {
            display: grid !important;
            grid-template-columns: 1fr 1fr !important;
            gap: 0.6rem !important;
          }
          .controls-row input {
            grid-column: 1 / -1 !important;
            min-width: 0 !important;
            width: 100% !important;
          }
          .controls-row button {
            width: 100% !important;
          }
          .results-header {
            flex-direction: column !important;
            align-items: flex-start !important;
            gap: 0.45rem !important;
          }
        }

        @media (max-width: 480px) {
          .controls-row { grid-template-columns: 1fr !important; }
          .search-card { padding: 1rem !important; }
          .category-row button {
            font-size: 0.72rem !important;
            padding: 0.34rem 0.7rem !important;
          }
          .app-main { padding: 0.85rem !important; }
        }
      `}</style>

      {/* â”€â”€ Header â”€â”€ */}
      <header className="app-header" style={{ background:"linear-gradient(135deg,#0f172a,#1e293b)", padding:"0.95rem 2.2rem", display:"flex", alignItems:"center", justifyContent:"space-between", position:"sticky", top:0, zIndex:100, boxShadow:"0 10px 24px rgba(15,23,42,0.22)", flexWrap:"wrap", gap:"0.75rem" }}>
        <div style={{ display:"flex", alignItems:"center", gap:"0.6rem" }}>
          <FaUtensils size={20} color="#f59e0b" />
          <span style={{ color:"#fff", fontWeight:800, fontSize:"1.1rem", letterSpacing:"-0.2px" }}>
            LNC <span style={{ color:"#fbbf24" }}>(LADENUTRICARE)</span>
          </span>
        </div>

        <div className="header-actions" style={{ display:"flex", gap:"0.6rem", alignItems:"center", flexWrap:"wrap" }}>
          {user && (
            <span style={{ color:"rgba(255,255,255,0.7)", fontSize:"0.82rem" }}><FaHandSparkles style={{ marginRight:"0.3rem", verticalAlign:"-2px" }} /> {user.full_name?.split(" ")[0]}
            </span>
          )}
          <button
            onClick={() => setShowFav(s => !s)}
            style={{ background:showFav?"#2563eb":"rgba(255,255,255,0.08)", border:"1px solid rgba(255,255,255,0.24)", color:"#fff", padding:"0.32rem 0.82rem", borderRadius:10, cursor:"pointer", fontSize:"0.76rem", fontWeight:700, fontFamily:"inherit", transition:"all 0.2s" }}
          >
            <FaHeart style={{ marginRight:"0.35rem", verticalAlign:"-2px" }} /> Favorites {favorites.length > 0 && `(${favorites.length})`}
          </button>
          {user ? (
              <button onClick={onLogout} style={{ background:"transparent", border:"1px solid rgba(255,255,255,0.24)", color:"rgba(255,255,255,0.9)", padding:"0.32rem 0.78rem", borderRadius:10, cursor:"pointer", fontSize:"0.74rem", fontFamily:"inherit", fontWeight:600 }}>
                Sign Out
              </button>
            ) : (
              <button onClick={() => onNavigate("login")} style={{ background:"transparent", border:"1px solid rgba(255,255,255,0.24)", color:"rgba(255,255,255,0.9)", padding:"0.32rem 0.78rem", borderRadius:10, cursor:"pointer", fontSize:"0.74rem", fontFamily:"inherit", fontWeight:600 }}>
                Sign In
              </button>
            )}
        </div>
      </header>

      <main className="app-main" style={{ width:"100%", maxWidth:1200, margin:"0 auto", padding:"2rem 1.5rem" }}>

        {/* â”€â”€ Search card â”€â”€ */}
        <div className="search-card" style={{ background:isDark ? "#111827" : "#ffffff", borderRadius:14, padding:"1.8rem", boxShadow:isDark ? "0 8px 28px rgba(2,6,23,0.45)" : "0 8px 28px rgba(15,23,42,0.08)", border:`1px solid ${isDark ? "#334155" : "#e2e8f0"}`, marginBottom:"1.3rem", animation:"fadeUp 0.4s ease forwards" }}>
          <h2 style={{ fontSize:"1.35rem", color:isDark ? "#f8fafc" : "#0f172a", fontWeight:800, margin:"0 0 0.2rem 0" }}>Find a Recipe</h2>
          <p style={{ color:isDark ? "#cbd5e1" : "#475569", fontSize:"0.9rem", marginBottom:"1.15rem" }}>
            Search any dish and generate a full recipe with AI
          </p>

          {/* Category dropdown */}
          <div style={{ marginBottom: recipes.length === 0 ? "1rem" : 0 }}>
            <p style={{ fontSize:"0.74rem", color:isDark ? "#94a3b8" : "#64748b", letterSpacing:"1px", textTransform:"uppercase", marginBottom:"0.5rem" }}>
              Category
            </p>
            <select
              value={category}
              onChange={(e) => handleCategoryChange(e.target.value)}
              style={{
                width: "100%",
                maxWidth: 420,
                padding: "0.62rem 0.8rem",
                borderRadius: 10,
                border: `1px solid ${isDark ? "#475569" : "#cbd5e1"}`,
                background: isDark ? "#0f172a" : "#fff",
                color: isDark ? "#f8fafc" : "#0f172a",
                fontSize: "0.86rem",
                fontFamily: "inherit",
              }}
            >
              {availableCategories.map((cat) => (
                <option key={cat} value={cat}>
                  {cat}
                </option>
              ))}
            </select>
          </div>

          {category && availableMealsByCategory[category]?.length > 0 && (
            <div style={{ marginTop: "0.2rem", marginBottom: "1rem" }}>
              <p style={{ fontSize:"0.74rem", color:isDark ? "#94a3b8" : "#64748b", letterSpacing:"1px", textTransform:"uppercase", marginBottom:"0.5rem" }}>
                Meals in {category}
              </p>
              <select
                value={selectedMeal}
                onChange={(e) => {
                  const meal = e.target.value;
                  setSelectedMeal(meal);
                  if (!meal) return;
                  setQuery(meal);
                }}
                style={{
                  width: "100%",
                  maxWidth: 420,
                  padding: "0.62rem 0.8rem",
                  borderRadius: 10,
                  border: `1px solid ${isDark ? "#475569" : "#cbd5e1"}`,
                  background: isDark ? "#0f172a" : "#fff",
                  color: isDark ? "#f8fafc" : "#0f172a",
                  fontSize: "0.86rem",
                  fontFamily: "inherit",
                }}
              >
                <option value="">Select a meal from this category</option>
                {availableMealsByCategory[category].map((meal) => (
                  <option key={meal} value={meal}>
                    {meal}
                  </option>
                ))}
              </select>
            </div>
          )}

          {/* Input row */}
          <div className="controls-row" style={{ display:"flex", gap:"0.7rem", marginBottom:"1rem", flexWrap:"wrap" }}>
            <input
              ref={inputRef}
              value={query}
              onChange={e => setQuery(e.target.value)}
              onKeyDown={e => e.key === "Enter" && handleSearch()}
              placeholder="e.g. Chicken Tikka Masala, Chocolate Cakeâ€¦"
              style={{ flex:1, minWidth:220, padding:"0.85rem 1rem", borderRadius:10, border:`1px solid ${isDark ? "#475569" : "#cbd5e1"}`, fontSize:"0.95rem", fontFamily:"inherit", color:isDark ? "#f8fafc" : "#0f172a", background:isDark ? "#0f172a" : "#fff", transition:"border 0.2s, box-shadow 0.2s" }}
              onFocus={e  => { e.target.style.borderColor = "#2563eb"; e.target.style.boxShadow = "0 0 0 3px rgba(37,99,235,0.12)"; }}
              onBlur={e   => { e.target.style.borderColor = "#cbd5e1"; e.target.style.boxShadow = "none"; }}
            />
            <button
              onClick={handleSearch}
              disabled={loading}
              style={{ background:"#1d4ed8", color:"#fff", border:"none", padding:"0.68rem 1.12rem", borderRadius:10, fontSize:"0.82rem", fontWeight:700, cursor:loading?"not-allowed":"pointer", opacity:loading?0.7:1, fontFamily:"inherit", whiteSpace:"nowrap", transition:"all 0.2s" }}
              onMouseEnter={e => { if (!loading) e.currentTarget.style.transform = "translateY(-1px)"; }}
              onMouseLeave={e => e.currentTarget.style.transform = "translateY(0)"}
            >
              {loading ? "Cooking..." : "Search"}
            </button>
            <button
              onClick={isListening ? stopVoiceInput : startVoiceInput}
              disabled={!supportsSpeechRecognition}
              style={{ background:isListening ? "#0f172a" : (isDark ? "#111827" : "#fff"), color:isListening ? "#fff" : (isDark ? "#e2e8f0" : "#334155"), border:`1px solid ${isDark ? "#475569" : "#cbd5e1"}`, padding:"0.68rem 0.82rem", borderRadius:10, fontSize:"0.8rem", fontWeight:700, cursor:!supportsSpeechRecognition?"not-allowed":"pointer", opacity:!supportsSpeechRecognition?0.55:1, fontFamily:"inherit", whiteSpace:"nowrap" }}
            >
              {isListening ? "Listening..." : "Voice Input"}
            </button>
            <button
              onClick={() => (isSpeaking ? stopSpeaking() : speakRecipes(displayed))}
              disabled={!supportsSpeechSynthesis || displayed.length === 0}
              style={{ background:isDark ? "#111827" : "#fff", color:isDark ? "#e2e8f0" : "#334155", border:`1px solid ${isDark ? "#475569" : "#cbd5e1"}`, padding:"0.68rem 0.82rem", borderRadius:10, fontSize:"0.8rem", fontWeight:700, cursor:(!supportsSpeechSynthesis || displayed.length===0)?"not-allowed":"pointer", opacity:(!supportsSpeechSynthesis || displayed.length===0)?0.55:1, fontFamily:"inherit", whiteSpace:"nowrap" }}
            >
              {isSpeaking ? "Stop Reading" : "Read Response"}
            </button>
          </div>

          {/* Search history */}
          {history.length > 0 && recipes.length === 0 && !loading && (
            <div style={{ marginTop:"0.9rem" }}>
              <p style={{ fontSize:"0.7rem", color:isDark ? "#94a3b8" : "#64748b", letterSpacing:"1.2px", textTransform:"uppercase", marginBottom:"0.45rem" }}>Recent</p>
              <div style={{ display:"flex", gap:"0.5rem", flexWrap:"wrap" }}>
                {history.map(h => (
                  <button key={h} onClick={() => setQuery(h)}
                    style={{ background:"none", border:"none", color:"#1d4ed8", fontSize:"0.82rem", cursor:"pointer", fontFamily:"inherit", textDecoration:"underline" }}
                  >
                    ↳ {h}
                  </button>
                ))}
              </div>
            </div>
          )}
        </div>

        {/* â”€â”€ Error â”€â”€ */}
        {error && (
          <div style={{ background:"#fef2f2", border:"1px solid #fecaca", borderRadius:10, padding:"0.9rem 1.1rem", color:"#b91c1c", marginBottom:"1rem", fontSize:"0.9rem" }}>
            <FaExclamationTriangle style={{ marginRight:"0.45rem", verticalAlign:"-2px" }} /> {error}
          </div>
        )}

        {/* â”€â”€ Loading â”€â”€ */}
        {loading && <Spinner />}

        {/* â”€â”€ Results header â”€â”€ */}
        {!loading && displayed.length > 0 && (
          <div className="results-header" style={{ display:"flex", justifyContent:"space-between", alignItems:"center", marginBottom:"1rem" }}>
            <p style={{ color:"#334155", fontSize:"0.88rem", fontWeight:600 }}>
              {showFav
                ? `Your saved recipes (${displayed.length})`
                : `${displayed.length} recipe${displayed.length > 1 ? "s" : ""} for "${query}"`}
            </p>
            <button
              onClick={() => { setRecipes([]); setQuery(""); setShowFav(false); }}
              style={{ background:"none", border:"none", color:"#1d4ed8", cursor:"pointer", fontSize:"0.82rem", fontFamily:"inherit", fontWeight:600 }}
            >
              <FaTimes style={{ marginRight:"0.35rem", verticalAlign:"-1px" }} /> Clear
            </button>
          </div>
        )}

        {/* â”€â”€ Empty favorites â”€â”€ */}
        {showFav && displayed.length === 0 && (
          <div style={{ textAlign:"center", padding:"3.5rem 1rem", color:"#64748b" }}>
            <div style={{ marginBottom:"0.6rem", opacity:0.85 }}><FaHeart size={36} color="#1d4ed8" /></div>
            <p>No favorites yet â€” heart a recipe to save it here!</p>
          </div>
        )}

        {/* â”€â”€ Recipe grid â”€â”€ */}
        <div style={{ display:"flex", flexDirection:"column", gap:"1.25rem", width:"100%" }}>
          {displayed.map((recipe, i) => (
            <div key={i} style={{ animation:`fadeUp 0.4s ease ${i * 0.08}s both`, width:"100%" }}>
              <RecipeCard
                recipe={recipe}
                isFavorite={favorites.includes(recipe.name)}
                onToggleFavorite={toggleFav}
                fullScreen
              />
            </div>
          ))}
        </div>

        {/* â”€â”€ Empty state â”€â”€ */}
        {!loading && recipes.length === 0 && !showFav && (
          <div style={{ textAlign:"center", padding:"4rem 2rem" }}>
            <div style={{ marginBottom:"1rem", opacity:0.45 }}><FaUtensils size={52} color="#64748b" /></div>
            <p style={{ color:"#475569", fontSize:"1.02rem" }}>
              Search for any dish above to get started
            </p>
          </div>
        )}
      </main>
    </div>
  );
}

// â”€â”€â”€ Router â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€
function Router() {
  const { user, logout, loading } = useAuth();
  const { theme, toggleTheme } = useTheme();
  const [page, setPage] = useState(() => {
    const params = new URLSearchParams(window.location.search);
    if (params.get("token")) return "reset-password";
    return "landing";
  });

  // Auto-redirect logged-in users away from auth pages
  useEffect(() => {
    if (!loading && user && ["landing","login","signup"].includes(page)) {
      setPage("app");
    }
  }, [user, loading, page]);

  const navigate  = (p) => setPage(p);
  const handleLogout = () => { logout(); setPage("landing"); };

  // Full-screen loader while restoring session
  if (loading) return (
    <div style={{ minHeight:"100vh", background: theme === "dark" ? "#0f172a" : "#e2e8f0", display:"flex", alignItems:"center", justifyContent:"center" }}>
      <div style={{ width:44, height:44, border:"4px solid rgba(200,80,42,0.25)", borderTop:"4px solid #e8824a", borderRadius:"50%", animation:"spin 0.8s linear infinite" }} />
      <style>{`@keyframes spin { to { transform:rotate(360deg); } }`}</style>
    </div>
  );

  let content = <LandingPage onStart={() => setPage("services")} onNavigate={navigate} />;
  if (page === "app") content = <RecipeApp onLogout={handleLogout} onNavigate={navigate} />;
  if (page === "services") content = <ServicesPage onNavigate={navigate} />;
  if (page === "about") content = <AboutPage onNavigate={navigate} />;
  if (page === "login") content = <LoginPage onNavigate={navigate} />;
  if (page === "signup") content = <SignupPage onNavigate={navigate} />;
  if (page === "forgot-password") content = <ForgotPasswordPage onNavigate={navigate} />;
  if (page === "reset-password") content = <ResetPasswordPage onNavigate={navigate} />;

  return (
    <>
      {content}
      <button
        onClick={toggleTheme}
        aria-label="Toggle theme"
        title={theme === "dark" ? "Switch to light mode" : "Switch to dark mode"}
        style={{
          position: "fixed",
          bottom: 18,
          right: 14,
          width: 40,
          height: 40,
          borderRadius: "999px",
          border: "1px solid #94a3b8",
          background: theme === "dark" ? "#111827" : "#ffffff",
          color: theme === "dark" ? "#fbbf24" : "#334155",
          display: "grid",
          placeItems: "center",
          cursor: "pointer",
          zIndex: 9999,
          boxShadow: "0 8px 20px rgba(2,6,23,0.2)",
        }}
      >
        {theme === "dark" ? <FaSun size={14} /> : <FaMoon size={14} />}
      </button>
    </>
  );
}

// â”€â”€â”€ Root â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€
export default function App() {
  return (
    <ThemeProvider>
      <AuthProvider>
        <Router />
      </AuthProvider>
    </ThemeProvider>
  );
}






