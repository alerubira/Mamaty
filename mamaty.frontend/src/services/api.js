
const API_URL = '/api'

// Obtener token CSRF
async function obtenerTokenCsrf() {
  const respuesta = await fetch(`${API_URL}/auth/csrf`, {
    credentials: 'include',
  })

  if (!respuesta.ok) {
    throw new Error('No se pudo obtener el token de seguridad.')
  }

  const datos = await respuesta.json()
  return datos.token
}

// Realizar solicitudes HTTP

async function solicitar(url, opciones = {}) {
  const metodo = (opciones.method || 'GET').toUpperCase()

  try {
    const headers = {
      ...opciones.headers,
    }

    // Las operaciones que modifican datos necesitan CSRF
    if (['POST', 'PUT', 'PATCH', 'DELETE'].includes(metodo)) {
      const token = await obtenerTokenCsrf()
      headers['X-CSRF-TOKEN'] = token
    }

    const respuesta = await fetch(`${API_URL}${url}`, {
      ...opciones,
      method: metodo,
      credentials: 'include',
      headers,
    })

    // Leer respuesta
    const resultado = await respuesta.json().catch(() => null)

    // Controlar errores HTTP y errores de operación
    if (!respuesta.ok || resultado?.exito === false) {
      const detalleErrores = resultado?.errores?.join(' ')

      throw new Error(
        detalleErrores ||
        resultado?.mensaje ||
        `Error en la solicitud (${respuesta.status}).`
      )
    }

    return resultado

  } catch (error) {
    if (manejarErrorGlobal) {
      manejarErrorGlobal(error.message || 'Ocurrió un error inesperado.')
    }

    throw error
  }
}

let manejarErrorGlobal = null

export function configurarManejadorErrores(manejador) {
  manejarErrorGlobal = manejador
}


// Métodos disponibles
const api = {
  obtener(url) {
    return solicitar(url)
  },

  crear(url, datos) {
    return solicitar(url, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify(datos),
    })
  },

  actualizar(url, datos) {
    return solicitar(url, {
      method: 'PUT',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify(datos),
    })
  },

  eliminar(url) {
    return solicitar(url, {
      method: 'DELETE',
    })
  },
}

export default api
