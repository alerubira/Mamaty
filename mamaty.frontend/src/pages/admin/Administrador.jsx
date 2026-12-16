
import AdminLayout from '../../layouts/AdminLayout'

function Administrador({ usuario, onCerrarSesion }) {
  return (
    <AdminLayout
      usuario={usuario}
      onCerrarSesion={onCerrarSesion}
    >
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
              </div>
            </div>
          </div>

          <div className="col-md-6 col-lg-4">
            <div className="card shadow-sm">
              <div className="card-body">
                <h5 className="card-title">Auspiciantes</h5>
                <p className="card-text text-muted">
                  Administrar los auspiciantes del comercio.
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </AdminLayout>
  )
}

export default Administrador
