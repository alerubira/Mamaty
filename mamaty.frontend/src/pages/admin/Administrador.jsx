
import AdminLayout from '../../layouts/AdminLayout'
import Categorias from './Categorias'
import FormasVenta from './FormasVenta'

function Administrador({
  usuario,
  onCerrarSesion,
  seccion,
  onCambiarSeccion,
}) {
  const opcionesInicio = [
    {
      id: 'categorias',
      nombre: 'Categorías',
      descripcion: 'Administrar las categorías de productos.',
    },
    {
      id: 'formas-venta',
      nombre: 'Formas de venta',
      descripcion: 'Administrar las formas de venta.',
    },
    {
      id: 'productos',
      nombre: 'Productos',
      descripcion: 'Administrar los productos del catálogo.',
    },
    {
      id: 'auspiciantes',
      nombre: 'Auspiciantes',
      descripcion: 'Administrar los auspiciantes.',
    },
    {
      id: 'configuracion',
      nombre: 'Configuración',
      descripcion: 'Configurar los datos generales del comercio.',
    },
  ]

  function renderizarContenido() {
    switch (seccion) {
      case 'inicio':
        return (
          <div>
            <h3 className="mb-2">Inicio</h3>

            <p className="text-muted mb-4">
              Bienvenido al panel de administración de Mamaty.
            </p>

            <div className="row row-cols-1 row-cols-sm-2 row-cols-xl-3 g-3">
              {opcionesInicio.map((opcion) => (
                <div className="col" key={opcion.id}>
                  <div className="card shadow-sm h-100">
                    <div className="card-body d-flex flex-column">
                      <h5 className="card-title">
                        {opcion.nombre}
                      </h5>

                      <p className="card-text text-muted flex-grow-1">
                        {opcion.descripcion}
                      </p>

                      <button
                        type="button"
                        className="btn btn-outline-success btn-sm align-self-start"
                        onClick={() => onCambiarSeccion(opcion.id)}
                      >
                        Administrar
                      </button>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )

      case 'formas-venta':
        return <FormasVenta />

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
