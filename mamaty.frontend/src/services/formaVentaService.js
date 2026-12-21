import api from './api'

const BASE_URL = '/formasventa'

const formaVentaService = {
  obtenerTodas() {
    return api.obtener(BASE_URL)
  },

  obtenerPorId(id) {
    return api.obtener(`${BASE_URL}/${id}`)
  },

  crear(datos) {
    return api.crear(BASE_URL, datos)
  },

  actualizar(id, datos) {
    return api.actualizar(`${BASE_URL}/${id}`, datos)
  },

  eliminar(id) {
    return api.eliminar(`${BASE_URL}/${id}`)
  },
}

export default formaVentaService