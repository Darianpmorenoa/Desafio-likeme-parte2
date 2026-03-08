const express = require('express');
const cors = require('cors');
const { obtenerPosts, agregarPost, sumarLike, eliminarPost } = require('./consultas');
const app = express();

app.use(express.json());
app.use(cors());

// GET: Obtener todos los posts
app.get("/posts", async (req, res) => {
    const posts = await obtenerPosts();
    res.json(posts);
});

// POST: Agregar un post
app.post("/posts", async (req, res) => {
    const { titulo, url, descripcion } = req.body;
    await agregarPost(titulo, url, descripcion);
    res.send("Post agregado con éxito");
});

// PUT: Sumar un like
app.put("/posts/like/:id", async (req, res) => {
    const { id } = req.params;
    await sumarLike(id);
    res.send("Like actualizado");
});

// DELETE: Eliminar un post
app.delete("/posts/:id", async (req, res) => {
    const { id } = req.params;
    await eliminarPost(id);
    res.send("Post eliminado con éxito");
});

app.listen(3000, () => console.log("Servidor encendido en el puerto 3000"));