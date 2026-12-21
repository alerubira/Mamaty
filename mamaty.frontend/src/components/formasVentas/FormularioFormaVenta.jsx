
import { useConstantes } from '../../contexts/ConstantesContext'

function FormularioFormaVenta({
  formulario,
  formaVentaEditando,
  guardando,
  onChange,
  onSubmit,
  onCancelar,
}) {
  const { constantes } = useConstantes()

  const limites = constantes.formasVenta

  return (
    <div className="card shadow-sm">
      <div className="card-body">
        <h5 className="card-title mb-3">
          {formaVentaEditando
            ? 'Editar forma de venta'
            : 'Nueva forma de venta'}
        </h5>

        <form onSubmit={onSubmit}>
          <div className="mb-3">
            <div className="d-flex justify-content-between align-items-center mb-1">
              <label htmlFor="nombreFormaVenta" className="form-label mb-0">
                Nombre
              </label>

              <small className="text-muted">
                {formulario.nombre.length} / {limites.nombre}
              </small>
            </div>

            <input
              id="nombreFormaVenta"
              name="nombre"
              type="text"
              className="form-control"
              value={formulario.nombre}
              onChange={onChange}
              maxLength={limites.nombre}
              required
            />
          </div>

          <div className="mb-3">
            <div className="d-flex justify-content-between align-items-center mb-1">
              <label htmlFor="descripcionFormaVenta" className="form-label mb-0">
                Descripción
              </label>

              <small className="text-muted">
                {formulario.descripcion.length} / {limites.descripcion}
              </small>
            </div>

            <textarea
              id="descripcionFormaVenta"
              name="descripcion"
              className="form-control"
              rows="3"
              value={formulario.descripcion}
              onChange={onChange}
              maxLength={limites.descripcion}
            />
          </div>

          <div className="form-check mb-3">
            <input
              id="activaFormaVenta"
              name="activa"
              type="checkbox"
              className="form-check-input"
              checked={formulario.activa}
              onChange={onChange}
            />

            <label htmlFor="activaFormaVenta" className="form-check-label">
              Forma de venta activa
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
                : formaVentaEditando
                  ? 'Guardar cambios'
                  : 'Crear forma de venta'}
            </button>

            {formaVentaEditando && (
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

export default FormularioFormaVenta
