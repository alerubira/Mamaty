
import { createContext, useContext } from 'react'

const ConstantesContext = createContext(null)

export function useConstantes() {
  const contexto = useContext(ConstantesContext)

  if (!contexto) {
    throw new Error(
      'useConstantes debe utilizarse dentro de ConstantesProvider.'
    )
  }

  return contexto
}

export default ConstantesContext
