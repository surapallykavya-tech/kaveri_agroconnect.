import { useEffect, useState } from "react";
import { Link, Route, Routes, useNavigate } from "react-router-dom";
import {
  ArrowRight,
  BarChart3,
  Check,
  ChevronDown,
  CircleUserRound,
  FlaskConical,
  Leaf,
  Menu,
  Minus,
  Plus,
  Search,
  ShoppingBasket,
  ShoppingCart,
  Sprout,
  Star,
  Truck,
  X,
} from "lucide-react";
import { api, getProducts } from "./services/api";

const demoProducts = [
  {
    _id: "1",
    name: "Tomatoes",
    category: "Vegetables",
    price: 35,
    unit: "kg",
    quantity: 500,
    quality: "Grade A+",
    freshness: "Harvested this week",
    location: "Kolar, Karnataka",
    image:
      "https://images.unsplash.com/photo-1546094096-0df4bcaaa337?auto=format&fit=crop&w=900&q=80",
    farmer: { name: "Arjun Reddy", verified: true },
  },
  {
    _id: "2",
    name: "Alphonso Mangoes",
    category: "Fruits",
    price: 120,
    unit: "kg",
    quantity: 180,
    quality: "Grade A",
    freshness: "Harvested today",
    location: "Ratnagiri, Maharashtra",
    image:
      "https://images.unsplash.com/photo-1553279768-865429fa0078?auto=format&fit=crop&w=900&q=80",
    farmer: { name: "Meera Patil", verified: true },
  },
  {
    _id: "3",
    name: "Basmati Rice",
    category: "Grains",
    price: 92,
    unit: "kg",
    quantity: 800,
    quality: "Premium",
    freshness: "Dried and stored",
    location: "Karnal, Haryana",
    image:
      "https://images.unsplash.com/photo-1586201375761-83865001e31c?auto=format&fit=crop&w=900&q=80",
    farmer: { name: "Dev Singh", verified: true },
  },
  {
    _id: "4",
    name: "Organic Spinach",
    category: "Organic Produce",
    price: 45,
    unit: "bunch",
    quantity: 90,
    quality: "Organic",
    freshness: "Harvested today",
    location: "Pune, Maharashtra",
    image:
      "https://images.unsplash.com/photo-1576045057995-568f588f82fb?auto=format&fit=crop&w=900&q=80",
    farmer: { name: "Sahana Farms", verified: true },
  },
];
const categories = [
  "All",
  "Vegetables",
  "Fruits",
  "Grains",
  "Pulses",
  "Organic Produce",
];

function Header({ cartCount, favoriteCount, user, onLogin, onLogout }) {
  return (
    <header className="header">
      <Link to="/" className="brand">
        <span className="brand-mark">
          <Sprout size={21} />
        </span>
        <span>
          Agro<span>Connect</span>
        </span>
      </Link>
      <nav>
        <Link to="/marketplace">Marketplace</Link>
        <Link to="/favorites">
          Favorites {favoriteCount > 0 && `(${favoriteCount})`}
        </Link>
        <Link to="/insights">Market insights</Link>
        <Link to="/quality">Quality lab</Link>
      </nav>
      <div className="header-actions">
        <Link className="cart-link" to="/cart">
          <ShoppingCart size={19} />
          <b>{cartCount}</b>
        </Link>
        {user ? (
          <button className="avatar" onClick={onLogout} title="Sign out">
            <CircleUserRound size={20} />
            <span>{user.name.split(" ")[0]}</span>
          </button>
        ) : (
          <button className="button button-dark small" onClick={onLogin}>
            Sign in
          </button>
        )}
        <button className="menu-button">
          <Menu size={21} />
        </button>
      </div>
    </header>
  );
}
function ProductCard({ product, onAdd, isFavorite, onToggleFavorite }) {
  return (
    <article className="product-card">
      <div className="product-image">
        <img src={product.image} alt={product.name} />
        <span className="quality-tag">{product.quality}</span>
        <button
          className={`heart ${isFavorite ? "is-favorite" : ""}`}
          aria-label={
            isFavorite
              ? `Remove ${product.name} from favorites`
              : `Add ${product.name} to favorites`
          }
          aria-pressed={isFavorite}
          onClick={() => onToggleFavorite(product)}
        >
          {isFavorite ? "♥" : "♡"}
        </button>
      </div>
      <div className="product-body">
        <div className="eyebrow">{product.category}</div>
        <h3>{product.name}</h3>
        <div className="product-meta">
          <span className="price">
            ₹{product.price}
            <small>/{product.unit}</small>
          </span>
          <span className="stock">
            {product.quantity} {product.unit} available
          </span>
        </div>
        <div className="farmer-line">
          <span className="farmer-avatar">
            {product.farmer?.name?.charAt(0) || "F"}
          </span>
          <span>
            {product.farmer?.name || "Local farmer"}{" "}
            {product.farmer?.verified && (
              <Check size={13} className="verified" />
            )}
            <small>{product.location}</small>
          </span>
        </div>
        <button
          className="button button-green full"
          onClick={() => onAdd(product)}
        >
          <Plus size={17} /> Add to basket
        </button>
      </div>
    </article>
  );
}
function Home({ products, onAdd, favorites, onToggleFavorite }) {
  return (
    <>
      <section className="hero">
        <div className="hero-copy">
          <div className="kicker">
            <span></span> Fairer food, fresher beginnings
          </div>
          <h1>
            From farm to your door, <em>directly.</em>
          </h1>
          <p>
            Meet the people growing your food. Buy fresh produce at transparent
            prices while putting more value back into farming communities.
          </p>
          <div className="hero-actions">
            <Link className="button button-yellow" to="/marketplace">
              Shop fresh produce <ArrowRight size={17} />
            </Link>
            <Link className="text-link light" to="/register">
              Start selling <ArrowRight size={16} />
            </Link>
          </div>
          <div className="trust-row">
            <span>
              <Check size={15} /> Verified farmers
            </span>
            <span>
              <Check size={15} /> Transparent pricing
            </span>
          </div>
        </div>
        <div className="hero-photo">
          <img
            src="https://images.unsplash.com/photo-1500595046743-cd271d694d30?auto=format&fit=crop&w=1400&q=85"
            alt="Farmer walking through a green field"
          />
          <div className="hero-note">
            <span className="pulse"></span>
            <div>
              <strong>Harvested this week</strong>
              <small>156 fresh listings near you</small>
            </div>
          </div>
        </div>
      </section>
      <section className="stats">
        <div>
          <strong>2,480+</strong>
          <span>Farmers connected</span>
        </div>
        <div>
          <strong>18k+</strong>
          <span>Orders delivered</span>
        </div>
        <div>
          <strong>₹42L</strong>
          <span>Value returned to farms</span>
        </div>
        <div>
          <strong>4.9/5</strong>
          <span>Community rating</span>
        </div>
      </section>
      <section className="section intro">
        <div>
          <div className="kicker">Why AgroConnect</div>
          <h2>A better deal for the people who grow and eat.</h2>
        </div>
        <p>
          We make the supply chain visible again. Farmers set their own prices
          and customers know exactly where their food comes from.
        </p>
      </section>
      <section className="feature-grid">
        <div className="feature-card feature-green">
          <span className="feature-icon">
            <Sprout />
          </span>
          <h3>More value for farmers</h3>
          <p>
            Sell directly, understand demand, and build lasting relationships
            with the people who buy your harvest.
          </p>
          <Link to="/register" className="text-link">
            List your crops <ArrowRight size={15} />
          </Link>
        </div>
        <div className="feature-card feature-cream">
          <span className="feature-icon">
            <BarChart3 />
          </span>
          <h3>Market prices in context</h3>
          <p>
            See current trends and demand signals before you decide when and
            where to sell.
          </p>
          <Link to="/insights" className="text-link">
            Explore insights <ArrowRight size={15} />
          </Link>
        </div>
        <div className="feature-card feature-photo">
          <img
            src="https://images.unsplash.com/photo-1535268647677-300dbf3d78d1?auto=format&fit=crop&w=900&q=80"
            alt="Fresh produce at a market"
          />
          <div>
            <h3>Food with a story</h3>
            <p>Fresh, traceable, and grown by people you can get to know.</p>
          </div>
        </div>
      </section>
      <section className="section marketplace-preview">
        <div className="section-heading">
          <div>
            <div className="kicker">Straight from the source</div>
            <h2>Fresh picks this week</h2>
          </div>
          <Link className="text-link" to="/marketplace">
            View all produce <ArrowRight size={16} />
          </Link>
        </div>
        <div className="product-grid">
          {products.slice(0, 4).map((p) => (
            <ProductCard key={p._id} product={p} onAdd={onAdd} isFavorite={favorites.some((favorite) => favorite._id === p._id)} onToggleFavorite={onToggleFavorite} />
          ))}
        </div>
      </section>
      <ProfitBanner />
      <section className="quality-banner">
        <div className="quality-icon">
          <FlaskConical size={30} />
        </div>
        <div>
          <div className="kicker">Prototype lab</div>
          <h2>Know what your livestock eats.</h2>
          <p>
            Try our clearly labeled demo analysis for feed and silage samples.
            Built for a future of affordable, rapid quality testing.
          </p>
        </div>
        <Link className="button button-dark" to="/quality">
          Test a sample <ArrowRight size={17} />
        </Link>
      </section>
      <footer>
        <div className="brand">
          <span className="brand-mark">
            <Sprout size={19} />
          </span>
          <span>
            Agro<span>Connect</span>
          </span>
        </div>
        <p>Empowering farmers. Connecting communities.</p>
        <span>© 2026 AgroConnect</span>
      </footer>
    </>
  );
}
function ProfitBanner() {
  const [quantity, setQuantity] = useState(500);
  const [direct, setDirect] = useState(35);
  const market = 25;
  const gain = Math.max(0, (direct - market) * quantity);
  return (
    <section className="profit-section">
      <div className="profit-copy">
        <div className="kicker">Farmer profit advantage</div>
        <h2>Keep more of the value you create.</h2>
        <p>
          Compare a direct selling price with a traditional intermediary price.
          This is an estimate, not a guarantee of earnings.
        </p>
        <Link className="text-link" to="/calculator">
          Open full calculator <ArrowRight size={16} />
        </Link>
      </div>
      <div className="calculator-card">
        <div className="calc-top">
          <span>Tomatoes · estimated</span>
          <BarChart3 size={20} />
        </div>
        <div className="calc-row">
          <label>
            Quantity <b>{quantity} kg</b>
          </label>
          <input
            aria-label="Quantity"
            type="range"
            min="100"
            max="1000"
            step="50"
            value={quantity}
            onChange={(e) => setQuantity(e.target.value)}
          />
        </div>
        <div className="calc-prices">
          <div>
            <small>Market price</small>
            <strong>
              ₹{market}
              <i>/kg</i>
            </strong>
          </div>
          <div className="direct-price">
            <small>Direct price</small>
            <strong>
              ₹{direct}
              <i>/kg</i>
            </strong>
          </div>
          <div className="gain">
            <small>Potential extra</small>
            <strong>₹{gain.toLocaleString("en-IN")}</strong>
          </div>
        </div>
      </div>
    </section>
  );
}
function Marketplace({ products, onAdd, favorites, onToggleFavorite }) {
  const [query, setQuery] = useState("");
  const [category, setCategory] = useState("All");
  const shown = products.filter(
    (p) =>
      p.name.toLowerCase().includes(query.toLowerCase()) &&
      (category === "All" || p.category === category),
  );
  return (
    <main className="page">
      <div className="page-heading">
        <div>
          <div className="kicker">The direct marketplace</div>
          <h1>Good food, fair prices.</h1>
          <p>Browse fresh produce from independent farmers across India.</p>
        </div>
        <Link className="button button-green" to="/register">
          Sell your harvest <ArrowRight size={16} />
        </Link>
      </div>
      <div className="search-bar">
        <Search size={20} />
        <input
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          placeholder="Search tomatoes, rice, mangoes..."
        />
        <span>⌘ K</span>
      </div>
      <div className="filter-row">
        {categories.map((c) => (
          <button
            className={category === c ? "active" : ""}
            key={c}
            onClick={() => setCategory(c)}
          >
            {c}
          </button>
        ))}
        <button className="sort">
          <ChevronDown size={16} /> Newest
        </button>
      </div>
      <div className="result-line">
        <span>
          <b>{shown.length}</b> fresh listings
        </span>
        <span className="demo-label">Demo marketplace data</span>
      </div>
      <div className="product-grid large">
        {shown.map((p) => (
          <ProductCard key={p._id} product={p} onAdd={onAdd} isFavorite={favorites.some((favorite) => favorite._id === p._id)} onToggleFavorite={onToggleFavorite} />
        ))}
      </div>
      {!shown.length && (
        <div className="empty">
          <ShoppingBasket size={40} />
          <h3>No crops found</h3>
          <p>Try a different search or category.</p>
        </div>
      )}
    </main>
  );
}
function Insights() {
  const [prices, setPrices] = useState([]);
  useEffect(() => {
    api
      .get("/market-prices")
      .then((r) => setPrices(r.data))
      .catch(() =>
        setPrices([
          {
            crop: "Tomatoes",
            current: 28,
            previous: 24,
            demand: "High",
            window: "Next 3-5 days",
          },
          {
            crop: "Rice",
            current: 51,
            previous: 53,
            demand: "Stable",
            window: "Next 2 weeks",
          },
          {
            crop: "Mangoes",
            current: 96,
            previous: 82,
            demand: "High",
            window: "This week",
          },
        ]),
      );
  }, []);
  return (
    <main className="page insights">
      <div className="page-heading">
        <div>
          <div className="kicker">For smarter selling</div>
          <h1>Market intelligence</h1>
          <p>
            Simple signals to help you decide when to take your produce to
            market.
          </p>
        </div>
        <span className="demo-label">Demo data · not financial advice</span>
      </div>
      <div className="insight-hero">
        <div>
          <span className="trend-chip">↗ Demand is high</span>
          <h2>Tomatoes are moving.</h2>
          <p>
            Recent prices are trending upward while demand remains strong in
            major markets.
          </p>
          <strong>Consider selling within the next few days.</strong>
        </div>
        <div className="chart">
          <div className="chart-line"></div>
          <span>₹28/kg today</span>
        </div>
      </div>
      <div className="price-table">
        <div className="table-head">
          <span>Crop</span>
          <span>Current average</span>
          <span>Previous</span>
          <span>Demand</span>
          <span>Suggested window</span>
        </div>
        {prices.map((p) => (
          <div className="table-row" key={p.crop}>
            <strong>{p.crop}</strong>
            <b>₹{p.current}/kg</b>
            <span className={p.current >= p.previous ? "up" : "down"}>
              {p.current >= p.previous ? "↗" : "↘"} ₹{p.previous}
            </span>
            <span className="demand">{p.demand}</span>
            <span>{p.window}</span>
          </div>
        ))}
      </div>
    </main>
  );
}
function Quality() {
  const [form, setForm] = useState({
    feedType: "Green silage",
    storage: "Covered shed",
    moisture: "normal",
  });
  const [result, setResult] = useState(null);
  const submit = async (e) => {
    e.preventDefault();
    try {
      const { data } = await api.post("/quality/analyze", form);
      setResult(data);
    } catch {
      setResult({
        result: "Good initial indicators",
        flags: [],
        indicators: [
          "Texture appears consistent",
          "Color within prototype reference range",
        ],
        advisory:
          "Store in a cool, dry, ventilated area and confirm with a qualified agronomist before use.",
      });
    }
  };
  return (
    <main className="page quality-page">
      <div className="page-heading">
        <div>
          <div className="kicker">Smart agriculture prototype</div>
          <h1>Feed & silage quality lab</h1>
          <p>
            A rapid, low-cost workflow for a future AI-enabled quality testing
            system.
          </p>
        </div>
        <span className="prototype-pill">
          <FlaskConical size={16} /> Demo AI analysis
        </span>
      </div>
      <div className="quality-layout">
        <form className="panel quality-form" onSubmit={submit}>
          <div className="upload-box">
            <div className="upload-icon">
              <Plus size={23} />
            </div>
            <strong>Upload a sample image</strong>
            <span>JPG or PNG · camera supported on mobile</span>
            <input type="file" accept="image/*" capture="environment" />
          </div>
          <label>
            Feed or silage type
            <select
              value={form.feedType}
              onChange={(e) => setForm({ ...form, feedType: e.target.value })}
            >
              <option>Green silage</option>
              <option>Dry fodder</option>
              <option>Compound feed</option>
              <option>Hay</option>
            </select>
          </label>
          <label>
            Storage condition
            <select
              value={form.storage}
              onChange={(e) => setForm({ ...form, storage: e.target.value })}
            >
              <option>Covered shed</option>
              <option>Open storage</option>
              <option>Cold storage</option>
            </select>
          </label>
          <label>
            Moisture information
            <select
              value={form.moisture}
              onChange={(e) => setForm({ ...form, moisture: e.target.value })}
            >
              <option value="normal">Appears normal</option>
              <option value="high">Appears high</option>
              <option value="unknown">Unknown</option>
            </select>
          </label>
          <button className="button button-green full" type="submit">
            <FlaskConical size={17} /> Run prototype analysis
          </button>
        </form>
        {result ? (
          <div className="panel result-panel">
            <div className="result-heading">
              <span className="result-check">
                <Check />
              </span>
              <div>
                <div className="kicker">Prototype result</div>
                <h2>{result.result}</h2>
              </div>
            </div>
            <div className="result-block">
              <strong>Indicators</strong>
              {result.indicators.map((i) => (
                <span key={i}>
                  <Check size={15} />
                  {i}
                </span>
              ))}
            </div>
            <div className="result-block">
              <strong>Advisory</strong>
              <p>{result.advisory}</p>
            </div>
            <small className="notice">
              This is deterministic demo logic, not a laboratory result or
              medical advice. Confirm feed quality with a qualified
              professional.
            </small>
          </div>
        ) : (
          <div className="panel result-empty">
            <FlaskConical size={42} />
            <h2>Your result will appear here</h2>
            <p>
              Complete the sample details to receive a prototype assessment with
              indicators and an advisory.
            </p>
          </div>
        )}
      </div>
    </main>
  );
}
function Cart({ cart, onChange, user, onLogin }) {
  const total = cart.reduce((s, i) => s + i.price * i.count, 0);
  const checkout = async () => {
    if (!user) return onLogin();
    try {
      await api.post("/orders", {
        items: cart.map((i) => ({ product: i._id, quantity: i.count })),
        deliveryMethod: "delivery",
      });
      alert("Order placed. Your farmer has been notified.");
      onChange([]);
    } catch (e) {
      alert(e.response?.data?.message || "Could not place order");
    }
  };
  return (
    <main className="page cart-page">
      <div className="page-heading">
        <div>
          <div className="kicker">Your basket</div>
          <h1>Ready when you are.</h1>
        </div>
      </div>
      {cart.length ? (
        <div className="cart-layout">
          <div className="cart-items">
            {cart.map((item) => (
              <div className="cart-item" key={item._id}>
                <img src={item.image} alt="" />
                <div>
                  <h3>{item.name}</h3>
                  <span>
                    ₹{item.price}/{item.unit}
                  </span>
                </div>
                <div className="stepper">
                  <button
                    onClick={() =>
                      onChange(
                        cart.map((i) =>
                          i._id === item._id
                            ? { ...i, count: Math.max(1, i.count - 1) }
                            : i,
                        ),
                      )
                    }
                  >
                    <Minus size={15} />
                  </button>
                  <b>{item.count}</b>
                  <button
                    onClick={() =>
                      onChange(
                        cart.map((i) =>
                          i._id === item._id ? { ...i, count: i.count + 1 } : i,
                        ),
                      )
                    }
                  >
                    <Plus size={15} />
                  </button>
                </div>
                <strong>
                  ₹{(item.price * item.count).toLocaleString("en-IN")}
                </strong>
                <button
                  className="remove"
                  onClick={() =>
                    onChange(cart.filter((i) => i._id !== item._id))
                  }
                >
                  <X size={17} />
                </button>
              </div>
            ))}
          </div>
          <aside className="order-summary">
            <h3>Order summary</h3>
            <div>
              <span>Produce subtotal</span>
              <b>₹{total.toLocaleString("en-IN")}</b>
            </div>
            <div>
              <span>Estimated delivery</span>
              <b>₹40</b>
            </div>
            <hr />
            <div className="summary-total">
              <span>Total</span>
              <strong>₹{(total + 40).toLocaleString("en-IN")}</strong>
            </div>
            <button className="button button-yellow full" onClick={checkout}>
              Continue to checkout <ArrowRight size={16} />
            </button>
            <small>Mock payment architecture · no card details stored</small>
          </aside>
        </div>
      ) : (
        <div className="empty">
          <ShoppingBasket size={40} />
          <h3>Your basket is empty</h3>
          <p>Meet the farmers behind your next meal.</p>
          <Link className="button button-green" to="/marketplace">
            Browse produce
          </Link>
        </div>
      )}
    </main>
  );
}
function Favorites({ favorites, onAdd, onToggleFavorite }) {
  return (
    <main className="page">
      <div className="page-heading">
        <div>
          <div className="kicker">Saved for later</div>
          <h1>Your favorites.</h1>
          <p>Keep the farmers and produce you want to come back to close at hand.</p>
        </div>
      </div>
      {favorites.length ? (
        <div className="product-grid large">
          {favorites.map((product) => (
            <ProductCard key={product._id} product={product} onAdd={onAdd} isFavorite onToggleFavorite={onToggleFavorite} />
          ))}
        </div>
      ) : (
        <div className="empty">
          <span className="favorite-empty">♡</span>
          <h3>No favorites yet</h3>
          <p>Tap the heart on any listing to save it here.</p>
          <Link className="button button-green" to="/marketplace">Browse produce</Link>
        </div>
      )}
    </main>
  );
}
function Auth({ onAuth }) {
  const [mode, setMode] = useState("login");
  const [form, setForm] = useState({
    email: "customer@agroconnect.demo",
    password: "Demo@123",
    name: "",
    role: "customer",
  });
  const [error, setError] = useState("");
  const submit = async (e) => {
    e.preventDefault();
    try {
      const { data } = await api.post(`/auth/${mode}`, form);
      localStorage.setItem("agro_token", data.token);
      onAuth(data.user);
    } catch (e) {
      setError(e.response?.data?.message || "Please try again");
    }
  };
  return (
    <main className="auth-page">
      <div className="auth-card">
        <Link to="/" className="brand">
          <span className="brand-mark">
            <Sprout size={21} />
          </span>
          <span>
            Agro<span>Connect</span>
          </span>
        </Link>
        <div className="kicker">
          {mode === "login" ? "Welcome back" : "Join the network"}
        </div>
        <h1>
          {mode === "login"
            ? "Sign in to continue."
            : "Put your harvest in good hands."}
        </h1>
        <p>
          {mode === "login"
            ? "Access your orders, listings, and market tools."
            : "Create a free account as a farmer or customer."}
        </p>
        <form onSubmit={submit}>
          {mode === "register" && (
            <input
              required
              placeholder="Your name"
              value={form.name}
              onChange={(e) => setForm({ ...form, name: e.target.value })}
            />
          )}
          <input
            required
            type="email"
            placeholder="Email address"
            value={form.email}
            onChange={(e) => setForm({ ...form, email: e.target.value })}
          />
          <input
            required
            type="password"
            placeholder="Password"
            value={form.password}
            onChange={(e) => setForm({ ...form, password: e.target.value })}
          />
          {mode === "register" && (
            <select
              value={form.role}
              onChange={(e) => setForm({ ...form, role: e.target.value })}
            >
              <option value="customer">I want to buy produce</option>
              <option value="farmer">I want to sell produce</option>
            </select>
          )}
          {error && <div className="form-error">{error}</div>}
          <button className="button button-green full" type="submit">
            {mode === "login" ? "Sign in" : "Create account"}{" "}
            <ArrowRight size={16} />
          </button>
        </form>
        <button
          className="switch-auth"
          onClick={() => {
            setMode(mode === "login" ? "register" : "login");
            setError("");
          }}
        >
          {mode === "login"
            ? "New here? Create an account"
            : "Already have an account? Sign in"}
        </button>
        <small>Demo: customer@agroconnect.demo / Demo@123</small>
      </div>
    </main>
  );
}
export default function App() {
  const [products, setProducts] = useState(demoProducts);
  const [cart, setCart] = useState([]);
  const [favorites, setFavorites] = useState(() => {
    try {
      return JSON.parse(localStorage.getItem("agro_favorites") || "[]");
    } catch {
      return [];
    }
  });
  const [user, setUser] = useState(null);
  const navigate = useNavigate();
  useEffect(() => {
    getProducts()
      .then(setProducts)
      .catch(() => {});
  }, []);
  const add = (product) =>
    setCart((current) => {
      const found = current.find((i) => i._id === product._id);
      return found
        ? current.map((i) =>
            i._id === product._id ? { ...i, count: i.count + 1 } : i,
          )
        : [...current, { ...product, count: 1 }];
    });
  const toggleFavorite = (product) => {
    setFavorites((current) => {
      const next = current.some((favorite) => favorite._id === product._id)
        ? current.filter((favorite) => favorite._id !== product._id)
        : [...current, product];
      localStorage.setItem("agro_favorites", JSON.stringify(next));
      return next;
    });
  };
  const login = () => navigate("/login");
  const logout = () => {
    localStorage.removeItem("agro_token");
    setUser(null);
  };
  return (
    <>
      <Header
        cartCount={cart.reduce((s, i) => s + i.count, 0)}
        favoriteCount={favorites.length}
        user={user}
        onLogin={login}
        onLogout={logout}
      />
      <Routes>
        <Route path="/" element={<Home products={products} onAdd={add} favorites={favorites} onToggleFavorite={toggleFavorite} />} />
        <Route
          path="/marketplace"
          element={<Marketplace products={products} onAdd={add} favorites={favorites} onToggleFavorite={toggleFavorite} />}
        />
        <Route path="/favorites" element={<Favorites favorites={favorites} onAdd={add} onToggleFavorite={toggleFavorite} />} />
        <Route path="/insights" element={<Insights />} />
        <Route path="/quality" element={<Quality />} />
        <Route
          path="/cart"
          element={
            <Cart cart={cart} onChange={setCart} user={user} onLogin={login} />
          }
        />
        <Route path="/calculator" element={<ProfitBanner />} />
        <Route
          path="/login"
          element={
            <Auth
              onAuth={(u) => {
                setUser(u);
                navigate("/");
              }}
            />
          }
        />
        <Route
          path="/register"
          element={
            <Auth
              onAuth={(u) => {
                setUser(u);
                navigate("/");
              }}
            />
          }
        />
      </Routes>
    </>
  );
}
