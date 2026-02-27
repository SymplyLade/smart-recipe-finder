import { useState, useEffect } from "react";
import { AuthProvider, useAuth } from "./context/AuthContext";
import LoginPage from "./components/auth/LoginPage";
import SignupPage from "./components/auth/SignupPage";
import ForgotPasswordPage from "./components/auth/ForgotPasswordPage";
import ResetPasswordPage from "./components/auth/ResetPasswordPage";

// ─── Paste your SmartRecipeFinder component here or import it ─────────────────
// import SmartRecipeApp from "./components/SmartRecipeApp";
// For now we use the inline version below:

const CATEGORIES = ["All","Breakfast","Lunch","Dinner","Dessert","Snack","Vegetarian","Vegan"];
const SAMPLES = ["Spaghetti Carbonara","Chicken Tikka Masala","Avocado Toast","Beef Tacos","Chocolate Lava Cake"];
const ANTHROPIC_API_KEY = import.meta.env.VITE_ANTHROPIC_API_KEY || "";

function Spinner() {
  return (
    <div style={{display:"flex",alignItems:"center",justifyContent:"center",padding:"2rem"}}>
      <div style={{width:40,height:40,border:"4px solid #f0e6d3",borderTop:"4px solid #c8502a",borderRadius:"50%",animation:"spin 0.8s linear infinite"}}/>
    </div>
  );
}

function RecipeCard({ recipe, isFavorite, onToggle }) {
  const [expanded, setExpanded] = useState(false);
  const steps =
    Array.isArray(recipe.steps) && recipe.steps.length
      ? recipe.steps
      : typeof recipe.instructions === "string"
        ? recipe.instructions.split(/\.\s+/).map(s => s.trim()).filter(Boolean)
        : [];
  return (
    <div style={{background:"#fff",borderRadius:16,overflow:"hidden",boxShadow:"0 4px 24px rgba(0,0,0,0.08)",border:"1px solid #f0e6d3",transition:"transform 0.2s"}}
      onMouseEnter={e=>e.currentTarget.style.transform="translateY(-4px)"}
      onMouseLeave={e=>e.currentTarget.style.transform="translateY(0)"}
    >
      <div style={{background:"linear-gradient(135deg,#2d1810,#4a2318)",padding:"1.25rem 1.5rem",display:"flex",justifyContent:"space-between",alignItems:"flex-start"}}>
        <div>
          <span style={{background:"rgba(200,80,42,0.3)",color:"#e8824a",fontSize:"0.7rem",fontWeight:700,letterSpacing:"1.5px",textTransform:"uppercase",padding:"0.2rem 0.6rem",borderRadius:20,marginBottom:"0.5rem",display:"inline-block"}}>{recipe.category}</span>
          <h2 style={{fontSize:"1.2rem",fontWeight:800,color:"#fff",margin:0,fontFamily:"'Georgia',serif"}}>{recipe.name}</h2>
        </div>
        <button onClick={()=>onToggle(recipe.name)} style={{background:"none",border:"none",cursor:"pointer",fontSize:"1.4rem",filter:isFavorite?"none":"grayscale(1) opacity(0.4)",transition:"all 0.2s"}}>❤️</button>
      </div>
      {(recipe.prepTime||recipe.servings||recipe.difficulty)&&(
        <div style={{display:"flex",gap:"1rem",padding:"0.75rem 1.5rem",background:"#fdf6ee",borderBottom:"1px solid #f0e6d3",flexWrap:"wrap"}}>
          {recipe.prepTime&&<span style={{fontSize:"0.8rem",color:"#7a4a2a"}}>⏱ {recipe.prepTime}</span>}
          {recipe.servings&&<span style={{fontSize:"0.8rem",color:"#7a4a2a"}}>👤 {recipe.servings}</span>}
          {recipe.difficulty&&<span style={{fontSize:"0.8rem",color:"#7a4a2a"}}>📊 {recipe.difficulty}</span>}
        </div>
      )}
      <div style={{padding:"1.5rem"}}>
        <p style={{fontSize:"0.75rem",fontWeight:700,color:"#c8502a",letterSpacing:"1.5px",textTransform:"uppercase",marginBottom:"0.5rem"}}>Ingredients</p>
        <ul style={{margin:"0 0 1.25rem 0",padding:0,listStyle:"none"}}>
          {recipe.ingredients.slice(0,expanded?undefined:4).map((ing,i)=>(
            <li key={i} style={{display:"flex",alignItems:"center",gap:"0.5rem",padding:"0.3rem 0",fontSize:"0.9rem",color:"#3a2010",borderBottom:i<recipe.ingredients.length-1?"1px dashed #f0e6d3":"none"}}>
              <span style={{color:"#4a3020"}}>{`ingredient: ${ing}`}</span>
            </li>
          ))}
          {!expanded&&recipe.ingredients.length>4&&<li style={{fontSize:"0.8rem",color:"#c8502a",paddingTop:"0.3rem"}}>+{recipe.ingredients.length-4} more…</li>}
        </ul>
        {recipe.main_ingredient && <p style={{margin:"0 0 1rem 0",fontSize:"0.85rem",color:"#4a3020",lineHeight:1.6}}><strong>Main ingredient:</strong> {recipe.main_ingredient}</p>}
        <p style={{fontSize:"0.75rem",fontWeight:700,color:"#c8502a",letterSpacing:"1.5px",textTransform:"uppercase",marginBottom:"0.5rem"}}>Instructions</p>
        {steps.length > 0 ? (
          <div style={{display:"grid",gap:"0.35rem"}}>
            {steps.slice(0, expanded ? steps.length : 3).map((step, idx) => (
              <p key={idx} style={{margin:0,fontSize:"0.9rem",color:"#4a3020",lineHeight:1.7}}>
                <strong>{`Step ${idx + 1}:`}</strong> {step}
              </p>
            ))}
          </div>
        ) : (
          <p style={{fontSize:"0.9rem",color:"#4a3020",lineHeight:1.7,margin:0}}>{recipe.instructions}</p>
        )}
        {(recipe.dish_overview || recipe.cultural_context) && (
          <div style={{marginTop:"0.9rem",padding:"0.7rem",background:"#fdf6ee",border:"1px solid #f0e6d3",borderRadius:10}}>
            <p style={{margin:"0 0 0.3rem 0",fontSize:"0.72rem",fontWeight:700,color:"#c8502a",letterSpacing:"1.5px",textTransform:"uppercase"}}>About This Dish</p>
            {recipe.dish_overview && <p style={{margin:0,fontSize:"0.84rem",color:"#4a3020",lineHeight:1.6}}>{recipe.dish_overview}</p>}
            {recipe.cultural_context && <p style={{margin:"0.3rem 0 0 0",fontSize:"0.82rem",color:"#7a5a3a",lineHeight:1.6}}><strong>Context:</strong> {recipe.cultural_context}</p>}
          </div>
        )}
        {(recipe.suitable_for || recipe.avoid_for || recipe.health_note) && (
          <div style={{marginTop:"0.9rem",padding:"0.7rem",background:"#fff9f2",border:"1px solid #f0e6d3",borderRadius:10}}>
            <p style={{margin:"0 0 0.3rem 0",fontSize:"0.72rem",fontWeight:700,color:"#c8502a",letterSpacing:"1.5px",textTransform:"uppercase"}}>Who Can Eat This Meal</p>
            {Array.isArray(recipe.suitable_for) && recipe.suitable_for.length > 0 && <p style={{margin:0,fontSize:"0.84rem",color:"#2f5d3a",lineHeight:1.6}}><strong>Suitable for:</strong> {recipe.suitable_for.join(", ")}</p>}
            {Array.isArray(recipe.avoid_for) && recipe.avoid_for.length > 0 && <p style={{margin:"0.3rem 0 0 0",fontSize:"0.84rem",color:"#8a3b2a",lineHeight:1.6}}><strong>Use caution/avoid:</strong> {recipe.avoid_for.join(", ")}</p>}
            {recipe.health_note && <p style={{margin:"0.35rem 0 0 0",fontSize:"0.8rem",color:"#7a5a3a",lineHeight:1.6}}><strong>Health note:</strong> {recipe.health_note}</p>}
            <p style={{margin:"0.4rem 0 0 0",fontSize:"0.76rem",color:"#9a7a5a",lineHeight:1.5}}>This is general food guidance, not medical advice.</p>
          </div>
        )}
        <button onClick={()=>setExpanded(!expanded)} style={{marginTop:"1rem",background:"none",border:"1px solid #e8824a",color:"#c8502a",padding:"0.4rem 1rem",borderRadius:20,fontSize:"0.8rem",fontWeight:600,cursor:"pointer",fontFamily:"inherit"}}>
          {expanded?"Show Less ↑":"Show More ↓"}
        </button>
      </div>
    </div>
  );
}

function SmartRecipeApp({ onLogout }) {
  const { user } = useAuth();
  const [query, setQuery] = useState("");
  const [category, setCategory] = useState("All");
  const [recipes, setRecipes] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [favorites, setFavorites] = useState([]);
  const [showFav, setShowFav] = useState(false);

  const toggleFav = (name) => setFavorites(f=>f.includes(name)?f.filter(n=>n!==name):[...f,name]);

  const inferMainIngredient = (dishName) => {
    const name = dishName.toLowerCase();
    if (name.includes("jollof")) return "rice";
    if (name.includes("tuwo")) return "maize";
    if (name.includes("gbegiri")) return "beans";
    if (name.includes("egusi")) return "melon seeds";
    if (name.includes("yam")) return "yam";
    if (name.includes("chicken")) return "chicken";
    if (name.includes("fish")) return "fish";
    return "main ingredient";
  };

  const buildFallbackRecipes = (dish, selectedCategory) => {
    const safeDish = dish.trim() || "Chef Special";
    const resolvedCategory = selectedCategory === "All" ? "Dinner" : selectedCategory;
    return [
      {
        name: `${safeDish} (Quick Recipe)`,
        category: resolvedCategory,
        prepTime: "30 minutes",
        servings: "Serves 2-4",
        difficulty: "Easy",
        ingredients: [
          "tomatoes",
          "onion",
          "garlic",
          "main ingredient",
          "cooking oil",
          "salt",
          "black pepper",
          "water",
        ],
        instructions:
          `Heat oil in a pan over medium heat. Saute onion and garlic for 2-3 minutes. Add the main ingredient for ${safeDish}, season, and cook briefly. Add stock or water and simmer until tender. Adjust seasoning and serve hot.`,
        main_ingredient: inferMainIngredient(safeDish),
        steps: [
          "Prepare and measure all ingredients.",
          "Heat oil and saute onion and garlic.",
          `Add ${inferMainIngredient(safeDish)} and cook with seasoning.`,
          "Add liquid, simmer until well cooked.",
          "Adjust seasoning and serve.",
        ],
        dish_overview: `${safeDish} is a well-known dish with distinct flavor and preparation style.`,
        cultural_context: `This dish may have strong regional roots and different local versions.`,
        suitable_for: ["General adults", "People needing energy-dense meals"],
        avoid_for: ["People on strict low-sodium diets unless modified"],
        health_note: "Suitability depends on portion size, ingredients, and personal medical advice.",
      },
    ];
  };

  const handleSearch = async () => {
    if (!query.trim()) return;
    setLoading(true); setError("");
    const prompt = `You are a culinary expert. Generate a detailed recipe for: "${query}".${category!=="All"?` Category: "${category}".`:""}\nRespond ONLY with a valid JSON array (no markdown) of 1-3 recipe objects with fields: name, category, prepTime, servings, difficulty, main_ingredient (string), ingredients (array), instructions (string), steps (array of strings), dish_overview (string), cultural_context (string), suitable_for (array of strings), avoid_for (array of strings), health_note (string). Keep ingredients in simple-first order and as plain names only (example jollof rice: tomatoes, rice, onion). For main_ingredient use examples: jollof rice -> rice, tuwo -> maize, gbegiri -> beans.`;
    try {
      if (!ANTHROPIC_API_KEY) throw new Error("Missing API key");
      const res = await fetch("https://api.anthropic.com/v1/messages",{
        method:"POST",
        headers:{
          "Content-Type":"application/json",
          "x-api-key": ANTHROPIC_API_KEY,
          "anthropic-version": "2023-06-01",
        },
        body:JSON.stringify({model:"claude-sonnet-4-20250514",max_tokens:1000,messages:[{role:"user",content:prompt}]})
      });
      if (!res.ok) throw new Error("AI request failed");
      const data = await res.json();
      const text = data.content?.map(b=>b.text||"").join("")||"";
      const items = JSON.parse(text.replace(/```json|```/g,"").trim());
      if (!items.length) throw new Error("No results");
      setRecipes(items);
    } catch {
      setRecipes(buildFallbackRecipes(query, category));
      setError("");
    }
    setLoading(false);
  };

  const displayed = showFav ? recipes.filter(r=>favorites.includes(r.name)) : recipes;

  return (
    <div style={{minHeight:"100vh",background:"#fdf6ee",fontFamily:"'Georgia',serif"}}>
      <style>{`@keyframes spin{to{transform:rotate(360deg)}} *{box-sizing:border-box} ::placeholder{color:#c9a882}`}</style>
      <header style={{background:"linear-gradient(135deg,#1a0f0a,#2d1810)",padding:"1rem 2rem",display:"flex",alignItems:"center",justifyContent:"space-between",position:"sticky",top:0,zIndex:100,boxShadow:"0 4px 20px rgba(0,0,0,0.3)"}}>
        <div style={{display:"flex",alignItems:"center",gap:"0.75rem"}}>
          <span style={{fontSize:"1.5rem"}}>🍳</span>
          <span style={{color:"#fff",fontWeight:900,fontSize:"1.2rem"}}>Smart Recipe <span style={{color:"#e8824a"}}>Finder</span></span>
        </div>
        <div style={{display:"flex",gap:"0.75rem",alignItems:"center"}}>
          <span style={{color:"rgba(255,255,255,0.6)",fontSize:"0.85rem"}}>Hi, {user?.full_name?.split(" ")[0]} 👋</span>
          <button onClick={()=>setShowFav(!showFav)} style={{background:showFav?"#c8502a":"rgba(255,255,255,0.1)",border:"1px solid rgba(255,255,255,0.2)",color:"#fff",padding:"0.4rem 1rem",borderRadius:20,cursor:"pointer",fontSize:"0.85rem",fontWeight:600,fontFamily:"inherit"}}>
            ❤️ Favorites {favorites.length>0&&`(${favorites.length})`}
          </button>
          <button onClick={onLogout} style={{background:"none",border:"1px solid rgba(255,255,255,0.2)",color:"rgba(255,255,255,0.7)",padding:"0.4rem 0.8rem",borderRadius:8,cursor:"pointer",fontSize:"0.8rem",fontFamily:"inherit"}}>Sign Out</button>
        </div>
      </header>
      <main style={{maxWidth:800,margin:"0 auto",padding:"2rem 1rem"}}>
        <div style={{background:"#fff",borderRadius:20,padding:"2rem",boxShadow:"0 4px 24px rgba(0,0,0,0.07)",border:"1px solid #f0e6d3",marginBottom:"1.5rem"}}>
          <h2 style={{fontSize:"1.5rem",color:"#2d1810",fontWeight:800,marginBottom:"0.25rem"}}>Find a Recipe</h2>
          <p style={{color:"#9a6a4a",fontSize:"0.9rem",marginBottom:"1.25rem",fontStyle:"italic"}}>Search any dish and let AI craft the perfect recipe for you</p>
          <div style={{display:"flex",gap:"0.75rem",marginBottom:"1rem",flexWrap:"wrap"}}>
            <input value={query} onChange={e=>setQuery(e.target.value)} onKeyDown={e=>e.key==="Enter"&&handleSearch()} placeholder="e.g. Chicken Tikka Masala, Chocolate Cake…"
              style={{flex:1,minWidth:200,padding:"0.85rem 1.25rem",borderRadius:12,border:"2px solid #f0e6d3",fontSize:"1rem",outline:"none",fontFamily:"inherit",color:"#2d1810",background:"#fdf6ee"}}
              onFocus={e=>e.target.style.borderColor="#e8824a"} onBlur={e=>e.target.style.borderColor="#f0e6d3"}
            />
            <button onClick={handleSearch} disabled={loading} style={{background:"linear-gradient(135deg,#c8502a,#e8824a)",color:"#fff",border:"none",padding:"0.85rem 1.75rem",borderRadius:12,fontSize:"1rem",fontWeight:700,cursor:loading?"not-allowed":"pointer",opacity:loading?0.7:1,fontFamily:"inherit",whiteSpace:"nowrap"}}>
              {loading?"Cooking…":"🔍 Search"}
            </button>
          </div>
          <div style={{display:"flex",gap:"0.5rem",flexWrap:"wrap",marginBottom:"1rem"}}>
            {CATEGORIES.map(cat=>(
              <button key={cat} onClick={()=>setCategory(cat)} style={{padding:"0.35rem 0.9rem",borderRadius:20,border:"1px solid",borderColor:category===cat?"#c8502a":"#e8d5c0",background:category===cat?"#c8502a":"transparent",color:category===cat?"#fff":"#7a5a3a",fontSize:"0.8rem",fontWeight:600,cursor:"pointer",fontFamily:"inherit"}}>
                {cat}
              </button>
            ))}
          </div>
          {recipes.length===0&&!loading&&(
            <div>
              <p style={{fontSize:"0.75rem",color:"#b08060",letterSpacing:"1px",textTransform:"uppercase",marginBottom:"0.5rem"}}>Try these</p>
              <div style={{display:"flex",gap:"0.5rem",flexWrap:"wrap"}}>
                {SAMPLES.map(s=>(
                  <button key={s} onClick={()=>setQuery(s)} style={{background:"#fdf6ee",border:"1px solid #e8d5c0",color:"#7a5a3a",padding:"0.3rem 0.8rem",borderRadius:20,fontSize:"0.8rem",cursor:"pointer",fontFamily:"inherit"}}>{s}</button>
                ))}
              </div>
            </div>
          )}
        </div>
        {error&&<div style={{background:"#fff0ee",border:"1px solid #f0c0b0",borderRadius:12,padding:"1rem 1.5rem",color:"#c8502a",marginBottom:"1rem"}}>⚠️ {error}</div>}
        {loading&&<Spinner/>}
        {!loading&&displayed.length>0&&(
          <div style={{display:"flex",justifyContent:"space-between",alignItems:"center",marginBottom:"1rem"}}>
            <p style={{color:"#7a5a3a",fontSize:"0.9rem"}}>{showFav?"Your favorites":`${displayed.length} recipe${displayed.length>1?"s":""} for "${query}"`}</p>
            <button onClick={()=>{setRecipes([]);setQuery("");}} style={{background:"none",border:"none",color:"#c8502a",cursor:"pointer",fontSize:"0.85rem",fontFamily:"inherit"}}>✕ Clear</button>
          </div>
        )}
        {showFav&&displayed.length===0&&<div style={{textAlign:"center",padding:"3rem",color:"#b08060",fontStyle:"italic"}}><div style={{fontSize:"2.5rem",marginBottom:"0.5rem"}}>❤️</div><p>No favorites yet. Heart a recipe to save it!</p></div>}
        <div style={{display:"grid",gridTemplateColumns:"repeat(auto-fill,minmax(340px,1fr))",gap:"1.25rem"}}>
          {displayed.map((r,i)=><RecipeCard key={i} recipe={r} isFavorite={favorites.includes(r.name)} onToggle={toggleFav}/>)}
        </div>
        {!loading&&recipes.length===0&&!showFav&&(
          <div style={{textAlign:"center",padding:"4rem 2rem"}}>
            <div style={{fontSize:"3rem",marginBottom:"1rem",opacity:0.5}}>🍽️</div>
            <p style={{color:"#b08060",fontStyle:"italic",fontSize:"1.1rem"}}>Search for any recipe above to get started</p>
          </div>
        )}
      </main>
    </div>
  );
}

// ─── Landing Page ─────────────────────────────────────────────────────────────

function LandingPage({ onNavigate }) {
  return (
    <div style={{minHeight:"100vh",background:"linear-gradient(135deg,#1a0f0a 0%,#2d1810 40%,#1a0f0a 100%)",display:"flex",flexDirection:"column",alignItems:"center",justifyContent:"center",padding:"2rem",textAlign:"center",fontFamily:"'Georgia',serif",position:"relative",overflow:"hidden"}}>
      <style>{`@keyframes float{from{transform:translateY(0)}to{transform:translateY(-20px)}} @keyframes fadeUp{from{opacity:0;transform:translateY(30px)}to{opacity:1;transform:translateY(0)}}`}</style>
      {["🍝","🥘","🍕","🥗","🍜","🧆"].map((e,i)=>(
        <div key={i} style={{position:"absolute",fontSize:"2rem",opacity:0.1,animation:`float ${3+i*0.5}s ease-in-out infinite alternate`,top:`${15+i*14}%`,left:i%2===0?`${5+i*3}%`:`${80-i*3}%`}}>{e}</div>
      ))}
      <div style={{position:"relative",zIndex:1,animation:"fadeUp 0.6s ease forwards"}}>
        <div style={{fontSize:"4rem",marginBottom:"1rem"}}>🍳</div>
        <h1 style={{fontSize:"clamp(2.5rem,6vw,4.5rem)",fontWeight:900,color:"#fff",marginBottom:"0.5rem",letterSpacing:"-1px",lineHeight:1.1}}>
          Smart Recipe <span style={{color:"#e8824a"}}>Finder</span>
        </h1>
        <div style={{width:80,height:3,background:"linear-gradient(to right,#c8502a,#e8824a)",margin:"1.5rem auto",borderRadius:2}}/>
        <p style={{fontSize:"1.1rem",color:"rgba(255,255,255,0.65)",maxWidth:480,lineHeight:1.8,marginBottom:"2.5rem",fontStyle:"italic"}}>
          AI-powered recipes at your fingertips. Search, save favorites, and cook like a pro.
        </p>
        <div style={{display:"flex",gap:"1rem",justifyContent:"center",flexWrap:"wrap"}}>
          <button onClick={()=>onNavigate("signup")} style={{background:"linear-gradient(135deg,#c8502a,#e8824a)",color:"white",border:"none",padding:"1rem 2.5rem",borderRadius:"50px",fontSize:"1.1rem",fontWeight:700,cursor:"pointer",boxShadow:"0 8px 30px rgba(200,80,42,0.4)",fontFamily:"inherit",transition:"all 0.2s"}}
            onMouseEnter={e=>e.target.style.transform="translateY(-2px)"} onMouseLeave={e=>e.target.style.transform="translateY(0)"}
          >Get Started Free →</button>
          <button onClick={()=>onNavigate("login")} style={{background:"rgba(255,255,255,0.1)",color:"white",border:"1px solid rgba(255,255,255,0.3)",padding:"1rem 2.5rem",borderRadius:"50px",fontSize:"1.1rem",fontWeight:600,cursor:"pointer",fontFamily:"inherit",backdropFilter:"blur(10px)"}}>
            Sign In
          </button>
        </div>
      </div>
    </div>
  );
}

// ─── Router ───────────────────────────────────────────────────────────────────

function Router() {
  const { user, logout, loading } = useAuth();
  const [page, setPage] = useState(() => {
    const params = new URLSearchParams(window.location.search);
    if (params.get("token")) return "reset-password";
    return "landing";
  });

  useEffect(() => {
    if (!loading && user && (page === "landing" || page === "login" || page === "signup")) {
      setPage("app");
    }
  }, [user, loading]);

  const navigate = (p) => setPage(p);
  const handleLogout = () => { logout(); setPage("landing"); };

  if (loading) {
    return (
      <div style={{minHeight:"100vh",background:"#1a0f0a",display:"flex",alignItems:"center",justifyContent:"center"}}>
        <div style={{width:40,height:40,border:"4px solid rgba(200,80,42,0.3)",borderTop:"4px solid #e8824a",borderRadius:"50%",animation:"spin 0.8s linear infinite"}}/>
        <style>{`@keyframes spin{to{transform:rotate(360deg)}}`}</style>
      </div>
    );
  }

  if (page === "app" && user) return <SmartRecipeApp onLogout={handleLogout} />;
  if (page === "signup") return <SignupPage onNavigate={navigate} />;
  if (page === "login") return <LoginPage onNavigate={navigate} />;
  if (page === "forgot-password") return <ForgotPasswordPage onNavigate={navigate} />;
  if (page === "reset-password") return <ResetPasswordPage onNavigate={navigate} />;
  return <LandingPage onNavigate={navigate} />;
}

export default function App() {
  return (
    <AuthProvider>
      <Router />
    </AuthProvider>
  );
}
