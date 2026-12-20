import { COLORES } from './datos'

function PaletaColores({ color, onColor }) {
  const opcionActual = COLORES.find((opcion) => opcion.valor === color)

  return (
    <fieldset className="paleta">
      <legend>Colores</legend>
      <div className="contenido-paleta">
        <div className="muestras">
          {COLORES.map((opcion) => (
            <input
              key={opcion.valor}
              type="radio"
              name="color"
              className="muestra"
              value={opcion.valor}
              checked={color === opcion.valor}
              aria-label={opcion.nombre}
              title={opcion.nombre}
              style={{ backgroundColor: opcion.valor }}
              onChange={() => onColor(opcion)}
            />
          ))}
        </div>
        <p className="color-actual">
          <span>Color actual</span>
          <span
            className="vista-color"
            style={{ backgroundColor: color }}
            aria-hidden="true"
          />
          <strong>{opcionActual.nombre}</strong>
        </p>
      </div>
    </fieldset>
  )
}

export default PaletaColores
