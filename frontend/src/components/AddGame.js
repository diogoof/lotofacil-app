import React, { useState } from "react";
import axios from "axios";

export default function AddGame() {
  const [numeros, setNumeros] = useState("");

  const enviar = async () => {
    const array = numeros.split(",").map(n => parseInt(n.trim())).filter(n => !isNaN(n));
    if (array.length < 15 || array.length > 20) return alert("O jogo deve ter entre 15 e 20 números");
    for (let n of array) if (n < 1 || n > 25) return alert("Números devem estar entre 1 e 25");
    if (new Set(array).size !== array.length) return alert("Não pode haver números repetidos");

    await axios.post("http://localhost:3001/jogo", { numeros: array });
    setNumeros("");
    alert("Jogo adicionado!");
  };

  return (
    <div>
      <h3>Adicionar jogo manual</h3>
      <input
        type="text"
        value={numeros}
        onChange={e => setNumeros(e.target.value)}
        placeholder="Ex: 1,2,3,...,15"
        style={{ width: "100%", marginBottom: 5 }}
      />
      <button onClick={enviar}>Adicionar</button>
    </div>
  );
}
