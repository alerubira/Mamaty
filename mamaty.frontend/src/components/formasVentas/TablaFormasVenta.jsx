
function TablaFormasVenta({
  formasVenta,
  cargando,
  onEditar,
  onCambiarEstado,
  onEliminar,
}) {
  return (
    <div>
      <h5 className="mb-3">Listado de formas de venta</h5>

      {cargando ? (
        <div className="card shadow-sm">
          <div className="card-body text-center py-4">
            <div className="spinner-border text-success" role="status">
              <span className="visually-hidden">Cargando...</span>
            </div>

            <p className="text-muted mt-2 mb-0">
              Cargando formas de venta...
            </p>
          </div>
        </div>
      ) : formasVenta.length === 0 ? (
        <div className="card shadow-sm">
          <div className="card-body">
            <p className="text-muted mb-0">
              Todavía no hay formas de venta registradas.
            </p>
          </div>
        </div>
      ) : (
        <div className="row row-cols-1 row-cols-sm-2 row-cols-xl-2 g-3">
          {formasVenta.map((formaVenta) => (
            <div className="col" key={formaVenta.id}>
              <div className="card shadow-sm h-100">
                <div className="card-body d-flex flex-column">
                  <div className="d-flex justify-content-between align-items-start gap-2 mb-2">
                    <h5 className="card-title mb-0 text-break">
                      {formaVenta.nombre}
                    </h5>

                    <span
                      className={`badge flex-shrink-0 ${
                        formaVenta.activa
                          ? 'bg-success'
                          : 'bg-secondary'
                      }`}
                    >
                      {formaVenta.activa ? 'Activa' : 'Inactiva'}
                    </span>
                  </div>

                  <p className="card-text text-muted text-break flex-grow-1">
                    {formaVenta.descripcion || 'Sin descripción.'}
                  </p>

                  <div className="d-grid gap-2 mt-3">
                    <button
                      type="button"
                      className="btn btn-sm btn-outline-primary"
                      onClick={() => onEditar(formaVenta)}
                    >
                      Editar
                    </button>

                    <button
                      type="button"
                      className="btn btn-sm btn-outline-secondary"
                      onClick={() => onCambiarEstado(formaVenta)}
                    >
                      {formaVenta.activa ? 'Desactivar' : 'Activar'}
                    </button>

                    <button
                      type="button"
                      className="btn btn-sm btn-outline-danger"
                      onClick={() => onEliminar(formaVenta)}
                    >
                      Eliminar
                    </button>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  )
}

export default TablaFormasVenta
