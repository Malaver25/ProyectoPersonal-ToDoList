import { useState, useEffect } from "react";
import Link from "next/link";

export default function Home() {
  const [listas, setListas] = useState({});
  const [nombreLista, setNombreLista] = useState("");

  useEffect(() => {
    fetch("/api/listas")
      .then(res => res.json())
      .then(data => setListas(data));
  }, []); 

  const crearLista = async () => {
    if (!nombreLista.trim()) return;

    const res = await fetch("/api/listas", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ nombreLista })
    });

    if(res.ok){
      const data = await res.json();
      setListas(data.data);
      setNombreLista("");
    } else {
      const error = await res.json();
      alert(error.error);
    }
  };

  return (
    <div style={{ padding: "20px" }}>
      <h1>Mis listas</h1>

      <input
        type = "text"
        value = {nombreLista}
        onChange = {(e) => setNombreLista(e.target.value)}
        placeholder = "Nombre de la lista"
      />
      <button onClick = {crearLista}>Crear Lista</button>

      <ul>
        {Object.keys(listas).map((lista) => (
          <li key = {lista}>
            <Link href = {`/listas/${encodeURIComponent(lista)}`}>
              {lista}
            </Link>
          </li>
        ))}
      </ul>
    </div>
  )
}
