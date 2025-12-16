const { Client, LocalAuth } = require("whatsapp-web.js");
const qrcode = require("qrcode-terminal");
const express = require("express");
const bodyParser = require("body-parser");

const app = express();
app.use(bodyParser.json());

// Inicializa o cliente do WhatsApp
const client = new Client({
  authStrategy: new LocalAuth(),
});

// Gera o QR Code
client.on("qr", (qr) => {
  qrcode.generate(qr, { small: true });
  console.log("POR FAVOR, ESCANEIE O QR CODE ACIMA COM SEU WHATSAPP");
});

client.on("ready", () => {
  console.log("WhatsApp Conectado e pronto para enviar alertas!");
});

// Endpoint que o Home Assistant vai chamar
app.post("/enviar-alerta", (req, res) => {
  const { numero, mensagem } = req.body;

  if (!numero || !mensagem) {
    return res
      .status(400)
      .send({ status: "Erro", message: "Número e mensagem são obrigatórios" });
  }

  // Formata o número para o padrão do WhatsApp
  const chatId = `${numero}@c.us`;

  client
    .sendMessage(chatId, mensagem)
    .then((response) => {
      res.send({ status: "Sucesso", response });
      console.log(`Mensagem enviada para ${numero}: ${mensagem}`);
    })
    .catch((err) => {
      res.status(500).send({ status: "Erro", error: err });
      console.error("Falha ao enviar mensagem:", err);
    });
});

client.initialize();

// Inicia o servidor na porta 3000
app.listen(3000, () => {
  console.log("API do Bot rodando na porta 3000");
});
