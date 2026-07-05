const express = require("express");

const app = express();
const PORT = 5000;

app.get("/produtos", (req, res) => {
  res.json([
    { id: 1, nome: "Teclado mecânico", preco: 249.9 },
    { id: 2, nome: "Mouse sem fio", preco: 99.9 },
    { id: 3, nome: "Monitor 24\"", preco: 899.0 },
  ]);
});

app.listen(PORT, () => {
  console.log(`Backend ouvindo na porta ${PORT}`);
});
