const express = require('express');
const cors = require('cors');
const { obtenerPosts, agregarPost, sumarLike, eliminarPost } = require('./consultas');
const app = express();

app.use(express.json());
app.use(cors());

app.get("/posts", async (req, res) => {
    try {
        const posts = await obtenerPosts();
        res.json(posts);
    } catch (error) {
        res.status(500).send("Error al obtener los posts");
    }
});

app.post("/posts", async (req, res) => {
    try {
        const { titulo, url, descripcion } = req.body;
        await agregarPost(titulo, url, descripcion);
        res.status(201).send("Post creado");
    } catch (error) {
        res.status(500).send("Error al crear el post");
    }
});

app.put("/posts/like/:id", async (req, res) => {
    try {
        const { id } = req.params;
        await sumarLike(id);
        res.send("Like registrado");
    } catch (error) {
        res.status(500).send("Error al procesar el like");
    }
});

app.delete("/posts/:id", async (req, res) => {
    try {
        const { id } = req.params;
        await eliminarPost(id);
        res.send("Post eliminado");
    } catch (error) {
        res.status(500).send("Error al eliminar el post");
    }
});

app.listen(3000, () => console.log("Servidor activo en puerto 3000"));