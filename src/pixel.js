import {
  ARBOL,
  COLUMNAS,
  FILAS,
  COLOR_AMARILLO,
  COLOR_BEIGE,
  COLOR_CARBON,
  COLOR_MARRON,
  COLOR_NEGRO,
  COLOR_VERDE,
  COLOR_VERDE_CLARO,
} from './datos'

const TAMANO_BLOQUE = 3
const ANCHO_ARBOL = ARBOL[0].length
const ORIGEN_X = (COLUMNAS - ANCHO_ARBOL * TAMANO_BLOQUE) / 2
const ORIGEN_Y = (FILAS - ARBOL.length * TAMANO_BLOQUE) / 2

const BLOQUES = {
  V: { borde: COLOR_VERDE, centro: COLOR_VERDE_CLARO },
  L: { borde: COLOR_VERDE, centro: COLOR_VERDE_CLARO },
  T: { borde: COLOR_MARRON, centro: COLOR_BEIGE },
  B: { borde: COLOR_NEGRO, centro: COLOR_CARBON },
}

export function crearVacio() {
  return Array(COLUMNAS * FILAS).fill(null)
}

export function crearArbol(lucesEncendidas = true) {
  const pixels = crearVacio()

  ARBOL.forEach((fila, filaBloque) => {
    for (let columnaBloque = 0; columnaBloque < ANCHO_ARBOL; columnaBloque += 1) {
      const letra = fila[columnaBloque]
      if (letra === '.') continue

      const bloque = BLOQUES[letra]
      const centro = letra === 'L' && lucesEncendidas ? COLOR_AMARILLO : bloque.centro

      for (let dy = 0; dy < TAMANO_BLOQUE; dy += 1) {
        for (let dx = 0; dx < TAMANO_BLOQUE; dx += 1) {
          const x = ORIGEN_X + columnaBloque * TAMANO_BLOQUE + dx
          const y = ORIGEN_Y + filaBloque * TAMANO_BLOQUE + dy
          const esBorde =
            dx === 0 || dy === 0 || dx === TAMANO_BLOQUE - 1 || dy === TAMANO_BLOQUE - 1
          pixels[y * COLUMNAS + x] = esBorde ? bloque.borde : centro
        }
      }
    }
  })

  return pixels
}

function obtenerCentrosLuces() {
  const centros = []

  ARBOL.forEach((fila, filaBloque) => {
    for (let columnaBloque = 0; columnaBloque < ANCHO_ARBOL; columnaBloque += 1) {
      if (fila[columnaBloque] !== 'L') continue

      const x = ORIGEN_X + columnaBloque * TAMANO_BLOQUE + 1
      const y = ORIGEN_Y + filaBloque * TAMANO_BLOQUE + 1
      centros.push(y * COLUMNAS + x)
    }
  })

  return centros
}

export const CENTROS_LUCES = obtenerCentrosLuces()

export function cambiarLuces(pixels, encendidas) {
  const copia = [...pixels]
  const color = encendidas ? COLOR_AMARILLO : COLOR_VERDE_CLARO

  for (const indice of CENTROS_LUCES) {
    copia[indice] = color
  }

  return copia
}

export function pintarLinea(pixels, desde, hasta, color) {
  const copia = [...pixels]
  let x = desde.col
  let y = desde.fila
  const dx = Math.abs(hasta.col - x)
  const dy = -Math.abs(hasta.fila - y)
  const pasoX = x < hasta.col ? 1 : -1
  const pasoY = y < hasta.fila ? 1 : -1
  let error = dx + dy

  while (true) {
    copia[y * COLUMNAS + x] = color
    if (x === hasta.col && y === hasta.fila) break

    const errorDoble = 2 * error

    if (errorDoble >= dy) {
      error += dy
      x += pasoX
    }

    if (errorDoble <= dx) {
      error += dx
      y += pasoY
    }
  }

  return copia
}

export function rellenar(pixels, col, fila, color) {
  const inicio = fila * COLUMNAS + col
  const objetivo = pixels[inicio]
  if (objetivo === color) return pixels

  const copia = [...pixels]
  const pila = [inicio]

  while (pila.length > 0) {
    const indice = pila.pop()
    if (copia[indice] !== objetivo) continue

    copia[indice] = color
    const x = indice % COLUMNAS
    const y = Math.floor(indice / COLUMNAS)

    if (x > 0) pila.push(indice - 1)
    if (x < COLUMNAS - 1) pila.push(indice + 1)
    if (y > 0) pila.push(indice - COLUMNAS)
    if (y < FILAS - 1) pila.push(indice + COLUMNAS)
  }

  return copia
}
