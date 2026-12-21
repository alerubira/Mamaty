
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
    { id: 'formas-venta', nombre: 'Formas de venta' },
    { id: 'productos', nombre: 'Productos' },
    { id: 'auspiciantes', nombre: 'Auspiciantes' },
    { id: 'configuracion', nombre: 'Configuración' },
  ]

  function renderizarMenu(esMovil = false) {
    return (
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
            onClick={() => {
              onCambiarSeccion(opcion.id)

              if (esMovil) {
                document.getElementById('menuMovilCerrar')?.click()
              }
            }}
          >
            {opcion.nombre}
          </button>
        ))}
      </nav>
    )
  }

  return (
    <div className="d-flex min-vh-100">
      {/* Menú lateral para escritorio */}
      <aside
        className="d-none d-lg-block bg-dark text-white p-3 rounded-3 shadow align-self-start flex-shrink-0"
        style={{
          width: '240px',
          position: 'sticky',
          top: '1rem',
          height: 'fit-content',
          margin: '1rem',
        }}
      >
        <h4 className="mb-4">Mamaty</h4>
        {renderizarMenu()}
      </aside>


      {/* Contenido principal */}
      <div
            className="flex-grow-1 w-100"
            style={{ minWidth: 0, backgroundColor: '#e9ecef' }}
          >
        <header className="bg-white border-bottom p-3 d-flex justify-content-between align-items-center gap-3">
          <div className="d-flex align-items-center gap-2">
            {/* Botón de menú para móviles y tablets */}
            <button
              type="button"
              className="btn btn-outline-secondary d-lg-none"
              data-bs-toggle="offcanvas"
              data-bs-target="#menuMovil"
              aria-controls="menuMovil"
              aria-label="Abrir menú"
            >
              <span className="navbar-toggler-icon">☰</span>
            </button>

            <h5 className="mb-0">Panel de administración</h5>
          </div>

          <div className="d-flex align-items-center gap-2">
            <span className="text-muted d-none d-sm-inline">
              {usuario.usuario}
            </span>

            <button
              type="button"
              className="btn btn-outline-danger btn-sm"
              onClick={onCerrarSesion}
            >
              <span className="d-none d-sm-inline">Cerrar sesión</span>
              <span className="d-sm-none">Salir</span>
            </button>
          </div>
        </header>

        <main className="p-3 p-md-4">
          {children}
        </main>
      </div>

      {/* Menú desplegable para móviles y tablets */}
      <div
        className="offcanvas offcanvas-start bg-dark text-white"
        tabIndex="-1"
        id="menuMovil"
        aria-labelledby="menuMovilTitulo"
        style={{ width: '280px' }}
      >
        <div className="offcanvas-header">
          <h4 className="offcanvas-title" id="menuMovilTitulo">
            Mamaty
          </h4>

          <button
            id="menuMovilCerrar"
            type="button"
            className="btn-close btn-close-white"
            data-bs-dismiss="offcanvas"
            aria-label="Cerrar"
          />
        </div>

        <div className="offcanvas-body">
          {renderizarMenu(true)}
        </div>
      </div>
    </div>
  )
}

export default AdminLayout
