const log = document.getElementById('log');

const ws = new WebSocket('ws://localhost:8081');

ws.onmessage = (event) => {
    
const data = JSON.parse(event.data);

log.textContent =
  "Distancia: " + data.distancia + "\n" +
  "Velocidade: " + data.velocidade + "\n" +
  "Erro: " + data.erro + "\n" +
  "-------------------\n";
};

function melhorar() {
  const instrucao = document.getElementById('instrucao').value;

  fetch('/melhorar', {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json'
    },
    body: JSON.stringify({ instrucao })
  });
}