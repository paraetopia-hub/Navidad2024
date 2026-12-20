import { useState } from 'react'
import BarraHerramientas from './BarraHerramientas'
import Lienzo from './Lienzo'
import PaletaColores from './PaletaColores'
import {
  ARBOL,
  COLOR_AMARILLO,
  COLOR_BEIGE,
  COLOR_CARBON,
  COLOR_NEGRO,
  COLOR_VERDE_CLARO,
  HERRAMIENTAS,
} from './datos'
import { cambiarLuces, crearArbol, crearVacio } from './pixel'
import './App.css'

const COLOR_ICONO = {
  L: COLOR_AMARILLO,
  V: COLOR_VERDE_CLARO,
  T: COLOR_BEIGE,
  B: COLOR_CARBON,
}

function IconoArbol() {
  return (
    <svg
      className="icono-arbol"
      viewBox={`0 0 ${ARBOL[0].length} ${ARBOL.length}`}
      width="12"
      height="24"
      shapeRendering="crispEdges"
      aria-hidden="true"
    >
      {ARBOL.map((fila, y) =>
        fila.split('').map((letra, x) => {
          if (letra === '.') return null

          return (
            <rect
              key={`${x}-${y}`}
              x={x}
              y={y}
              width="1"
              height="1"
              fill={COLOR_ICONO[letra]}
            />
          )
        }),
      )}
    </svg>
  )
}

function App() {
  const [pixels, setPixels] = useState(crearVacio)
  const [herramienta, setHerramienta] = useState(HERRAMIENTAS[0].id)
  const [color, setColor] = useState(COLOR_NEGRO)
  const [mensaje, setMensaje] = useState('Lienzo vacío. Elige una herramienta y empieza a pintar.')
  const [arbolPintado, setArbolPintado] = useState(false)
  const [lucesEncendidas, setLucesEncendidas] = useState(true)

  function elegirHerramienta(opcion) {
    setHerramienta(opcion.id)
    setMensaje(`Herramienta seleccionada: ${opcion.nombre}.`)
  }

  function elegirColor(opcion) {
    setColor(opcion.valor)
    setMensaje(`Color seleccionado: ${opcion.nombre}.`)
  }

  function limpiarLienzo() {
    setPixels(crearVacio())
    setArbolPintado(false)
    setLucesEncendidas(true)
    setMensaje('Lienzo borrado.')
  }

  function pintarArbol() {
    setPixels(crearArbol(true))
    setArbolPintado(true)
    setLucesEncendidas(true)
    setMensaje('Árbol de Navidad pintado.')
  }

  function alternarLuces() {
    const encendidas = !lucesEncendidas
    setPixels((anteriores) => cambiarLuces(anteriores, encendidas))
    setLucesEncendidas(encendidas)
    setMensaje(encendidas ? 'Luces encendidas.' : 'Luces apagadas.')
  }

  return (
    <div className="pagina">
      <div className="ventana">
        <header className="barra-titulo">
          <IconoArbol />
          <h1>Paint de Píxeles</h1>
        </header>

        <BarraHerramientas
          herramienta={herramienta}
          onHerramienta={elegirHerramienta}
          onLimpiar={limpiarLienzo}
          onPintarArbol={pintarArbol}
          arbolPintado={arbolPintado}
          lucesEncendidas={lucesEncendidas}
          onCambiarLuces={alternarLuces}
        />

        <main className="taller">
          <p className="saludo">Feliz Navidad 2024</p>
          <Lienzo
            pixels={pixels}
            herramienta={herramienta}
            color={color}
            onPixels={setPixels}
            onMensaje={setMensaje}
          />
          <p id="ayuda-lienzo" className="ayuda">
            Pinta con el ratón o el dedo. Con el teclado, mueve el cursor con las flechas y
            pulsa Enter o Espacio.
          </p>
        </main>

        <footer className="pie">
          <PaletaColores color={color} onColor={elegirColor} />
          <p className="estado" role="status">
            {mensaje}
          </p>
        </footer>
      </div>
    </div>
  )
}

export default App
