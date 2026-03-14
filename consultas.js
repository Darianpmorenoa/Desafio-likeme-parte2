const pool = require('./db');

const obtenerPosts = async () => {
    try {
        const { rows } = await pool.query("SELECT * FROM posts ORDER BY id ASC");
        return rows;
    } catch (error) {
        console.error("Error al obtener posts:", error.message);
        throw error;
    }
};

const agregarPost = async (titulo, img, descripcion) => {
    try {
        const consulta = "INSERT INTO posts (titulo, img, descripcion, likes) VALUES ($1, $2, $3, $4)";
        const values = [titulo, img, descripcion, 0];
        await pool.query(consulta, values);
    } catch (error) {
        console.error("Error al insertar post:", error.message);
        throw error;
    }
};

const sumarLike = async (id) => {
    try {
        const consulta = "UPDATE posts SET likes = likes + 1 WHERE id = $1";
        await pool.query(consulta, [id]);
    } catch (error) {
        console.error("Error al sumar like:", error.message);
        throw error;
    }
};

const eliminarPost = async (id) => {
    try {
        const consulta = "DELETE FROM posts WHERE id = $1";
        await pool.query(consulta, [id]);
    } catch (error) {
        console.error("Error al eliminar post:", error.message);
        throw error;
    }
};

module.exports = { obtenerPosts, agregarPost, sumarLike, eliminarPost };