
import AdminLayout from '../../layouts/AdminLayout'
import Categorias from './Categorias'

function Administrador({
  usuario,
  onCerrarSesion,
  seccion,
  onCambiarSeccion,
}) {
  function renderizarContenido() {
    switch (seccion) {
      case 'inicio':
        return (
          <div>
            <h3 className="mb-3">Inicio</h3>
            <p className="text-muted">
              Bienvenido al panel de administración de Mamaty.
            </p>

            <div className="row g-3 mt-2">
              <div className="col-md-6 col-lg-4">
                <div className="card shadow-sm">
                  <div className="card-body">
                    <h5 className="card-title">Categorías</h5>
                    <p className="card-text text-muted">
                      Administrar las categorías de productos.
                    </p>
                    <button
                      className="btn btn-outline-success btn-sm"
                      onClick={() => onCambiarSeccion('categorias')}
                    >
                      Administrar
                    </button>
                  </div>
                </div>
              </div>

              <div className="col-md-6 col-lg-4">
                <div className="card shadow-sm">
                  <div className="card-body">
                    <h5 className="card-title">Productos</h5>
                    <p className="card-text text-muted">
                      Administrar los productos del catálogo.
                    </p>
                    <button
                      className="btn btn-outline-success btn-sm"
                      onClick={() => onCambiarSeccion('productos')}
                    >
                      Administrar
                    </button>
                  </div>
                </div>
              </div>

              <div className="col-md-6 col-lg-4">
                <div className="card shadow-sm">
                  <div className="card-body">
                    <h5 className="card-title">Auspiciantes</h5>
                    <p className="card-text text-muted">
                      Administrar los auspiciantes.
                    </p>
                    <button
                      className="btn btn-outline-success btn-sm"
                      onClick={() => onCambiarSeccion('auspiciantes')}
                    >
                      Administrar
                    </button>
                  </div>
                </div>
              </div>
            </div>
          </div>
        )

      case 'categorias':
        return <Categorias />

      case 'productos':
        return <h3>Productos</h3>

      case 'auspiciantes':
        return <h3>Auspiciantes</h3>

      case 'configuracion':
        return <h3>Configuración</h3>

      default:
        return <h3>Sección no encontrada</h3>
    }
  }

  return (
    <AdminLayout
      usuario={usuario}
      onCerrarSesion={onCerrarSesion}
      seccion={seccion}
      onCambiarSeccion={onCambiarSeccion}
    >
      {renderizarContenido()}
    </AdminLayout>
  )
}

export default Administrador
