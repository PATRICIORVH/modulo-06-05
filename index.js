const express = require("express");
const path = require("path");
const { engine } = require("express-handlebars");

const app = express();
const PORT = 3000;

// 1) Handlebars
app.engine(
  "handlebars",
  engine({
    extname: ".handlebars",
    defaultLayout: "main",
    layoutsDir: path.join(__dirname, "views", "layouts"),
    partialsDir: path.join(__dirname, "views", "partials"),
    helpers: {
      mayusculas: (texto) => String(texto).toUpperCase(),
    },
  })
);
app.set("view engine", "handlebars");
app.set("views", path.join(__dirname, "views"));

// 2) Middlewares
app.use(express.urlencoded({ extended: true })); // Para leer POST del form
app.use("/static", express.static(path.join(__dirname, "public")));

// 3) Datos dinámicos
const tienda = "MiniShop";
const bienvenida = "Bienvenido/a a nuestra tienda ficticia";

const productos = [
  { nombre: "Camiseta Básica", precio: 15, disponible: true },
  { nombre: "Pantalón Jeans", precio: 30, disponible: false },
  { nombre: "Zapatos Deportivos", precio: 50, disponible: true },
];

// 4) Rutas
app.get("/", (req, res) => {
  res.render("home", { tienda, bienvenida, productos });
});

app.get("/about", (req, res) => {
  res.render("about", { tienda });
});

app.get("/contact", (req, res) => {
  res.render("contact", { tienda });
});

app.post("/contact", (req, res) => {
  const { nombre } = req.body;
  res.render("success", { tienda, nombre });
});

// 5) 405 - métodos no permitidos en rutas válidas
const methodNotAllowed = (req, res) => {
  res.status(405).send("Método no permitido");
};

app.all("/", (req, res, next) => (req.method === "GET" ? next() : methodNotAllowed(req, res)));
app.all("/about", (req, res, next) => (req.method === "GET" ? next() : methodNotAllowed(req, res)));
app.all("/contact", (req, res, next) => (req.method === "GET" || req.method === "POST" ? next() : methodNotAllowed(req, res)));

app.listen(PORT, () => console.log(`Servidor activo: http://localhost:${PORT}`));
