import React, { useState } from "react";
import { items } from "./data.js";
import { matches, calculate } from "./logic.js";

function Card({ item }) {
  return <article className="card">
    <h2>{item.title}</h2>
    <p>{item.vende} vende të lira</p>
    <p>Vende të lira pas rezervimit për dy persona: {calculate(item)}</p>
  </article>;
}

export default function App() {
  const [query, setQuery] = useState("");
  const shown = items.filter((item) => matches(item, query));
  return <main>
    <h1>Punëtoritë me vende të lira</h1>
    <p className="muted">Gjej punëtori me të paktën dy vende të lira. Shiko sa vende do të mbeteshin pas rezervimit për dy persona.</p>
    <label>Kërko <input value={query} onChange={(event) => setQuery(event.target.value)} /></label>
    <p>Rezultate: {shown.length}</p>
    {shown.length === 0 && <p>Nuk ka rezultate</p>}
    <div className="grid">
      {shown.map((item) => <Card key={item.id} item={item} />)}
    </div>
  </main>;
}
