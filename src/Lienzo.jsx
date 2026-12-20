import { useEffect, useRef, useState } from 'react'
import { COLUMNAS, FILAS } from './datos'
import { pintarLinea, rellenar } from './pixel'

const MOVIMIENTOS = {
  ArrowLeft: { col: -1, fila: 0 },
  ArrowRight: { col: 1, fila: 0 },
  ArrowUp: { col: 0, fila: -1 },
  ArrowDown: { col: 0, fila: 1 },
}

function Lienzo({ pixels, herramienta, color, onPixels, onMensaje }) {
  const lienzoRef = useRef(null)
  const pintandoRef = useRef(false)
  const ultimoRef = useRef(null)
  const [cursor, setCursor] = useState({ col: COLUMNAS / 2 - 1, fila: FILAS / 2 - 1 })
  const [enfocado, setEnfocado] = useState(false)
  const [conTeclado, setConTeclado] = useState(false)
  const valorTrazo = herramienta === 'borrador' ? null : color

  useEffect(() => {
    const contexto = lienzoRef.current.getContext('2d')
    contexto.fillStyle = '#ffffff'
    contexto.fillRect(0, 0, COLUMNAS, FILAS)

    pixels.forEach((pixel, indice) => {
      if (pixel === null) return
      contexto.fillStyle = pixel
      contexto.fillRect(indice % COLUMNAS, Math.floor(indice / COLUMNAS), 1, 1)
    })
  }, [pixels])

  function obtenerCelda(evento) {
    const rect = lienzoRef.current.getBoundingClientRect()
    const col = Math.floor(((evento.clientX - rect.left) / rect.width) * COLUMNAS)
    const fila = Math.floor(((evento.clientY - rect.top) / rect.height) * FILAS)
    return {
      col: Math.min(COLUMNAS - 1, Math.max(0, col)),
      fila: Math.min(FILAS - 1, Math.max(0, fila)),
    }
  }

  function pintarPixel(col, fila) {
    if (herramienta === 'rellenar') {
      onPixels((anteriores) => rellenar(anteriores, col, fila, color))
      onMensaje('Zona rellenada.')
      return
    }

    onPixels((anteriores) => {
      const indice = fila * COLUMNAS + col
      if (anteriores[indice] === valorTrazo) return anteriores
      const copia = [...anteriores]
      copia[indice] = valorTrazo
      return copia
    })
  }

  function manejarPointerDown(evento) {
    if (evento.button !== 0) return
    evento.preventDefault()
    setConTeclado(false)

    const { col, fila } = obtenerCelda(evento)
    setCursor({ col, fila })

    if (herramienta === 'rellenar') {
      pintarPixel(col, fila)
      return
    }

    evento.currentTarget.setPointerCapture(evento.pointerId)
    pintandoRef.current = true
    ultimoRef.current = { col, fila }
    pintarPixel(col, fila)
  }

  function manejarPointerMove(evento) {
    if (!pintandoRef.current) return
    evento.preventDefault()

    const { col, fila } = obtenerCelda(evento)
    const ultimo = ultimoRef.current
    if (!ultimo || (ultimo.col === col && ultimo.fila === fila)) return

    const destino = { col, fila }
    onPixels((anteriores) => pintarLinea(anteriores, ultimo, destino, valorTrazo))
    ultimoRef.current = destino
  }

  function terminarTrazo(evento) {
    pintandoRef.current = false
    ultimoRef.current = null
    if (evento.currentTarget.hasPointerCapture(evento.pointerId)) {
      evento.currentTarget.releasePointerCapture(evento.pointerId)
    }
  }

  function manejarTeclado(evento) {
    const movimiento = MOVIMIENTOS[evento.key]
    if (movimiento) {
      evento.preventDefault()
      setConTeclado(true)
      setCursor((actual) => ({
        col: Math.min(COLUMNAS - 1, Math.max(0, actual.col + movimiento.col)),
        fila: Math.min(FILAS - 1, Math.max(0, actual.fila + movimiento.fila)),
      }))
      return
    }

    if (evento.key === ' ' || evento.key === 'Enter') {
      evento.preventDefault()
      setConTeclado(true)
      pintarPixel(cursor.col, cursor.fila)
    }
  }

  return (
    <div
      className="marco-lienzo"
      style={{ '--columnas': COLUMNAS, '--filas': FILAS }}
    >
      <canvas
        id="lienzo"
        ref={lienzoRef}
        className="lienzo"
        width={COLUMNAS}
        height={FILAS}
        tabIndex={0}
        role="application"
        aria-label={`Lienzo de píxeles de ${COLUMNAS} por ${FILAS}`}
        aria-describedby="ayuda-lienzo"
        onPointerDown={manejarPointerDown}
        onPointerMove={manejarPointerMove}
        onPointerUp={terminarTrazo}
        onPointerCancel={terminarTrazo}
        onKeyDown={manejarTeclado}
        onFocus={() => setEnfocado(true)}
        onBlur={() => setEnfocado(false)}
      >
        Tu navegador no permite dibujar en este lienzo.
      </canvas>
      <div className="cuadricula" aria-hidden="true" />
      {enfocado && conTeclado && (
        <div
          className="cursor-pixel"
          aria-hidden="true"
          style={{
            left: `${(cursor.col / COLUMNAS) * 100}%`,
            top: `${(cursor.fila / FILAS) * 100}%`,
            width: `${100 / COLUMNAS}%`,
            height: `${100 / FILAS}%`,
          }}
        />
      )}
    </div>
  )
}

export default Lienzo
