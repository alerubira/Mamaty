
import { useEffect, useState } from 'react'

import Inicio from './pages/public/Inicio'
import Login from './pages/public/Login'
import Administrador from './pages/admin/Administrador'

import ConstantesContext from './contexts/ConstantesContext'
import constantesService from './services/constantesService'
import { configurarManejadorErrores } from './services/api'

function App() {
  const [pagina, setPagina] = useState('inicio')
  const [seccionAdmin, setSeccionAdmin] = useState('inicio')
  const [usuarioAutenticado, setUsuarioAutenticado] = useState(null)
  const [constantes, setConstantes] = useState(null)
  const [verificandoSesion, setVerificandoSesion] = useState(true)
  const [cargando, setCargando] = useState(false)
  const [mensaje, setMensaje] = useState('')
  
    // Configurar manejo global de errores
  useEffect(() => {
    configurarManejadorErrores(setMensaje)
  }, [])
    // Cargar constantes del backend
    async function cargarConstantes() {
    try {
      const resultado = await constantesService.obtenerTodas()
      setConstantes(resultado.datos)
    } catch (error) {
      if (error instanceof TypeError) {
        throw new Error(
          'No se pudo conectar con el servidor para obtener las constantes.'
        )
      }

      throw new Error(
        `No se pudieron obtener las constantes. ${error.message}`
      )
    }
  }

  // Verificar si existe una sesión activa
  useEffect(() => {
    async function verificarSesion() {
      try {
        const respuesta = await fetch('/api/auth/me', {
          credentials: 'include',
        })

        if (respuesta.ok) {
          const datosUsuario = await respuesta.json()

          await cargarConstantes()

          setUsuarioAutenticado(datosUsuario)
          setPagina('admin')
        }
      } catch (error) {
        setMensaje(error.message || 'Ocurrió un error inesperado.')
      } finally {
        setVerificandoSesion(false)
      }
    }

    verificarSesion()
  }, [])

  // Recibir los datos después del login
  async function iniciarSesion(datosUsuario) {
    try {
      setCargando(true)
      setMensaje('')

      await cargarConstantes()

      setUsuarioAutenticado(datosUsuario)
      setPagina('admin')
      setSeccionAdmin('inicio')
    } catch (error) {
      setMensaje(error.message || 'No se pudieron cargar las constantes.')
    } finally {
      setCargando(false)
    }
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
      setConstantes(null)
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
    <ConstantesContext.Provider value={{ constantes }}>
      {mensaje && (
        <>
          <div
            className="modal d-block"
            tabIndex="-1"
            role="alertdialog"
            aria-modal="true"
            aria-labelledby="tituloError"
          >
            <div className="modal-dialog modal-dialog-centered modal-sm">
              <div className="modal-content border-0 shadow rounded-4">
                <div className="modal-body p-4 text-center">

                  <div className="mb-3">
                    <div
                      className="rounded-circle bg-danger bg-opacity-10
                                d-inline-flex align-items-center justify-content-center"
                      style={{ width: '60px', height: '60px' }}
                    >
                      <span className="text-danger fs-2">!</span>
                    </div>
                  </div>

                  <h5 id="tituloError" className="mb-3">
                    Ha ocurrido un problema
                  </h5>

                  <p className="text-secondary mb-4">
                    {mensaje}
                  </p>

                  <button
                    type="button"
                    className="btn btn-secondary w-100"
                    onClick={() => setMensaje('')}
                  >
                    Cerrar
                  </button>

                </div>
              </div>
            </div>
          </div>

          <div className="modal-backdrop show"></div>
        </>
      )}

      {pagina === 'inicio' && (
        <Inicio onIngresar={() => setPagina('login')} />
      )}

      {pagina === 'login' && (
        <Login
          onLoginSuccess={iniciarSesion}
          onVolver={() => setPagina('inicio')}
          onError={setMensaje}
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
            <p className="text-center">Procesando...</p>
          )}
        </div>
      )}
    </ConstantesContext.Provider>
  )
}

export default App
