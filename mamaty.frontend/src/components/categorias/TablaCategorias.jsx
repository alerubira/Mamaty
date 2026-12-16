
function TablaCategorias({
  categorias,
  cargando,
  onEditar,
  onCambiarEstado,
  onEliminar,
}) {
  return (
    <div className="card shadow-sm">
      <div className="card-body">
        <h5 className="card-title mb-3">Listado de categorías</h5>

        {cargando ? (
          <div className="text-center py-4">
            <div className="spinner-border text-success" role="status">
              <span className="visually-hidden">Cargando...</span>
            </div>

            <p className="text-muted mt-2 mb-0">
              Cargando categorías...
            </p>
          </div>
        ) : categorias.length === 0 ? (
          <p className="text-muted mb-0">
            Todavía no hay categorías registradas.
          </p>
        ) : (
          <div className="table-responsive">
            <table className="table table-hover align-middle mb-0">
              <thead>
                <tr>
                  <th>Nombre</th>
                  <th>Estado</th>
                  <th className="text-end">Acciones</th>
                </tr>
              </thead>

              <tbody>
                {categorias.map((categoria) => (
                  <tr key={categoria.id}>
                    <td>
                      <strong>{categoria.nombre}</strong>

                      {categoria.descripcion && (
                        <div className="small text-muted">
                          {categoria.descripcion}
                        </div>
                      )}
                    </td>

                    <td>
                      <span
                        className={`badge ${
                          categoria.activa
                            ? 'bg-success'
                            : 'bg-secondary'
                        }`}
                      >
                        {categoria.activa ? 'Activa' : 'Inactiva'}
                      </span>
                    </td>

                    <td>
                      <div className="d-flex justify-content-end gap-2">
                        <button
                          type="button"
                          className="btn btn-sm btn-outline-primary"
                          onClick={() => onEditar(categoria)}
                        >
                          Editar
                        </button>

                        <button
                          type="button"
                          className="btn btn-sm btn-outline-secondary"
                          onClick={() => onCambiarEstado(categoria)}
                        >
                          {categoria.activa ? 'Desactivar' : 'Activar'}
                        </button>

                        <button
                          type="button"
                          className="btn btn-sm btn-outline-danger"
                          onClick={() => onEliminar(categoria)}
                        >
                          Eliminar
                        </button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>
    </div>
  )
}

export default TablaCategorias
