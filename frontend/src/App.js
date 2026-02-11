import React from "react";
import AddGame from "./components/AddGame";
import ResultList from "./components/ResultList";
import GameList from "./components/GameList";
import PreviousResults from "./components/PreviousResults";

export default function App() {
  return (
    <div style={{ maxWidth: 600, margin: "auto", padding: 20 }}>
      <h1>Lotofácil Conferência</h1>
      <AddGame />
      <ResultList />
      <GameList />
      <PreviousResults />
    </div>
  );
}
