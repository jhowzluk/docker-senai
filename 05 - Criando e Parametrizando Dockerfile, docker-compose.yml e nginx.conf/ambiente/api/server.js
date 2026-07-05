const express = require("express");

const app = express();
const PORT = 4000;

app.get("/status", (req, res) => {
  res.json({
    servico: "api",
    status: "online",
    horario: new Date().toISOString(),
  });
});

app.listen(PORT, () => {
  console.log(`API ouvindo na porta ${PORT}`);
});
