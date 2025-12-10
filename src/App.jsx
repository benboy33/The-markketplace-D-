import { useState, useEffect } from "react";
import { Routes, Route, Link, useParams, useNavigate } from "react-router-dom";
import useAuth from "./hooks/useAuth";
import { db, serverTs } from "./firebase";
import {
  collection,
  addDoc,
  getDocs,
  doc,
  getDoc,
  query,
  orderBy
} from "firebase/firestore";

import "./App.css";

export default function App() {
  return (
    <Routes>
      <Route path="/" element={<HomePage />} />
      <Route path="/item/:id" element={<ItemDetailPage />} />
      <Route path="/checkout/:id" element={<CheckoutPage />} />
    </Routes>
  );
}

/* ------------------ HOME PAGE ------------------ */

function HomePage() {
  const { user, signInWithGoogle, logout } = useAuth();

  const [listings, setListings] = useState([]);
  const [title, setTitle] = useState("");
  const [price, setPrice] = useState("");
  const [desc, setDesc] = useState("");
  const [size, setSize] = useState("");
  const [condition, setCondition] = useState("");
  const [imageUrl, setImageUrl] = useState("");

  useEffect(() => {
    const load = async () => {
      const snap = await getDocs(
        query(collection(db, "listings"), orderBy("created", "desc"))
      );
      setListings(snap.docs.map((d) => ({ id: d.id, ...d.data() })));
    };
    load();
  }, []);

  const addListing = async () => {
    if (!title.trim() || !price.trim()) return;

    await addDoc(collection(db, "listings"), {
      title,
      price,
      desc,
      size,
      condition,
      imageUrl,
      created: serverTs(),
      owner: user.email
    });

    setTitle("");
    setPrice("");
    setDesc("");
    setSize("");
    setCondition("");
    setImageUrl("");
  };

  if (!user) {
    return (
      <div className="login-page">
        <h1>Marketplace</h1>
        <button onClick={signInWithGoogle}>Sign in with Google</button>
      </div>
    );
  }

  return (
    <div className="container">
      <header>
        <h1>Marketplace</h1>
        <button onClick={logout}>Logout</button>
      </header>

      <section className="add-form">
        <h2>Add Listing</h2>

        <input
          placeholder="Item name"
          value={title}
          onChange={(e) => setTitle(e.target.value)}
        />
        <input
          placeholder="Price (£)"
          type="number"
          value={price}
          onChange={(e) => setPrice(e.target.value)}
        />
        <input
          placeholder="Image URL"
          value={imageUrl}
          onChange={(e) => setImageUrl(e.target.value)}
        />
        <input
          placeholder="Size"
          value={size}
          onChange={(e) => setSize(e.target.value)}
        />
        <input
          placeholder="Condition (New / Used)"
          value={condition}
          onChange={(e) => setCondition(e.target.value)}
        />
        <textarea
          placeholder="Description"
          value={desc}
          onChange={(e) => setDesc(e.target.value)}
        />

        <button onClick={addListing}>Add</button>
      </section>

      <section className="grid">
        {listings.map((item) => (
          <Link to={`/item/${item.id}`} key={item.id} className="card">
            {item.imageUrl && <img src={item.imageUrl} alt={item.title} />}
            <h3>{item.title}</h3>
            <p>£{item.price}</p>
          </Link>
        ))}
      </section>
    </div>
  );
}

/* ------------------ ITEM DETAIL PAGE ------------------ */

function ItemDetailPage() {
  const { id } = useParams();
  const [item, setItem] = useState(null);

  useEffect(() => {
    const load = async () => {
      const ref = doc(db, "listings", id);
      const snap = await getDoc(ref);
      setItem(snap.data());
    };
    load();
  }, [id]);

  if (!item) return <p>Loading...</p>;

  return (
    <div className="detail">
      {item.imageUrl && (
        <img src={item.imageUrl} className="detail-img" alt={item.title} />
      )}

      <div className="detail-info">
        <h1>{item.title}</h1>
        <h2>£{item.price}</h2>
        <p>
          <b>Size:</b> {item.size}
        </p>
        <p>
          <b>Condition:</b> {item.condition}
        </p>
        <p>{item.desc}</p>
        <Link to={`/checkout/${id}`} className="buy-btn">
          Buy Now
        </Link>
      </div>
    </div>
  );
}

/* ------------------ CHECKOUT PAGE ------------------ */

function CheckoutPage() {
  const { id } = useParams();
  const navigate = useNavigate();
  const [item, setItem] = useState(null);

  useEffect(() => {
    const load = async () => {
      const ref = doc(db, "listings", id);
      const snap = await getDoc(ref);
      setItem(snap.data());
    };
    load();
  }, [id]);

  if (!item) return <p>Loading...</p>;

  return (
    <div className="checkout">
      <h1>Checkout</h1>

      {item.imageUrl && (
        <img src={item.imageUrl} className="checkout-img" alt={item.title} />
      )}

      <h2>{item.title}</h2>
      <p>£{item.price}</p>

      <button onClick={() => alert("Payment system coming soon!")}>
        Confirm Purchase
      </button>

      <button onClick={() => navigate(-1)} className="back-btn">
        Go Back
      </button>
    </div>
  );
}

