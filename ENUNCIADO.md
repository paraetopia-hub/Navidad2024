# NAVIDAD 2024. Paint de píxeles con React

## Tecnologías y organización

- Crea el proyecto con Vite y la plantilla React en JavaScript. No uses TypeScript.
- Las dependencias del proyecto son las de la plantilla (`react`, `react-dom`, `vite` y `@vitejs/plugin-react`). No instales librerías de componentes, de estado ni de dibujo.
- Todo el código de la aplicación debe estar dentro de `src`.
- Separa la interfaz en componentes con nombres sencillos. Una organización posible sería:

```text
src/
  App.jsx
  App.css
  index.css
  datos.js
  pixel.js
  BarraHerramientas.jsx
  Lienzo.jsx
  PaletaColores.jsx
```

`App.jsx` guarda el estado principal y pasa datos y funciones a los componentes hijos mediante props. Los componentes hijos no modifican los datos directamente: llaman a las funciones que reciben del padre.

## Requisitos funcionales

### 1. Lienzo de píxeles

- Usa un elemento `<canvas>` de 24 columnas y 40 filas. Los atributos `width` y `height` del canvas deben ser `24` y `40`.
- Cada celda del canvas representa un píxel lógico. El estado `pixels` es un array de `24 * 40 = 960` elementos. Un valor `null` significa píxel vacío y se dibuja en blanco.
- Muestra el canvas ampliado con CSS, con un ancho máximo de 384 px y proporción 24:40. Aplica `image-rendering: pixelated` para que los píxeles no se vean borrosos.
- Dibuja el fondo blanco y después cada píxel con `fillRect(columna, fila, 1, 1)`. El redibujado se hace dentro de un `useEffect` que depende de `pixels`.
- Superpón una cuadrícula discreta de 1 px para que se distingan las celdas. La cuadrícula es una ayuda de edición, no parte del dibujo.
- El canvas debe poder usarse con ratón, dedo y lápiz mediante eventos de puntero. Mientras se arrastra con el lápiz o el borrador, pinta también las celdas intermedias para que no queden huecos.

### 2. Herramientas

La barra de herramientas incluye estos controles:

- `Lápiz`: pinta el píxel pulsado con el color actual.
- `Borrador`: deja el píxel pulsado vacío (`null`).
- `Rellenar`: rellena con el color actual la zona conectada de píxeles que tienen el mismo color que el píxel pulsado. Usa una pila y cuatro vecinos (arriba, abajo, izquierda y derecha). Si el color de destino ya es el color actual, no se cambia nada.
- `Borrar todo`: deja el lienzo vacío, oculta el botón de luces y actualiza el mensaje de estado.

La herramienta activa debe verse claramente. Si usas botones, marca el estado con `aria-pressed`.

Todas las actualizaciones de `pixels` son inmutables: crea una copia del array antes de modificarlo. En arrastres y rellenos usa la forma funcional `setPixels((anteriores) => ...)` para trabajar siempre con el estado más reciente.

![Interfaz de Paint de Píxeles con la barra de herramientas y el lienzo vacío](capturas/herramientas.png)

### 3. Paleta de colores

- Muestra los 16 colores definidos en `src/datos.js`.
- Cada color es un `input` de tipo `radio` con el mismo atributo `name`, para que el navegador gestione la selección y las flechas del teclado.
- El color seleccionado debe tener una marca visual que no dependa solo del color, por ejemplo un contorno doble.
- Junto a la paleta muestra el texto `Color actual`, una vista previa del color y su nombre.
- Al cambiar de color, el estado `color` se actualiza y el siguiente trazo usa el color nuevo.

### 4. Árbol de Navidad automático

El botón `Pintar árbol` sustituye el contenido del lienzo por el árbol de la imagen de referencia.

El árbol se define con la matriz `ARBOL` de `src/datos.js`. Tiene 12 filas y 6 columnas de bloques. Cada carácter representa un bloque de 3x3 píxeles:

- `.` deja el bloque vacío.
- `V` es un bloque verde sin luz.
- `L` es un bloque verde con luz.
- `T` es un bloque de tronco.
- `B` es un bloque de base.

Cada bloque de 3x3 se pinta con un borde de un color y el píxel central de otro:

| Bloque | Borde | Centro |
| --- | --- | --- |
| `V` | `#4c9a5a` | `#9be39b` |
| `L` encendida | `#4c9a5a` | `#ffd84d` |
| `L` apagada | `#4c9a5a` | `#9be39b` |
| `T` | `#8a5a4a` | `#ead5cc` |
| `B` | `#111111` | `#3a3a3a` |

El árbol ocupa 18 píxeles de ancho y 36 de alto. Para centrarlo en el lienzo de 24x40, empieza en la columna `3` y en la fila `2`. El patrón tiene 10 bloques `L`: uno en la copa, otro en la segunda fila, otro en la tercera, dos en la cuarta, dos en la quinta y tres en la base de la copa.

![Interfaz de Paint de Píxeles con el árbol de Navidad pintado y las luces encendidas](capturas/arbol-navidad.png)

### 5. Luces

Cuando el árbol esté pintado, muestra el botón `Apagar luces`.

- Al pulsarlo, cambia solo el píxel central de los 10 bloques `L` de amarillo a verde claro. El texto del botón pasa a ser `Encender luces`.
- Al pulsar `Encender luces`, los centros vuelven a amarillo y el texto vuelve a `Apagar luces`.
- Si se borra el lienzo con `Borrar todo`, el botón de luces desaparece hasta que se vuelva a pintar el árbol.
- El estado `lucesEncendidas` y el estado `pixels` deben mantenerse sincronizados.

![Interfaz de Paint de Píxeles con el árbol de Navidad pintado y las luces apagadas](capturas/arbol-navidad-luces.png)

### 6. Interfaz

La aplicación debe recordar al Paint clásico de Windows:

- Fondo de escritorio verde azulado `#007a7a`.
- Ventana gris `#c0c0c0` con borde negro de 2 px.
- Barra de título azul marino `#000080` con el texto `Paint de Píxeles` en blanco y un pequeño icono de árbol hecho con píxeles.
- Botones con bisel claro arriba a la izquierda y oscuro abajo a la derecha. Al pulsarlos, el bisel se invierte.
- El botón `Pintar árbol` usa un fondo amarillo pálido `#ffe98a`, texto verde oscuro `#14532d` y borde verde oscuro.
- Encima del lienzo debe aparecer el texto `Feliz Navidad 2024` en rojo `#8f1418`, con una fuente manuscrita o de tarjeta navideña y tamaño entre 1.5rem y 2rem.
- Debajo del lienzo hay un texto de ayuda visible y un mensaje de estado que anuncia la última acción: `Lienzo vacío...`, `Árbol de Navidad pintado.`, `Luces apagadas.`, `Lienzo borrado.`, etc.
- La barra de herramientas agrupa los controles y usa `role="toolbar"` con un nombre accesible. Los grupos de controles usan `role="group"` y un separador con `role="separator"`.

### 7. Accesibilidad y pantallas pequeñas

- Usa botones nativos para las acciones y controles nativos para el color. No uses `div` o `span` con `onClick` como botones.
- Todos los controles tienen nombre accesible. Las acciones que no tienen texto visible necesitan `aria-label`.
- El foco debe ser visible en todos los controles con `:focus-visible` y un contorno de alto contraste.
- El texto normal debe cumplir el contraste mínimo de 4.5:1 y el texto grande 3:1.
- Añade `cursor: pointer` a los elementos interactivos en la capa base de CSS.
- El canvas recibe el foco con `tabIndex={0}` y tiene una descripción con `aria-describedby` que enlaza con la ayuda visible.
- En pantallas pequeñas, la barra de herramientas se reorganiza en filas, los botones miden al menos 44 px de alto y las muestras de color al menos 44x44 px. La página no puede tener desplazamiento horizontal entre 320 px y 1280 px de ancho.
- No uses animaciones permanentes. Los cambios de estado pueden tener transiciones cortas solo si respetan `prefers-reduced-motion: reduce`.

## Requisitos técnicos de React

- Usa componentes funcionales y `export default`.
- Usa `useState` para `pixels`, `herramienta`, `color`, `mensaje`, `arbolPintado` y `lucesEncendidas`.
- Usa `useEffect` para redibujar el canvas cuando cambie `pixels`.
- Pasa funciones del padre a los hijos como props: elegir herramienta, elegir color, limpiar, pintar árbol, cambiar luces y actualizar píxeles.
- Usa `map` con `key` para pintar la paleta de colores y las filas del árbol.
- Aplica estilos con `className` y archivos CSS importados.

## Punto de partida

Crea el proyecto y arranca el servidor:

```powershell
npm create vite@latest navidad-pixel
cd navidad-pixel
npm install
npm run dev
```

Elige React y la variante JavaScript. Después sustituye el contenido de `src/App.jsx` y crea `src/datos.js` con esta base.

`src/datos.js`:

```js
export const COLUMNAS = 24
export const FILAS = 40

export const COLORES = [
  { nombre: 'Negro', valor: '#111111' },
  { nombre: 'Carbón', valor: '#3a3a3a' },
  { nombre: 'Gris', valor: '#8d8d8d' },
  { nombre: 'Blanco', valor: '#ffffff' },
  { nombre: 'Rojo', valor: '#c92a2a' },
  { nombre: 'Naranja', valor: '#e8590c' },
  { nombre: 'Amarillo', valor: '#ffd84d' },
  { nombre: 'Crema', valor: '#fff0b3' },
  { nombre: 'Verde claro', valor: '#9be39b' },
  { nombre: 'Verde', valor: '#4c9a5a' },
  { nombre: 'Verde oscuro', valor: '#1f5130' },
  { nombre: 'Marrón', valor: '#8a5a4a' },
  { nombre: 'Beige', valor: '#ead5cc' },
  { nombre: 'Azul', valor: '#1c7ed6' },
  { nombre: 'Rosa', valor: '#e64980' },
  { nombre: 'Morado', valor: '#7048e8' },
]

// Cada letra representa un bloque de 3x3 píxeles.
// L = luz, V = verde, T = tronco, B = base.
export const ARBOL = [
  '...L..',
  '..LV..',
  '..VLV.',
  '.VLVL.',
  'VLVLV.',
  'LVLVLV',
  '..TT..',
  '..TT..',
  '..TT..',
  '..TT..',
  '.BBBB.',
  '.BBBB.',
]
```

`src/App.jsx`:

```jsx
import { useState } from 'react'
import { COLUMNAS, FILAS, COLORES } from './datos'
import './App.css'

function App() {
  const [pixels, setPixels] = useState(() => Array(COLUMNAS * FILAS).fill(null))
  const [herramienta, setHerramienta] = useState('lapiz')
  const [color, setColor] = useState(COLORES[0].valor)

  return (
    <div className="pagina">
      <main className="ventana">
        <h1>Paint de Píxeles</h1>
        <p>Herramienta: {herramienta}</p>
        <p>Color: {color}</p>
        <p>Píxeles: {pixels.length}</p>
      </main>
    </div>
  )
}

export default App
```

Dos ideas que ayudan con el lienzo:

- El índice de un píxel en el array es `fila * COLUMNAS + columna`.
- Para obtener la celda a partir del puntero, resta la posición izquierda y superior del canvas al `clientX` y `clientY`, divide entre el ancho y el alto que ocupa el canvas en pantalla y multiplica por `COLUMNAS` y `FILAS`.

## Funcionalidades opcionales

- Dibujo con teclado: flechas para mover un cursor visible por el lienzo y `Enter` o `Espacio` para aplicar la herramienta activa.
- Navegación de la barra de herramientas con flechas usando `focusgroup="toolbar wrap"` y un fallback de tabindex móvil para navegadores en el que no se permita.
- Interpolación de línea entre dos posiciones del puntero para que el trazo sea continuo aunque el ratón se mueva rápido.

## Entrega

Entrega la carpeta del proyecto o un repositorio con `package.json`, `package-lock.json`, `index.html`, `vite.config.js` y la carpeta `src`. No incluyas `node_modules` ni `dist`.

Antes de entregar, comprueba que:

- `npm install` funciona desde una copia limpia del proyecto.
- `npm run dev` abre la aplicación y permite usar todas las herramientas.
- `npm run build` termina sin errores.
- El botón `Pintar árbol` dibuja el árbol completo y el botón de luces cambia los 10 centros amarillos.
- Que se pueda pintar, borrar, rellenar y limpiar sin que haya errores en consola.
- La interfaz no se desborda en una pantalla de 375 px de ancho.
- Los archivos JSX no contienen librerías externas ni imágenes para representar el árbol: el árbol se construye píxel a píxel desde `ARBOL`.
