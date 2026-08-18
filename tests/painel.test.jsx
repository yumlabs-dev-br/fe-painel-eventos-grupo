import { render, screen, fireEvent, within } from "@testing-library/react";
import { describe, it, expect } from "vitest";
import Lista from "../src/telas/Lista.jsx";
import Favoritos from "../src/telas/Favoritos.jsx";
import Busca from "../src/telas/Busca.jsx";
import { eventos } from "../src/data/eventos.js";

describe("Tarefa A — Lista", () => {
  it("renderiza um card para cada evento, com título e cidade", () => {
    render(<Lista />);
    const cards = screen.getAllByTestId("card-lista");
    expect(cards).toHaveLength(eventos.length);
    expect(within(cards[0]).getByText(/Semana de Tecnologia/)).toBeInTheDocument();
    expect(within(cards[0]).getByText(/Maceió/)).toBeInTheDocument();
  });
});

describe("Tarefa B — Favoritos", () => {
  it("renderiza apenas os eventos favoritos", () => {
    render(<Favoritos />);
    const cards = screen.getAllByTestId("card-favorito");
    const favoritos = eventos.filter((e) => e.favorito);
    expect(cards).toHaveLength(favoritos.length);
    const textos = cards.map((c) => c.textContent).join(" ");
    expect(textos).toMatch(/Semana de Tecnologia/);
    expect(textos).toMatch(/Feira de Ciências/);
    expect(textos).not.toMatch(/Hackathon IFAL/);
  });
});

describe("Tarefa C — Busca", () => {
  it("filtra por título ou cidade, ignorando maiúsculas (vazio = todos)", () => {
    render(<Busca />);
    expect(screen.getAllByTestId("card-busca")).toHaveLength(eventos.length);
    const input = screen.getByLabelText("busca");
    fireEvent.change(input, { target: { value: "maceió" } });
    expect(screen.getAllByTestId("card-busca")).toHaveLength(2);
    fireEvent.change(input, { target: { value: "REACT" } });
    expect(screen.getAllByTestId("card-busca")).toHaveLength(1);
    fireEvent.change(input, { target: { value: "" } });
    expect(screen.getAllByTestId("card-busca")).toHaveLength(eventos.length);
  });
});
