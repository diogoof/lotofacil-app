import React, { useEffect, useState } from "react";
import axios from "axios";

export default function PreviousResults() {
  const [concursos, setConcursos] = useState([]);
  const [selected, setSelected] = useState("");
  const [resultados, setResultados] = useState(null);

  useEffect(() => {
    axios.get("http://localhost:3001/concursos").then(res => {
      setConcursos(res.data.sort((a,b) => b.numero - a.numero));
    });
  }, []);

  const conferir = (numero) => {
    if (!numero) return;
    axios.get(`http://localhost:3001/conferir/${numero}`).then(res => setResultados(res.data));
    setSelected(numero);
  };

  return (
    <div style={{ marginTop: 20 }}>
      <h3>Consultar concursos anteriores</h3>
      <select onChange={e => conferir(e.target.value)} value={selected} style={{ width: "100%", marginBottom: 10 }}>
        <option value="">Selecione um concurso</option>
        {concursos.map(c => (
          <option key={c.numero} value={c.numero}>{c.numero} - {c.data}</option>
        ))}
      </select>

      {resultados && (
        <div style={{ padding: 10, border: "1px solid #ccc", borderRadius: 5 }}>
          <p><b>Concurso:</b> {resultados.concurso}</p>
          <p><b>Data:</b> {resultados.data}</p>
          <p><b>Dezenas:</b> {resultados.dezenas.join(", ")}</p>
          <h4>Jogos conferidos</h4>
          {resultados.resultados.map(j => (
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
      )}
    </div>
  );
}
