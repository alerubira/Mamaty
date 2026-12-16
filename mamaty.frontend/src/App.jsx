
import { useEffect, useState } from 'react'

import Inicio from './pages/public/Inicio'
import Login from './pages/public/Login'
import Administrador from './pages/admin/Administrador'

function App() {
  const [pagina, setPagina] = useState('inicio')
  const [seccionAdmin, setSeccionAdmin] = useState('inicio')
  const [usuarioAutenticado, setUsuarioAutenticado] = useState(null)
  const [verificandoSesion, setVerificandoSesion] = useState(true)
  const [cargando, setCargando] = useState(false)
  const [mensaje, setMensaje] = useState('')

  // Verificar si existe una sesión activa
  useEffect(() => {
    async function verificarSesion() {
      try {
        const respuesta = await fetch('/api/auth/me', {
          credentials: 'include',
        })

        if (respuesta.ok) {
          const datosUsuario = await respuesta.json()
          setUsuarioAutenticado(datosUsuario)
          setPagina('admin')
        }
      } catch {
        setMensaje('No se pudo conectar con el servidor.')
      } finally {
        setVerificandoSesion(false)
      }
    }

    verificarSesion()
  }, [])

  // Recibir los datos después del login
  function iniciarSesion(datosUsuario) {
    setUsuarioAutenticado(datosUsuario)
    setPagina('admin')
    setSeccionAdmin('inicio')
    setMensaje('')
  }

  // Cambiar sección del administrador
  function cambiarSeccionAdmin(seccion) {
    setSeccionAdmin(seccion)
  }

  // Cerrar sesión
  async function cerrarSesion() {
    setCargando(true)
    setMensaje('')

    try {
      const respuestaCsrf = await fetch('/api/auth/csrf', {
        credentials: 'include',
      })

      if (!respuestaCsrf.ok) {
        throw new Error('No se pudo obtener el token de seguridad.')
      }

      const datosCsrf = await respuestaCsrf.json()

      const respuestaLogout = await fetch('/api/auth/logout', {
        method: 'POST',
        credentials: 'include',
        headers: {
          'X-CSRF-TOKEN': datosCsrf.token,
        },
      })

      if (!respuestaLogout.ok) {
        throw new Error('No se pudo cerrar la sesión.')
      }

      setUsuarioAutenticado(null)
      setPagina('inicio')
      setSeccionAdmin('inicio')
    } catch (error) {
      setMensaje(error.message || 'Ocurrió un error inesperado.')
    } finally {
      setCargando(false)
    }
  }

  // Verificación inicial
  if (verificandoSesion) {
    return (
      <div className="container d-flex justify-content-center align-items-center min-vh-100">
        <div className="text-center">
          <div className="spinner-border text-success" role="status">
            <span className="visually-hidden">Verificando sesión...</span>
          </div>
          <p className="mt-3">Verificando sesión...</p>
        </div>
      </div>
    )
  }

  // Navegación entre páginas
  return (
    <>
      {mensaje && (
        <div className="container mt-3">
          <div className="alert alert-danger">{mensaje}</div>
        </div>
      )}

      {pagina === 'inicio' && (
        <Inicio onIngresar={() => setPagina('login')} />
      )}

      {pagina === 'login' && (
        <Login
          onLoginSuccess={iniciarSesion}
          onVolver={() => setPagina('inicio')}
        />
      )}

      {pagina === 'admin' && usuarioAutenticado && (
        <div className={cargando ? 'opacity-75' : ''}>
          <Administrador
            usuario={usuarioAutenticado}
            onCerrarSesion={cerrarSesion}
            seccion={seccionAdmin}
            onCambiarSeccion={cambiarSeccionAdmin}
          />

          {cargando && (
            <p className="text-center">Cerrando sesión...</p>
          )}
        </div>
      )}
    </>
  )
}

export default App
