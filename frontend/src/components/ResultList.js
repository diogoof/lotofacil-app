import React, { useEffect, useState } from "react";
import axios from "axios";

export default function ResultList() {
  const [resultado, setResultado] = useState(null);

  useEffect(() => {
    axios.get("http://localhost:3001/conferir").then(res => setResultado(res.data));
  }, []);

  if (!resultado) return <p>Carregando último concurso...</p>;

  return (
    <div style={{ marginBottom: 20, padding: 10, border: "1px solid #ccc", borderRadius: 5 }}>
      <h2>Último Concurso</h2>
      <p><b>Concurso nº:</b> {resultado.concurso}</p>
      <p><b>Data do sorteio:</b> {resultado.data}</p>
      <p><b>Dezenas sorteadas:</b> {resultado.dezenas.join(", ")}</p>
    </div>
  );
}
