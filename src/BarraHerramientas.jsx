import { HERRAMIENTAS } from './datos'

function BarraHerramientas({
  herramienta,
  onHerramienta,
  onLimpiar,
  onPintarArbol,
  arbolPintado,
  lucesEncendidas,
  onCambiarLuces,
}) {
  return (
    <div
      className="barra-herramientas"
      role="toolbar"
      aria-label="Herramientas de dibujo"
      aria-controls="lienzo"
      focusgroup="toolbar wrap"
    >
      <div className="grupo" role="group" aria-label="Herramientas de pintura">
        {HERRAMIENTAS.map((opcion) => (
          <button
            key={opcion.id}
            type="button"
            className="boton"
            aria-pressed={herramienta === opcion.id}
            onClick={() => onHerramienta(opcion)}
          >
            {opcion.nombre}
          </button>
        ))}
      </div>

      <span className="separador" role="separator" aria-orientation="vertical" />

      <div className="grupo" role="group" aria-label="Acciones del lienzo">
        <button type="button" className="boton" onClick={onLimpiar}>
          Borrar todo
        </button>
        <button type="button" className="boton boton-arbol" onClick={onPintarArbol}>
          Pintar árbol
        </button>
        {arbolPintado && (
          <button type="button" className="boton" onClick={onCambiarLuces}>
            {lucesEncendidas ? 'Apagar luces' : 'Encender luces'}
          </button>
        )}
      </div>
    </div>
  )
}

export default BarraHerramientas
