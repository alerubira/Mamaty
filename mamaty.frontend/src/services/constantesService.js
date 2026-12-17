
import api from './api'

const constantesService = {
  obtenerTodas() {
    return api.obtener('/configuracion/constantes')
  },
}

export default constantesService