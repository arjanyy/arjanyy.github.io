import React, { useState } from "react";
import { items } from "./data.js";
import { isValid, finalPrice } from "./logic.js";

function Card({ item, quantity }) {
  return <article className="card">
    <h2>{item.title}</h2>
    {item.amount * quantity >= 50 && <strong>−10% zbritje</strong>}
    <p>Çmimi për njësi: {item.amount.toFixed(2)} €</p>
    <p>
      Çmimi final për {quantity} copë:{" "}
      {finalPrice(item, quantity).toFixed(2)} €
    </p>
  </article>;
}

export default function App() {
  const [rawQuantity, setRawQuantity] = useState("1");
  const valid = isValid(rawQuantity);
  const quantity = Number(rawQuantity);

  return <main>
    <h1>Kalkulatori i zbritjeve</h1>
    <p className="muted">Shkruaj një sasi nga 1 deri në 10. Për çdo produkt me nëntotal prej të paktën 50 € përfiton 10% zbritje.</p>
    <label>
      Sasia{" "}
      <input
        type="number"
        min="1" max="10" step="1"
        value={rawQuantity}
        onChange={(event) => setRawQuantity(event.target.value)}
        aria-invalid={!valid}
      />
    </label>
    {!valid ? (
      <p className="error">Sasi e pavlefshme</p>
    ) : (
      <div className="grid">
        {items.map((item) => (
          <Card item={item} quantity={quantity} key={item.id} />
        ))}
      </div>
    )}
  </main>;
}
