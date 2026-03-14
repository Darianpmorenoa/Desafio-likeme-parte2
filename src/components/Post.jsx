function Post({ post, like, eliminarPost }) {
    const { id, titulo, img, descripcion, likes } = post;
    return (
      <div className="card col-12 col-sm-4 m-2 p-0">
        <img className="card-img-top" src={img} alt={titulo} />
        <div className="card-body">
          <h5 className="card-title">{titulo}</h5>
          <p className="card-text">{descripcion}</p>
          <div className="d-flex justify-content-between align-items-center">
            <div>
              <i 
                onClick={() => like(id)} 
                className={`fa-heart fa-xl ${likes > 0 ? "fa-solid" : "fa-regular"} red`} 
                style={{ cursor: "pointer" }}
              ></i>
              <span className="ms-1">{likes}</span>
            </div>
            <button onClick={() => eliminarPost(id)} className="btn btn-light">&times;</button>
          </div>
        </div>
      </div>
    );
  }
  export default Post;