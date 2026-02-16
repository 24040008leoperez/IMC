const express = require("express");
const path = require("path");

const app = express();
const PORT = 3000;

// Middlewares
app.use(express.static(path.join(__dirname, "public")));
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// Ruta principal
app.get("/", (req, res) => {
    res.sendFile(path.join(__dirname, "public", "index.html"));
});

// Ruta para sumar
app.post("/sumar", (req, res) => {
    const { numero1, numero2 } = req.body;

    const suma = Number(numero1) + Number(numero2);

    res.json({ resultado: suma });
});

// Iniciar servidor
app.listen(PORT, () => {
    console.log(`Servidor corriendo en http://localhost:${PORT}`);
});
