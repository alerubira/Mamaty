
function FormularioCategoria({
  formulario,
  categoriaEditando,
  guardando,
  onChange,
  onSubmit,
  onCancelar,
}) {
  return (
    <div className="card shadow-sm">
      <div className="card-body">
        <h5 className="card-title mb-3">
          {categoriaEditando ? 'Editar categoría' : 'Nueva categoría'}
        </h5>

        <form onSubmit={onSubmit}>
          <div className="mb-3">
            <label htmlFor="nombre" className="form-label">
              Nombre
            </label>

            <input
              id="nombre"
              name="nombre"
              type="text"
              className="form-control"
              value={formulario.nombre}
              onChange={onChange}
              maxLength={100}
              required
            />
          </div>

          <div className="mb-3">
            <label htmlFor="descripcion" className="form-label">
              Descripción
            </label>

            <textarea
              id="descripcion"
              name="descripcion"
              className="form-control"
              rows="3"
              value={formulario.descripcion}
              onChange={onChange}
              maxLength={500}
            />
          </div>

          <div className="form-check mb-3">
            <input
              id="activa"
              name="activa"
              type="checkbox"
              className="form-check-input"
              checked={formulario.activa}
              onChange={onChange}
            />

            <label htmlFor="activa" className="form-check-label">
              Categoría activa
            </label>
          </div>

          <div className="d-grid d-sm-flex gap-2">
            <button
              type="submit"
              className="btn btn-success"
              disabled={guardando}
            >
              {guardando
                ? 'Guardando...'
                : categoriaEditando
                  ? 'Guardar cambios'
                  : 'Crear categoría'}
            </button>

            {categoriaEditando && (
              <button
                type="button"
                className="btn btn-outline-secondary"
                onClick={onCancelar}
                disabled={guardando}
              >
                Cancelar
              </button>
            )}
          </div>
        </form>
      </div>
    </div>
  )
}

export default FormularioCategoria
