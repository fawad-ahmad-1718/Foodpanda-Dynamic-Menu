import React from "react";

function MenuItem({ item }) {
  return (
    <div className={item.isSpicy ? "menu-card spicy" : "menu-card mild"}>

      {/* LEFT SIDE — icon + name */}
      <div className="card-left">
        <span className="icon">
          {item.isSpicy ? "🍛" : "🥗"}
        </span>
        <div>
          <p className="item-name">
            {item.name}
            {/* CONDITIONAL RENDER — only show 🔥 if isSpicy is true */}
            {item.isSpicy ? <span> 🔥</span> : null}
          </p>
          <span className={item.isSpicy ? "tag tag-spicy" : "tag tag-mild"}>
            {item.isSpicy ? "Spicy" : "Mild"}
          </span>
        </div>
      </div>

      {/* RIGHT SIDE — price */}
      <div className="card-right">
        <p className="price">Rs. {item.price}</p>
        <button className={item.isSpicy ? "add-btn btn-spicy" : "add-btn btn-mild"}>
          + Add
        </button>
      </div>

    </div>
  );
}

export default MenuItem;

