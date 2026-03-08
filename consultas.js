const pool = require('./db');

const obtenerPosts = async () => {
    const { rows } = await pool.query("SELECT * FROM posts ORDER BY id ASC");
    return rows;
};

const agregarPost = async (titulo, img, descripcion) => {
    const consulta = "INSERT INTO posts (titulo, img, descripcion, likes) VALUES ($1, $2, $3, $4)";
    const values = [titulo, img, descripcion, 0];
    await pool.query(consulta, values);
};

const sumarLike = async (id) => {
    const consulta = "UPDATE posts SET likes = likes + 1 WHERE id = $1";
    await pool.query(consulta, [id]);
};

const eliminarPost = async (id) => {
    const consulta = "DELETE FROM posts WHERE id = $1";
    await pool.query(consulta, [id]);
};

module.exports = { obtenerPosts, agregarPost, sumarLike, eliminarPost };