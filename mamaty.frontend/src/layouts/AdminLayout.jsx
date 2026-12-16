
function AdminLayout({ usuario, onCerrarSesion, children }) {
  return (
    <div className="d-flex min-vh-100">

      {/* Menú lateral */}
      <aside className="bg-dark text-white p-3" style={{ width: '240px' }}>
        <h4 className="mb-4">Mamaty</h4>

        <nav className="nav flex-column gap-2">
          <a href="#" className="nav-link text-white">
            Inicio
          </a>

          <a href="#" className="nav-link text-white">
            Categorías
          </a>

          <a href="#" className="nav-link text-white">
            Productos
          </a>

          <a href="#" className="nav-link text-white">
            Auspiciantes
          </a>

          <a href="#" className="nav-link text-white">
            Configuración
          </a>
        </nav>
      </aside>

      {/* Área principal */}
      <div className="flex-grow-1 bg-light">

        {/* Encabezado */}
        <header className="bg-white border-bottom p-3 d-flex justify-content-between align-items-center">
          <h5 className="mb-0">Panel de administración</h5>

          <div className="d-flex align-items-center gap-3">
            <span className="text-muted">
              {usuario.usuario}
            </span>

            <button
              type="button"
              className="btn btn-outline-danger btn-sm"
              onClick={onCerrarSesion}
            >
              Cerrar sesión
            </button>
          </div>
        </header>

        {/* Contenido de cada sección */}
        <main className="p-4">
          {children}
        </main>

      </div>
    </div>
  )
}

export default AdminLayout
