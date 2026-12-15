
import { useState } from 'react'

function App() {
  const [usuarioCorreo, setUsuarioCorreo] = useState('')
  const [contraseña, setContraseña] = useState('')
  const [mensaje, setMensaje] = useState('')
  const [error, setError] = useState(false)
  const [cargando, setCargando] = useState(false)
  const [usuarioAutenticado, setUsuarioAutenticado] = useState(null)

  async function iniciarSesion(event) {
    event.preventDefault()

    setMensaje('')
    setError(false)
    setCargando(true)

    try {
      // 1. Obtener el token CSRF
      const respuestaCsrf = await fetch('/api/auth/csrf', {
        credentials: 'include',
      })

      if (!respuestaCsrf.ok) {
        throw new Error('No se pudo obtener el token de seguridad.')
      }

      const datosCsrf = await respuestaCsrf.json()

      // 2. Enviar las credenciales
      const respuestaLogin = await fetch('/api/auth/login', {
        method: 'POST',
        credentials: 'include',
        headers: {
          'Content-Type': 'application/json',
          'X-CSRF-TOKEN': datosCsrf.token,
        },
        body: JSON.stringify({
          usuarioCorreo,
          contraseña,
        }),
      })

      const datosLogin = await respuestaLogin.json()

      if (!respuestaLogin.ok) {
        throw new Error(datosLogin.mensaje || 'No se pudo iniciar sesión.')
      }

      // 3. Comprobar que la sesión quedó establecida
      const respuestaUsuario = await fetch('/api/auth/me', {
        credentials: 'include',
      })

      if (!respuestaUsuario.ok) {
        throw new Error('El inicio de sesión no pudo verificarse.')
      }

      const datosUsuario = await respuestaUsuario.json()

      setUsuarioAutenticado(datosUsuario)
      setMensaje('Inicio de sesión correcto.')
      setContraseña('')
    } catch (err) {
      setError(true)
      setMensaje(err.message || 'Ocurrió un error inesperado.')
    } finally {
      setCargando(false)
    }
  }

  if (usuarioAutenticado) {
    return (
      <div className="container d-flex justify-content-center align-items-center min-vh-100">
        <div className="card shadow-sm" style={{ width: '100%', maxWidth: '400px' }}>
          <div className="card-body p-4 text-center">
            <h2 className="mb-3">Mamaty</h2>
            <h5 className="text-success mb-3">Sesión iniciada</h5>

            <p>Bienvenido, {usuarioAutenticado.usuario}.</p>
            <p className="text-muted">{usuarioAutenticado.correo}</p>
          </div>
        </div>
      </div>
    )
  }

  return (
    <div className="container d-flex justify-content-center align-items-center min-vh-100">
      <div className="card shadow-sm" style={{ width: '100%', maxWidth: '400px' }}>
        <div className="card-body p-4">
          <h2 className="text-center mb-4">Mamaty</h2>

          <form onSubmit={iniciarSesion}>
            <div className="mb-3">
              <label htmlFor="usuarioCorreo" className="form-label">
                Usuario o correo electrónico
              </label>
              <input
                type="text"
                className="form-control"
                id="usuarioCorreo"
                autoComplete="username"
                value={usuarioCorreo}
                onChange={(event) => setUsuarioCorreo(event.target.value)}
                required
              />
            </div>

            <div className="mb-3">
              <label htmlFor="contraseña" className="form-label">
                Contraseña
              </label>
              <input
                type="password"
                className="form-control"
                id="contraseña"
                autoComplete="current-password"
                value={contraseña}
                onChange={(event) => setContraseña(event.target.value)}
                required
              />
            </div>

            {mensaje && (
              <div className={`alert ${error ? 'alert-danger' : 'alert-success'}`}>
                {mensaje}
              </div>
            )}

            <button
              type="submit"
              className="btn btn-success w-100"
              disabled={cargando}
            >
              {cargando ? 'Ingresando...' : 'Iniciar sesión'}
            </button>
          </form>
        </div>
      </div>
    </div>
  )
}

export default App
