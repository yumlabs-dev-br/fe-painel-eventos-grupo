import React, { useState } from "react";
import Lista from "./telas/Lista.jsx";
import Favoritos from "./telas/Favoritos.jsx";
import Busca from "./telas/Busca.jsx";

const ABAS = { lista: Lista, favoritos: Favoritos, busca: Busca };

export default function App() {
  const [aba, setAba] = useState("lista");
  const Tela = ABAS[aba];
  return (
    <main style={{ maxWidth: 720, margin: "2rem auto", fontFamily: "system-ui" }}>
      <h1>Painel de Eventos</h1>
      <nav style={{ display: "flex", gap: 8, marginBottom: 16 }}>
        <button onClick={() => setAba("lista")}>Todos</button>
        <button onClick={() => setAba("favoritos")}>Favoritos</button>
        <button onClick={() => setAba("busca")}>Buscar</button>
      </nav>
      <Tela />
    </main>
  );
}
