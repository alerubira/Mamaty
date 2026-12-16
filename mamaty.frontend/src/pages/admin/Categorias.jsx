
import { useEffect, useState } from 'react'

import categoriaService from '../../services/categoriaService'
import FormularioCategoria from '../../components/categorias/FormularioCategoria'
import TablaCategorias from '../../components/categorias/TablaCategorias'

function Categorias() {
  const [categorias, setCategorias] = useState([])
  const [cargando, setCargando] = useState(true)
  const [guardando, setGuardando] = useState(false)
  const [mensaje, setMensaje] = useState('')
  const [tipoMensaje, setTipoMensaje] = useState('success')
  const [categoriaEditando, setCategoriaEditando] = useState(null)

  const [formulario, setFormulario] = useState({
    nombre: '',
    descripcion: '',
    activa: true,
  })

  // Obtener categorías
  async function cargarCategorias() {
    setCargando(true)
    setMensaje('')

    try {
      const resultado = await categoriaService.obtenerTodas()
      setCategorias(resultado.datos || [])
    } catch (error) {
      setMensaje(error.message)
      setTipoMensaje('danger')
    } finally {
      setCargando(false)
    }
  }

  useEffect(() => {
    cargarCategorias()
  }, [])

  // Actualizar campos del formulario
  function manejarCambio(evento) {
    const { name, value, type, checked } = evento.target

    setFormulario((anterior) => ({
      ...anterior,
      [name]: type === 'checkbox' ? checked : value,
    }))
  }

  // Limpiar formulario
  function limpiarFormulario() {
    setFormulario({
      nombre: '',
      descripcion: '',
      activa: true,
    })

    setCategoriaEditando(null)
  }

  // Preparar edición
  function editarCategoria(categoria) {
    setCategoriaEditando(categoria.id)

    setFormulario({
      nombre: categoria.nombre,
      descripcion: categoria.descripcion || '',
      activa: categoria.activa,
    })

    setMensaje('')
  }

  // Crear o actualizar categoría
  async function guardarCategoria(evento) {
    evento.preventDefault()

    setGuardando(true)
    setMensaje('')

    try {
      const datos = {
        ...formulario,
        nombre: formulario.nombre.trim(),
        descripcion: formulario.descripcion.trim() || null,
      }

      const resultado = categoriaEditando
        ? await categoriaService.actualizar(categoriaEditando, datos)
        : await categoriaService.crear(datos)

      setMensaje(resultado.mensaje)
      setTipoMensaje('success')
      limpiarFormulario()

      await cargarCategorias()
    } catch (error) {
      setMensaje(error.message)
      setTipoMensaje('danger')
    } finally {
      setGuardando(false)
    }
  }

  // Activar o desactivar categoría
  async function cambiarEstado(categoria) {
    setMensaje('')

    try {
      const datos = {
        nombre: categoria.nombre,
        descripcion: categoria.descripcion,
        activa: !categoria.activa,
      }

      const resultado = await categoriaService.actualizar(
        categoria.id,
        datos
      )

      setMensaje(resultado.mensaje)
      setTipoMensaje('success')

      await cargarCategorias()
    } catch (error) {
      setMensaje(error.message)
      setTipoMensaje('danger')
    }
  }

  // Eliminar categoría
  async function eliminarCategoria(categoria) {
    const confirmar = window.confirm(
      `¿Estás seguro de que querés eliminar la categoría "${categoria.nombre}"?`
    )

    if (!confirmar) return

    setMensaje('')

    try {
      const resultado = await categoriaService.eliminar(categoria.id)

      if (categoriaEditando === categoria.id) {
        limpiarFormulario()
      }

      setMensaje(resultado.mensaje)
      setTipoMensaje('success')

      await cargarCategorias()
    } catch (error) {
      setMensaje(error.message)
      setTipoMensaje('danger')
    }
  }

  return (
    <div>
      {/* Encabezado */}
      <div className="d-flex flex-column flex-sm-row justify-content-between align-items-sm-center gap-3 mb-4">
        <div>
          <h3 className="mb-1">Categorías</h3>
          <p className="text-muted mb-0">
            Administrá las categorías del catálogo.
          </p>
        </div>

        <button
          type="button"
          className="btn btn-outline-secondary align-self-start align-self-sm-auto"
          onClick={cargarCategorias}
          disabled={cargando}
        >
          Actualizar
        </button>
      </div>

      {/* Mensajes */}
      {mensaje && (
        <div className={`alert alert-${tipoMensaje}`} role="alert">
          {mensaje}
        </div>
      )}

      {/* Formulario y listado */}
      <div className="row g-3 g-lg-4">
        <div className="col-12 col-lg-4">
          <FormularioCategoria
            formulario={formulario}
            categoriaEditando={categoriaEditando}
            guardando={guardando}
            onChange={manejarCambio}
            onSubmit={guardarCategoria}
            onCancelar={limpiarFormulario}
          />
        </div>

        <div className="col-12 col-lg-8">
          <TablaCategorias
            categorias={categorias}
            cargando={cargando}
            onEditar={editarCategoria}
            onCambiarEstado={cambiarEstado}
            onEliminar={eliminarCategoria}
          />
        </div>
      </div>
    </div>
  )
}

export default Categorias
