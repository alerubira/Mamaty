
import { useState } from 'react'

function Login({ onLoginSuccess, onVolver , onError  }) {
  const [usuarioCorreo, setUsuarioCorreo] = useState('')
  const [contraseña, setContraseña] = useState('')
  const [cargando, setCargando] = useState(false)

  async function iniciarSesion(event) {
    event.preventDefault()
    onError('')
    setCargando(true)

    try {
      // Obtener token CSRF
      const respuestaCsrf = await fetch('/api/auth/csrf', {
        credentials: 'include',
      })

      if (!respuestaCsrf.ok) {
        throw new Error('No se pudo obtener el token de seguridad.')
      }

      const datosCsrf = await respuestaCsrf.json()

      // Enviar credenciales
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

      // Recuperar los datos del administrador
      const respuestaUsuario = await fetch('/api/auth/me', {
        credentials: 'include',
      })

      if (!respuestaUsuario.ok) {
        throw new Error('No se pudo verificar la sesión.')
      }

      const datosUsuario = await respuestaUsuario.json()

      setContraseña('')
      onLoginSuccess(datosUsuario)

    } catch (err) {
      onError(err.message || 'Ocurrió un error inesperado.')
    } finally {
      setCargando(false)
    }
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

            

            <button
              type="submit"
              className="btn btn-success w-100 mb-2"
              disabled={cargando}
            >
              {cargando ? 'Ingresando...' : 'Iniciar sesión'}
            </button>

            <button
              type="button"
              className="btn btn-outline-secondary w-100"
              onClick={onVolver}
              disabled={cargando}
            >
              Volver
            </button>
          </form>
        </div>
      </div>
    </div>
  )
}

export default Login
