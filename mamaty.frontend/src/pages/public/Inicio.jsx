
function Inicio({ onIngresar }) {
  return (
    <div className="container d-flex justify-content-center align-items-center min-vh-100">
      <button
        type="button"
        className="btn btn-success"
        onClick={onIngresar}
      >
        Ingresar
      </button>
    </div>
  )
}

export default Inicio
