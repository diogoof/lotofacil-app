import express from "express";
import fs from "fs";
import cors from "cors";
import fetch from "node-fetch";
import cron from "node-cron";

const app = express();
app.use(cors());
app.use(express.json());

const JOGOS_FILE = "./jogos.json";
const CONCURSOS_FILE = "./concursos.json";

let jogos = [];
let concursos = [];

// Carregar arquivos JSON ao iniciar
if (fs.existsSync(JOGOS_FILE)) jogos = JSON.parse(fs.readFileSync(JOGOS_FILE));
if (fs.existsSync(CONCURSOS_FILE)) concursos = JSON.parse(fs.readFileSync(CONCURSOS_FILE));

console.log("Caminho jogos.json:", JOGOS_FILE);
console.log("Jogos carregados:", jogos.length);


// Função para atualizar resultados da Lotofácil (API da Caixa)
async function atualizarResultados() {
  try {
    const res = await fetch("https://servicebus2.caixa.gov.br/portaldeloterias/api/lotofacil");
    const data = await res.json();

    if (concursos.length === 0 || concursos[0].numero !== data.numero) {
      const concurso = {
        numero: data.numero,
        data: data.dataApuracao,
        dezenas: data.listaDezenas.sort((a,b) => a-b)
      };
      concursos.unshift(concurso);
      fs.writeFileSync(CONCURSOS_FILE, JSON.stringify(concursos, null, 2));
    }
  } catch (e) {
    console.log("Erro ao atualizar resultados:", e.message);
  }
}

// Atualiza diariamente às 14:00 (ou quando o backend estiver rodando)
cron.schedule("0 14 * * *", atualizarResultados);
atualizarResultados();

// Rotas
app.get("/concursos", (req, res) => res.json(concursos));

app.get("/conferir", (req, res) => {
  if (concursos.length === 0) return res.json({ mensagem: "Nenhum concurso ainda", resultados: [] });
  const ultimo = concursos[0];
  const resultados = jogos.map(j => {
    const acertos = j.numeros.filter(n => ultimo.dezenas.includes(n)).length;
    return { id: j.id, numeros: j.numeros, acertos };
  });
  res.json({ concurso: ultimo.numero, data: ultimo.data, dezenas: ultimo.dezenas, resultados });
});

app.get("/conferir/:numero", (req, res) => {
  const c = concursos.find(x => x.numero == req.params.numero);
  if (!c) return res.status(404).json({ mensagem: "Concurso não encontrado" });
  const resultados = jogos.map(j => {
    const acertos = j.numeros.filter(n => c.dezenas.includes(n)).length;
    return { id: j.id, numeros: j.numeros, acertos };
  });
  res.json({ concurso: c.numero, data: c.data, dezenas: c.dezenas, resultados });
});

app.post("/jogo", (req, res) => {
  const { numeros } = req.body;
  if (!numeros || numeros.length < 15 || numeros.length > 20) return res.status(400).json({ mensagem: "Jogo inválido" });
  const id = jogos.length ? Math.max(...jogos.map(j => j.id)) + 1 : 1;
  const novo = { id, numeros };
  jogos.push(novo);
  fs.writeFileSync(JOGOS_FILE, JSON.stringify(jogos, null, 2));
  res.json({ mensagem: "Jogo adicionado", jogo: novo });
});

const PORT = process.env.PORT || 3001;
app.listen(PORT, () => console.log("Backend rodando na porta", PORT));
