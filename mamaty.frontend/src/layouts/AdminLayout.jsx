
function AdminLayout({
  usuario,
  onCerrarSesion,
  seccion,
  onCambiarSeccion,
  children,
}) {
  const opcionesMenu = [
    { id: 'inicio', nombre: 'Inicio' },
    { id: 'categorias', nombre: 'Categorías' },
    { id: 'productos', nombre: 'Productos' },
    { id: 'auspiciantes', nombre: 'Auspiciantes' },
    { id: 'configuracion', nombre: 'Configuración' },
  ]

  return (
    <div className="d-flex min-vh-100">
      <aside
        className="bg-dark text-white p-3"
        style={{ width: '240px' }}
      >
        <h4 className="mb-4">Mamaty</h4>

        <nav className="nav flex-column gap-2">
          {opcionesMenu.map((opcion) => (
            <button
              key={opcion.id}
              type="button"
              className={`nav-link text-start ${
                seccion === opcion.id
                  ? 'active bg-secondary text-white'
                  : 'text-white'
              }`}
              onClick={() => onCambiarSeccion(opcion.id)}
            >
              {opcion.nombre}
            </button>
          ))}
        </nav>
      </aside>

      <div className="flex-grow-1 bg-light">
        <header className="bg-white border-bottom p-3 d-flex justify-content-between align-items-center">
          <h5 className="mb-0">Panel de administración</h5>

          <div className="d-flex align-items-center gap-3">
            <span className="text-muted">{usuario.usuario}</span>

            <button
              type="button"
              className="btn btn-outline-danger btn-sm"
              onClick={onCerrarSesion}
            >
              Cerrar sesión
            </button>
          </div>
        </header>

        <main className="p-4">
          {children}
        </main>
      </div>
    </div>
  )
}

export default AdminLayout
