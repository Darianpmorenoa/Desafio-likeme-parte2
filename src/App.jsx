import axios from "axios";
import { useEffect, useState } from "react";
import Form from "./components/Form";
import Post from "./components/Post";

const urlBaseServer = "http://localhost:3000";

function App() {
  const [titulo, setTitulo] = useState("");
  const [imgSrc, setImgSRC] = useState("");
  const [descripcion, setDescripcion] = useState("");
  const [posts, setPosts] = useState([]);

  const getPosts = async () => {
    const { data } = await axios.get(`${urlBaseServer}/posts`);
    setPosts(data);
  };

  useEffect(() => { getPosts(); }, []);

  const agregarPost = async () => {
    const post = { titulo, url: imgSrc, descripcion };
    await axios.post(`${urlBaseServer}/posts`, post);
    getPosts();
    setTitulo(""); setImgSRC(""); setDescripcion("");
  };

  const like = async (id) => {
    await axios.put(`${urlBaseServer}/posts/like/${id}`);
    getPosts();
  };

  const eliminarPost = async (id) => {
    await axios.delete(`${urlBaseServer}/posts/${id}`);
    getPosts();
  };

  return (
    <div className="App">
      <h2 className="py-5 text-center">📸 Like Me 📸</h2>
      <div className="row m-auto px-5">
        <div className="col-12 col-sm-4">
          <Form setTitulo={setTitulo} setImgSRC={setImgSRC} setDescripcion={setDescripcion} agregarPost={agregarPost} />
        </div>
        <div className="col-12 col-sm-8 px-5 row posts align-items-start">
          {posts.map((post) => (
            <Post key={post.id} post={post} like={like} eliminarPost={eliminarPost} />
          ))}
        </div>
      </div>
    </div>
  );
}
export default App;