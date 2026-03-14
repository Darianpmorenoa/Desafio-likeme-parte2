function Form({ setTitulo, setImgSRC, setDescripcion, agregarPost }) {
    return (
      <div className="form">
        <div className="mb-2">
          <h6>Agregar post</h6>
          <label>Título</label>
          <input onChange={(e) => setTitulo(e.target.value)} className="form-control" />
        </div>
        <div className="mb-2">
          <label>URL de la imagen</label>
          <input onChange={(e) => setImgSRC(e.target.value)} className="form-control" />
        </div>
        <div className="mb-3">
          <label>Descripción</label>
          <textarea onChange={(e) => setDescripcion(e.target.value)} className="form-control"></textarea>
        </div>
        <button onClick={agregarPost} className="btn btn-light m-auto d-block">Agregar</button>
      </div>
    );
  }
  export default Form;