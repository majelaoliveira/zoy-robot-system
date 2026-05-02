const express = require('express');
const WebSocket = require('ws');
const path = require('path');

const app = express();
app.use(express.json());

// 🔹 Servir frontend
app.use(express.static(path.join(__dirname, '../frontend')));

// 🔹 WebSocket
const wss = new WebSocket.Server({ port: 8081 });

wss.on('connection', (ws) => {
  console.log('Frontend conectado via WS');
});

// 🔹 Telemetria
app.post('/telemetria', (req, res) => {
  const data = req.body;

  console.log('Telemetria:', data);

  wss.clients.forEach(client => {
    if (client.readyState === 1) {
      client.send(JSON.stringify(data));
    }
  });

  res.sendStatus(200);
});

// 🔹 IA (simulação)
app.post('/melhorar', (req, res) => {
  const { instrucao } = req.body;

  console.log('Instrução recebida:', instrucao);

  res.json({ status: 'ok', msg: 'Processado (simulado)' });
});

// 🔹 Rota principal (index.html)
app.get('/', (req, res) => {
  res.sendFile(path.join(__dirname, '../frontend/index.html'));
});

let comandoAtual = { velocidade: 100 };

app.get('/comando', (req, res) => {
  res.json(comandoAtual);
});

app.post('/comando', (req, res) => {
  comandoAtual = req.body;
  console.log("Novo comando:", comandoAtual);
  res.sendStatus(200);
});







// 🔹 Start
app.listen(3000, () => {
  console.log('Servidor rodando em http://localhost:3000');
});