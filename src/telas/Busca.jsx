import React, { useState } from "react";
import { eventos } from "../data/eventos.js";

// Tarefa C — Busca por título ou cidade.
// TODO: um <input aria-label="busca"> controlado; renderize um
// <article data-testid="card-busca"> para cada evento cujo título OU cidade
// contenha o texto digitado (ignorando maiúsculas). Vazio = todos.
export default function Busca() {
  const [query, setQuery] = useState("");
  return (
    <section>
      <h2>Buscar</h2>
      {/* TODO: input controlado + lista filtrada */}
    </section>
  );
}
