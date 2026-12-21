
import { useEffect, useState } from 'react'

import formaVentaService from '../../services/formaVentaService'
import FormularioFormaVenta from '../../components/formasVentas/FormularioFormaVenta'
import TablaFormasVenta from '../../components/formasVentas/TablaFormasVenta'

function FormasVenta() {
  const [formasVenta, setFormasVenta] = useState([])
  const [cargando, setCargando] = useState(false)
  const [guardando, setGuardando] = useState(false)
  const [formaVentaEditando, setFormaVentaEditando] = useState(null)

  const [formulario, setFormulario] = useState({
    nombre: '',
    descripcion: '',
    activa: true,
  })

  const [mensaje, setMensaje] = useState('')
  const [tipoMensaje, setTipoMensaje] = useState('')

  useEffect(() => {
    cargarFormasVenta()
  }, [])

  async function cargarFormasVenta() {
    try {
      setCargando(true)

      const resultado = await formaVentaService.obtenerTodas()
      setFormasVenta(resultado.datos || [])
    } catch (error) {
      setMensaje(error.message || 'No se pudieron cargar las formas de venta.')
      setTipoMensaje('danger')
    } finally {
      setCargando(false)
    }
  }

  function manejarCambio(e) {
    const { name, value, type, checked } = e.target

    setFormulario((actual) => ({
      ...actual,
      [name]: type === 'checkbox' ? checked : value,
    }))
  }

  function limpiarFormulario() {
    setFormulario({
      nombre: '',
      descripcion: '',
      activa: true,
    })

    setFormaVentaEditando(null)
  }

  function manejarEditar(formaVenta) {
    setFormaVentaEditando(formaVenta)

    setFormulario({
      nombre: formaVenta.nombre,
      descripcion: formaVenta.descripcion || '',
      activa: formaVenta.activa,
    })

    setMensaje('')
  }

  async function manejarSubmit(e) {
    e.preventDefault()

    try {
      setGuardando(true)
      setMensaje('')

      if (formaVentaEditando) {
        await formaVentaService.actualizar(
          formaVentaEditando.id,
          formulario
        )
        setMensaje('Forma de venta actualizada correctamente.')
      } else {
        await formaVentaService.crear(formulario)
        setMensaje('Forma de venta creada correctamente.')
      }

      setTipoMensaje('success')
      limpiarFormulario()
      await cargarFormasVenta()
    } catch (error) {
      setMensaje(error.message || 'No se pudo guardar la forma de venta.')
      setTipoMensaje('danger')
    } finally {
      setGuardando(false)
    }
  }

  async function manejarCambiarEstado(formaVenta) {
    try {
      await formaVentaService.actualizar(formaVenta.id, {
        nombre: formaVenta.nombre,
        descripcion: formaVenta.descripcion,
        activa: !formaVenta.activa,
      })

      setMensaje('Estado actualizado correctamente.')
      setTipoMensaje('success')
      await cargarFormasVenta()
    } catch (error) {
      setMensaje(error.message || 'No se pudo cambiar el estado.')
      setTipoMensaje('danger')
    }
  }

  async function manejarEliminar(id) {
    if (!window.confirm('¿Estás seguro de eliminar esta forma de venta?')) {
      return
    }

    try {
      await formaVentaService.eliminar(id)

      setMensaje('Forma de venta eliminada correctamente.')
      setTipoMensaje('success')

      if (formaVentaEditando?.id === id) {
        limpiarFormulario()
      }

      await cargarFormasVenta()
    } catch (error) {
      setMensaje(error.message || 'No se pudo eliminar la forma de venta.')
      setTipoMensaje('danger')
    }
  }

  return (
    <div>
      {/* Encabezado */}
      <div className="d-flex flex-column flex-sm-row justify-content-between align-items-sm-center gap-3 mb-4">
        <div>
          <h3 className="mb-1">Formas de venta</h3>
          <p className="text-muted mb-0">
            Administrá las formas de venta de los productos.
          </p>
        </div>

        <button
          type="button"
          className="btn btn-outline-secondary align-self-start align-self-sm-auto"
          onClick={cargarFormasVenta}
          disabled={cargando}
        >
          Actualizar
        </button>
      </div>

    

      {/* Formulario y listado */}
      <div className="row g-3 g-lg-4">
        <div className="col-12 col-lg-4">
          <FormularioFormaVenta
            formulario={formulario}
            formaVentaEditando={formaVentaEditando}
            guardando={guardando}
            onChange={manejarCambio}
            onSubmit={manejarSubmit}
            onCancelar={limpiarFormulario}
          />
        </div>

        <div className="col-12 col-lg-8">
          <TablaFormasVenta
            formasVenta={formasVenta}
            cargando={cargando}
            onEditar={manejarEditar}
            onCambiarEstado={manejarCambiarEstado}
            onEliminar={manejarEliminar}
          />
        </div>
      </div>
    </div>
  )
}

export default FormasVenta
