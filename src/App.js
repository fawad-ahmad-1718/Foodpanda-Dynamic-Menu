import React, { useState } from "react";
import MenuItem from "./MenuItem";
import "./App.css";

// ─────────────────────────────────────────
// DATA — Array of Objects (menu items)
// ─────────────────────────────────────────
const menuData = [
  { id: 1, name: "Chicken Biryani",        price: 500,  isSpicy: true  },
  { id: 2, name: "Mutton Biryani",         price: 750,  isSpicy: true  },
  { id: 3, name: "Vegetable Biryani",      price: 350,  isSpicy: false },
  { id: 4, name: "Egg Biryani",            price: 400,  isSpicy: false },
  { id: 5, name: "Beef Biryani",           price: 800,  isSpicy: true  },
  { id: 6, name: "White Chicken Biryani",  price: 550,  isSpicy: false },
  { id: 7, name: "Keema Biryani",          price: 650,  isSpicy: true  },
  { id: 8, name: "Prawn Biryani",          price: 900,  isSpicy: false },
];

function App() {
  // STATE — controls the filter
  const [showNonSpicyOnly, setShowNonSpicyOnly] = useState(false);

  // FILTER — decide which items to show
  const displayedItems = showNonSpicyOnly
    ? menuData.filter((item) => item.isSpicy === false)
    : menuData;

  return (
    <div className="app-container">

      {/* ── HEADER ── */}
      <div className="header">
        <h1>🍚 Ustaad Ji Biryani</h1>
        <p>Lahore's #1 Biryani — Now on Foodpanda</p>
      </div>

      {/* ── CONTROLS ── */}
      <div className="controls">
        <h2>{showNonSpicyOnly ? "🥗 Mild Items Only" : "🍽️ Full Menu"}</h2>

        {/* FILTER BUTTON — toggles state */}
        <button
          className={showNonSpicyOnly ? "btn btn-active" : "btn"}
          onClick={() => setShowNonSpicyOnly(!showNonSpicyOnly)}
        >
          {showNonSpicyOnly ? "🔥 Show All Items" : "🥗 Show Non-Spicy Only"}
        </button>
      </div>

      <p className="count-label">
        Showing <strong>{displayedItems.length}</strong> of{" "}
        <strong>{menuData.length}</strong> items
      </p>

      {/* ── MENU LIST — .map() loop ── */}
      <div className="menu-list">
        {displayedItems.map((item) => (
          // KEY PROP — must be unique, use item.id
          <MenuItem key={item.id} item={item} />
        ))}
      </div>

      {/* CONDITIONAL RENDER — empty state */}
      {displayedItems.length === 0 && (
        <div className="empty-state">
          <p>😅 No items found!</p>
        </div>
      )}

    </div>
  );
}

export default App;

