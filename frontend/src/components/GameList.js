import React, { useEffect, useState } from "react";
import axios from "axios";

export default function GameList() {
  const [jogos, setJogos] = useState([]);

  useEffect(() => {
    axios.get("http://localhost:3001/conferir").then(res => setJogos(res.data.resultados));
  }, []);

  return (
    <div>
      <h3>Jogos conferidos</h3>
      {jogos.map(j => (
        <div
          key={j.id}
          style={{
            marginBottom: 5,
            padding: 5,
            borderRadius: 5,
            backgroundColor:
              j.acertos >= 15 ? "#4CAF50" :
              j.acertos === 14 ? "#FF9800" :
              j.acertos >= 11 ? "#2196F3" : "#fff",
            color: j.acertos >= 11 ? "#fff" : "#000"
          }}
        >
          <b>Jogo {j.id}:</b> {j.numeros.join(", ")} → <b>{j.acertos} acertos</b>
        </div>
      ))}
    </div>
  );
}
