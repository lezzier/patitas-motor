# Bitácora de Aprendizaje - Estructuras de Datos

## 1. Diagrama de Nodos y Flechas (Lista Enlazada Completa)

En una lista simplemente enlazada, cada nodo almacena sus propios datos (`data`) y una referencia o puntero (`next`) que apunta a la dirección de memoria del siguiente nodo. El recorrido comienza siempre desde la cabeza (`head`).

```text
[head]
  │
  ▼
┌──────────────────────────────┐         ┌──────────────────────────────┐         ┌──────────────────────────────┐
│     Nodo 1 (attention1)      │         │     Nodo 2 (attention2)      │         │     Nodo 3 (attention3)      │
├──────────────────────────────┤         ├──────────────────────────────┤         ├──────────────────────────────┤
│ data:                        │         │ data:                        │         │ data:                        │
│   date: "02/02"              │  next   │   date: "15/03"              │  next   │   date: "20/05"              │  next
│   reason: "vacunación"       │ ──────> │   reason: "control de peso"  │ ──────> │   reason: "limpieza dental"  │ ──────> null
│   veterinarian: "Dra. Ríos"  │         │   veterinarian: "Dr. Gómez"  │         │   veterinarian: "Dra. Ríos"  │
│   cost: 85000                │         │   cost: 40000                │         │   cost: 150000               │
└──────────────────────────────┘         └──────────────────────────────┘         └──────────────────────────────┘
```

---

## 2. Experimento: Pérdida Intencional de un Enlace

Para simular la pérdida de un enlace, asignamos `null` al siguiente del primer nodo:

```javascript
// Enlace original:
// attention1.next = attention2;

// Enlace perdido a propósito:
attention1.next = null;
```

### Diagrama de Nodos y Flechas con el Enlace Roto

```text
[head]
  │
  ▼
┌──────────────────────────────┐
│     Nodo 1 (attention1)      │
├──────────────────────────────┤  next
│ data: { ... , cost: 85000 }  │ ──────> null  (Fin abrupto de la lista accesible)
└──────────────────────────────┘
      x   (Enlace perdido / roto)
      │
      ▼
┌──────────────────────────────┐         ┌──────────────────────────────┐
│     Nodo 2 (attention2)      │         │     Nodo 3 (attention3)      │
├──────────────────────────────┤  next   ├──────────────────────────────┤  next
│ data: { ... , cost: 40000 }  │ ──────> │ data: { ... , cost: 150000 } │ ──────> null
└──────────────────────────────┘         └──────────────────────────────┘
[ INALCANZABLES DESDE 'head' - NODOS HUÉRFANOS EN LA LISTA ]
```

---

## 3. ¿Qué ocurre con el recorrido y los cálculos?

Al ejecutar el código con el enlace perdido (`attention1.next = null`):

### A. Recorrido de Impresión (`console.log(current.data)`)
1. Se inicializa el puntero de recorrido: `let current = head;` (apunta a `attention1`).
2. Se evalúa la condición del ciclo: `current !== null` (verdadero).
3. Se imprime la atención 1: `{ date: '02/02', reason: 'vacunación', ... }`.
4. Se avanza al siguiente nodo: `current = current.next;`.
5. Como `attention1.next` ahora es `null`, `current` pasa a valer `null`.
6. En la siguiente iteración, `current !== null` evalúa como **falso** y el bucle termina inmediatamente.
7. **Resultado:** Las atenciones 2 y 3 nunca se muestran por consola.

### B. Cálculo de la Suma de Costos (`addition`)
1. Se reinicia el recorrido: `let current1 = head;`.
2. Suma el costo de `attention1`: `addition = 0 + 85000 = 85000`.
3. Avanza con `current1 = current1.next;`, recibiendo `null`.
4. El bucle finaliza.
5. **Resultado:** La suma total impresa es `85000` en lugar de los `275000` esperados ($85\,000 + 40\,000 + 150\,000$).

# Reto 2 — Lista enlazada

## Dibujos previos a la implementación

Cada letra representa un nodo. X es el nuevo nodo y cada flecha entre nodos representa un enlace `next`.

### 1. Agregar al final de una lista vacía

```text
Antes     head → null     tail → null     size = 0
Después   head → X → null                 size = 1
                 ↑
                tail
```

Tanto `head` como `tail` pasan a apuntar a X. Su enlace `next` permanece en null.

### 2. Agregar al inicio de una lista vacía

```text
Antes     head → null     tail → null     size = 0
Después   head → X → null                 size = 1
                 ↑
                tail
```

X es el primer y último nodo. Ambas referencias apuntan a X y `X.next` queda en null.

### 3. Agregar al final con un nodo

```text
Antes     head → A → null                 size = 1
                 ↑
                tail

Después   head → A → X → null             size = 2
                     ↑
                    tail
```

`A.next` apunta a X y `tail` pasa de A a X. La cabeza sigue en A.

### 4. Agregar al inicio con un nodo

```text
Antes     head → A → null                 size = 1
                 ↑
                tail

Después   head → X → A → null             size = 2
                     ↑
                    tail
```

Primero enlazamos `X.next` con A y luego movemos `head` a X. La cola sigue en A.

### 5. Agregar al final con varios nodos

```text
Antes     head → A → B → C → null         size = 3
                         ↑
                        tail

Después   head → A → B → C → X → null     size = 4
                             ↑
                            tail
```

Usamos `tail` para conectar `C.next` con X y después movemos `tail` a X. La cabeza sigue en A.

### 6. Agregar al inicio con varios nodos

```text
Antes     head → A → B → C → null         size = 3
                         ↑
                        tail

Después   head → X → A → B → C → null     size = 4
                             ↑
                            tail
```

Enlazamos `X.next` con la cabeza anterior, A, antes de mover `head` a X. Así conservamos el resto de la cadena. La cola sigue en C.

## Complejidad temporal

Sea n la cantidad de nodos de la lista.

| Método | Tiempo | Motivo |
|---|---|---|
| `constructor()` | O(1) | Inicializa dos referencias y un contador. |
| `append(data)` | O(1) | Accede al último nodo mediante `tail` y actualiza un número fijo de referencias. |
| `prepend(data)` | O(1) | Conecta el nuevo nodo con `head` y actualiza la cabeza. |
| `traverse(callback)` | O(n) | Visita cada nodo una vez, suponiendo que cada llamada al callback cuesta O(1). |
| `toArray()` | O(n) | Recorre la lista una vez y agrega cada dato al arreglo con costo amortizado O(1). |
| `isEmpty()` | O(1) | Compara el contador con cero. |
| `getSize()` | O(1) | Devuelve el contador que se actualiza en cada inserción. |

# Reto 3 — Búsqueda, inserción y eliminación

## Dibujos previos a la eliminación

En cada dibujo, las flechas entre nodos representan enlaces `next`. Los tres ejemplos parten de la misma lista.

### 1. Eliminar la cabeza A

```text
Antes     head → A → B → C → null    tail = C    size = 3
Después   head → B → C → null        tail = C    size = 2
```

Como A no tiene anterior, movemos `head` a `A.next`. Si A fuera el único nodo, tanto `head` como `tail` quedarían en null y el tamaño sería cero.

### 2. Eliminar el nodo intermedio B

```text
Antes     head → A → B → C → null    tail = C    size = 3
Después   head → A ─────→ C → null   tail = C    size = 2
```

Con A como anterior y B como actual, asignamos `A.next = B.next`. Así C sigue siendo accesible desde la cabeza.

### 3. Eliminar la cola C

```text
Antes     head → A → B → C → null    tail = C    size = 3
Después   head → A → B → null        tail = B    size = 2
```

Asignamos `B.next = C.next`, que vale null, y movemos `tail` a B.

## Complejidad de las operaciones

Con n nodos y una condición que cuesta O(1) por dato, las tres operaciones usan O(1) de espacio auxiliar.

| Método | Mejor caso | Peor caso | Trabajo realizado |
|---|---|---|---|
| `find(condition)` | O(1) | O(n) | Devuelve el primer dato que cumple la condición o null al terminar el recorrido. |
| `insertAfter(condition, data)` | O(1) | O(n) | Busca la primera coincidencia. Una vez localizada, insertar cuesta O(1). Sin coincidencia la lista queda igual. |
| `remove(condition)` | O(1) | O(n) | Busca con anterior y actual. Una vez localizado el nodo, actualizar las referencias y el tamaño cuesta O(1). |

El mejor caso ocurre si la lista está vacía o si la cabeza cumple la condición. Si solo coincide la cola o no hay coincidencias, se revisan los n nodos.

### ¿Por qué eliminar la cola requiere recorrer la lista?

`tail` permite acceder directamente al último nodo, pero cada nodo solo guarda un enlace hacia adelante. Para eliminar C en A → B → C necesitamos encontrar B, dejar su enlace en null y convertirlo en la nueva cola. Por eso avanzamos desde `head` guardando el nodo anterior en `previous` mientras `current` avanza hasta C.

# Reto 4 — Registro clínico y reporte v0.1

## Lista enlazada frente a arreglo

Se comparan una lista simplemente enlazada con cabeza y cola y un arreglo dinámico con acceso por índice. El historial tiene n atenciones y k es una posición válida entre 1 y n. La condición de búsqueda cuesta O(1).

| Operación | Lista enlazada | Arreglo |
|---|---|---|
| Agregar al final | O(1) mediante la cola | O(1) amortizado con `push`, O(n) si hay que copiar los elementos al ampliar la capacidad |
| Agregar al inicio | O(1) al cambiar la cabeza | O(n) al desplazar los elementos con `unshift` |
| Acceder a la atención número k | O(k) desde la cabeza, O(n) en el peor caso | O(1) por acceso directo a la posición k − 1 |
| Buscar por condición | O(n) en el peor caso | O(n) en el peor caso |
| Eliminar la primera atención | O(1) al mover la cabeza | O(n) al desplazar los elementos con `shift` |

## Última vacunación

Las atenciones se cargan de la más antigua a la más reciente. Al imprimir el historial contamos las vacunaciones. Como `find` devuelve la primera coincidencia, su condición descuenta una unidad por cada vacunación y solo se cumple cuando el contador llega a cero. Si ninguna atención es una vacunación, `find` devuelve null y el reporte muestra «sin registro». Los dos recorridos cuestan O(n) en total y requieren O(1) de espacio auxiliar por historial.

# Reto 5 — Cola FIFO de recepción

## Estado de la cola

El primer turno en llegar es el primero en salir. Cada flecha entre turnos representa el enlace `next` de un nodo.

```text
Después de encolar a Lola, Toby y Mía

front → [Lola] → [Toby] → [Mía] → null
                            ↑
                           rear
size() = 3

Después de desencolar una vez, sale Lola

front → [Toby] → [Mía] → null
                   ↑
                  rear
size() = 2
```

Al salir Lola, `front` avanza a Toby y `rear` sigue apuntando a Mía. Cuando sale el último turno, ambas referencias quedan en null.

## Medición con 100.000 turnos

Ejecuté `node pruebas/cola.js` con Node.js v26.12.0. Antes de iniciar los cronómetros se crearon 100.000 objetos a partir de los cinco turnos de ejemplo. Ambas estructuras recibieron los mismos objetos en el mismo orden. Con `console.time` y `console.timeEnd` medí por separado el llenado y el vaciado completos.

| Estructura | Encolar 100.000 | Desencolar 100.000 |
|---|---:|---:|
| Cola con nodos | 30,759 ms | 5,026 ms |
| Arreglo con `push` y `shift` | 19,263 ms | 2.751 ms |

Son tiempos de una ejecución y pueden variar. El arreglo se llenó más rápido en esta prueba. La mayor diferencia apareció al vaciarlo, cuando los 100.000 llamados a `shift` tardaron 2,751 segundos.

## Complejidad por operación

Sea n la cantidad de turnos en espera.

| Operación | Cola con nodos | Arreglo |
|---|---|---|
| Encolar | O(1), enlaza el nuevo nodo desde `rear` | `push` cuesta O(1) amortizado y puede costar O(n) al ampliar la capacidad |
| Desencolar | O(1), avanza `front` y al salir el último limpia `rear` | `shift` cuesta O(n) en el modelo de arreglo contiguo porque desplaza los elementos restantes |
| Ver el frente | O(1), lee `front.data` si existe | O(1), accede a la posición 0 |
| Consultar si está vacía | O(1), compara `count` con cero | O(1), compara `length` con cero |
| Consultar el tamaño | O(1), lee `count` | O(1), lee `length` |

Vaciar la cola de nodos cuesta O(n) en total. En un arreglo contiguo, extraer siempre el primero puede requerir (n − 1) + (n − 2) + … + 1 desplazamientos, un costo total O(n²). El motor de JavaScript puede optimizar algunos desplazamientos.

# Reto 6 — Recepción con prioridad

## Cálculo manual previo a la simulación

El único consultorio queda libre cada 20 minutos mientras haya pacientes. Una urgencia espera a que termine la consulta en curso. Si alguien llega justo cuando se libera el consultorio, lo registro antes de elegir el siguiente turno. Dentro de cada cola atiendo por orden de llegada.

| Inicio | Mascota | Tipo | Llegada | Espera (min) | Motivo de la elección |
|---|---|---|---|---:|---|
| 08:00 | Toby | General | 08:00 | 0 | Es el único que ha llegado. |
| 08:20 | Luna | Urgencia | 08:10 | 10 | Tiene prioridad sobre Max y Simón. |
| 08:40 | Kira | Urgencia | 08:25 | 15 | Espera desde la consulta de Luna. Nala se suma a las generales. |
| 09:00 | Rocky | Urgencia | 09:00 | 0 | Llega justo cuando termina la consulta de Kira. |
| 09:20 | Max | General | 08:05 | 75 | Ya no hay urgencias y llegó antes que Simón y Nala. |
| 09:40 | Simón | General | 08:20 | 80 | Llegó antes que Nala. |
| 10:00 | Nala | General | 08:40 | 80 | Es la última en espera. |

La espera se calcula restando la llegada al inicio de atención. La última consulta termina a las 10:20.

- Urgencias (10 + 15 + 0) / 3 = 8,33 minutos en promedio.
- Generales (0 + 75 + 80 + 80) / 4 = 58,75 minutos en promedio.

## Comparación con el programa

Al ejecutar `node src/simulacion.js`, las siete filas coincidieron con la traza manual en mascota, tipo, llegada, inicio y espera. Los promedios fueron 8,33 minutos para urgencias y 58,75 para generales. Rocky comenzó a las 09:00 y Max a las 09:20, como se había previsto. No hubo discrepancias que corregir.

# Reto 7 — Deshacer y rehacer

Elegí reutilizar `Node` para construir una pila LIFO. El último dato apilado es el primero que sale. Tanto `push` como `pop` cambian solo el tope y el contador. Así evito el costo ocasional de ampliar un arreglo. `peek` consulta el tope y `size` e `isEmpty` leen el contador. Las cinco operaciones cuestan O(1). Restaurar una posición en el historial enlazado puede requerir O(n).

Cada acción guarda la operación, la mascota, la atención y su posición original. Al deshacer una eliminación, el editor vuelve a insertar la atención en esa posición. Al deshacer la primera alta también retira el historial si esa alta lo creó.

## Traza verificada con `node pruebas/editor.js`

Para Lola, A representa vacunación, B control de peso y C limpieza dental. En las pilas, + indica agregar y - indica eliminar. El tope está a la derecha y ∅ indica una pila vacía.

| Paso | Historial | Deshacer | Rehacer |
|---|---|---|---|
| 1. Agregar A | A | +A | ∅ |
| 2. Agregar B | A B | +A +B | ∅ |
| 3. Eliminar A | B | +A +B -A | ∅ |
| 4. Deshacer | A B | +A +B | -A |
| 5. Deshacer | A | +A | -A +B |
| 6. Rehacer | A B | +A +B | -A |
| 7. Agregar C | A B C | +A +B +C | ∅ |
| 8. Rehacer | A B C | +A +B +C | ∅ |

En el paso 5, agregar B queda encima de eliminar A en la pila de rehacer. El paso 6 recupera B. En el paso 7, agregar C descarta la eliminación pendiente de A. Por eso el último intento de rehacer conserva A, B y C y deja ambas pilas intactas.

# Reto 8 — Motor Patitas v0.2

## Estructuras y operaciones del motor

En esta tabla n representa la cantidad de elementos de la estructura recorrida. Para las búsquedas se supone una condición de costo constante.

| Estructura o componente | Principio | Uso en Patitas | Complejidad de las operaciones principales |
|---|---|---|---|
| Nodo | Enlace secuencial | Guarda un dato y la referencia al siguiente nodo | Crear, leer y cambiar el enlace O(1) |
| Lista simplemente enlazada | Secuencial | Historial de una mascota | Insertar al inicio o al final y consultar tamaño O(1). Recorrer, buscar, insertar tras una condición o eliminar por condición O(n) en el peor caso |
| Map del registro clínico | Acceso por clave | Asocia cada mascota con su lista | Consultar, crear el historial y registrar al final O(1) en promedio con una tabla hash |
| Cola | FIFO | Mantiene el orden de llegada dentro de cada tipo de turno | Encolar, desencolar, mirar el frente, consultar tamaño o vacío O(1) |
| Recepción | Prioridad entre dos colas FIFO | Elige urgencias antes que consultas generales | Registrar y llamar O(1) |
| Pila | LIFO | Guarda las acciones más recientes en el tope | Apilar, desapilar, mirar el tope, consultar tamaño o vacío O(1) |
| Editor | Dos pilas LIFO | Deshace y rehace acciones del registro | Agregar O(1) en promedio. Eliminar, deshacer o rehacer pueden costar O(n) por el recorrido del historial |
| Arreglos de la simulación | Secuencial | Conservan las llegadas ordenadas y el reporte final | Acceder por índice O(1), agregar al final O(1) amortizado y recorrer O(n) |

## Corrección del sábado

A las 08:40 se registró por error la atención de Luna en el historial de Toby. Al comparar la mascota seleccionada con el turno, el editor deshizo la última alta y registró la atención en Luna. Toby conservó su control de vacunas. La nueva alta vació la pila de rehacer.

# Reto 9 — Catálogo recursivo de servicios

## Diseño previo a la implementación

Cada llamada procesa una categoría. El caso base es implícito porque, cuando no hay subcategorías, el ciclo `for...of` no ejecuta ninguna llamada adicional.

| Función | Caso base | Reducción | Combinación |
|---|---|---|---|
| `countServices(category)` | Devuelve la cantidad de servicios propios. | Cuenta los servicios de cada subcategoría por separado. | Suma los resultados al número de servicios propios. |
| `listCatalog(category, level)` | Imprime la categoría y sus servicios con sus precios. | Lista cada subcategoría con un nivel más de sangría. | Imprime primero la categoría y sus servicios, seguidos de las ramas hijas en el orden del catálogo. |
| `depth(category)` | Una categoría sin hijas tiene profundidad 1. | Calcula la profundidad de cada subcategoría. | Suma 1 a la mayor profundidad hija, tomando 0 como máximo inicial. |

Patitas cuenta como primer nivel de categorías, aunque se imprime con sangría cero. Los servicios aparecen bajo su categoría y no añaden niveles a la profundidad.

## Pila de llamadas de `countServices` en Cirugías

El tope de la pila está a la derecha. Cada llamada mantiene su propio total.

| Paso | Pila activa | Resultado parcial |
|---|---|---|
| 1 | Cirugías | Comienza con 0 servicios propios. |
| 2 | Cirugías → Esterilización | Cuenta Gata y Perra. Sin hijas, devuelve 2. |
| 3 | Cirugías | Acumula 0 + 2 = 2. |
| 4 | Cirugías → Limpieza dental | Cuenta Con anestesia. Sin hijas, devuelve 1. |
| 5 | Cirugías | Acumula 2 + 1 = 3 y devuelve 3. |
| 6 | Vacía | Terminó el conteo de esta rama. |

## Verificación con `node src/catalogo.js`

| Catálogo | Servicios | Niveles de categorías |
|---|---:|---:|
| Original | 9 | 3 |
| Con Oftalmología dentro de Especializada | 10 | 4 |

La segunda ejecución de las mismas funciones muestra la ruta Patitas → Consultas → Especializada → Oftalmología. La nueva categoría lleva seis espacios de sangría y su servicio ocho. Usé $120.000 como precio de ejemplo para la consulta oftalmológica.

# Reto 10 — Búsqueda, rutas y paquetes

## Error de aplicar el descuento en cada llamada recursiva

El paquete de Cirugías incluye los servicios de dos subcategorías. Si cada llamada devuelve su subtotal con descuento, la categoría superior vuelve a descontar precios ya rebajados.

| Subcategoría | Suma de precios | Resultado si se descuenta antes de tiempo |
|---|---:|---:|
| Esterilización | $280.000 + $350.000 = $630.000 | $567.000 |
| Limpieza dental | $150.000 | $135.000 |
| Total recibido por Cirugías | $780.000 | $702.000 |

- Cálculo incorrecto con dos descuentos sucesivos — ($567.000 + $135.000) × 0,90 = $631.800.
- Cálculo correcto con un único descuento — ($630.000 + $150.000) × 0,90 = $702.000.

El error reduce el cobro en $70.200. Dos descuentos del 10 % dejan el precio en el 81 % del original, equivalente a descontar el 19 %. En ramas más profundas el error se acumularía aún más.

Para evitarlo, `sumPrices` suma los precios completos de todas las ramas. Solo `packagePrice` multiplica el total por 0,90.

## Verificación

Con `node pruebas/catalogo.js` comprobé la ruta Patitas › Cirugías › Esterilización › Gata, el retorno temprano y la ausencia de Peluquería. En el catálogo original, el rango inclusivo de $80.000 a $150.000 contiene Consulta a domicilio, Dermatología, Cardiología, Con anestesia y Triple felina. Una categoría vacía devuelve null al buscar el servicio o su ruta, 0 para el paquete y un arreglo vacío para el rango.

# Reto 11 — Recursión sobre historiales

## Cómo se imprime al revés

Cada llamada de `printReverse()` conserva el nodo actual mientras procesa el siguiente. Al llegar a null termina el descenso. Como la impresión ocurre después de la llamada recursiva, la última llamada pendiente imprime primero. La pila de llamadas funciona en orden LIFO.

```text
Lola, descenso    02/02 → 15/03 → 20/05 → null
Lola, impresión   20/05 → 15/03 → 02/02
```

El método conserva los enlaces y no crea arreglos ni pilas explícitas. Sí consume espacio en la pila de llamadas. El arreglo invertido se usa únicamente como referencia en la prueba.

## Comparación con los mismos datos

Ejecuté `node pruebas/listaRecursiva.js` con los historiales de `src/reporte.js`. Las versiones coincidieron en tamaño, costo, primera coincidencia de búsqueda y orden de impresión.

| Historial | Tamaño | Costo | Fechas impresas de la más reciente a la más antigua |
|---|---:|---:|---|
| Lola | 3 | $275.000 | 20/05, 15/03, 02/02 |
| Toby | 3 | $265.000 | 05/04, 12/01, 10/01 |
| Mía | 2 | $280.000 | 25/02, 18/02 |
| Lista vacía | 0 | $0 | Ninguna |

Comparé las búsquedas por vacunación anual, por la Dra. Ríos, por costo cero y por un motivo inexistente. En cada caso ambos métodos devolvieron el mismo objeto o null.

## Prueba con 100.000 nodos

En Node.js v26.12.0, con la configuración predeterminada, generé 100.000 atenciones y ejecuté ambos conteos sobre la misma lista.

```text
Conteo iterativo: 100000
Conteo recursivo: RangeError: Maximum call stack size exceeded
```

El recorrido iterativo mantiene un contador y una referencia al nodo actual. En cambio, en `1 + count(node.next)` cada llamada espera el resultado de la siguiente antes de sumar 1. La pila necesita O(n) de memoria auxiliar y alcanzó su límite antes de llegar a null. Los 100.000 nodos son el tamaño ensayado. El límite exacto depende del entorno y del tamaño de cada llamada.

## Complejidad y decisiones para el motor

Se compara el peor caso para n atenciones con costo constante por condición y por impresión individual. La memoria auxiliar excluye los nodos ya almacenados.

| Operación | Tiempo iterativo | Memoria iterativa | Tiempo recursivo | Memoria recursiva |
|---|---|---|---|---|
| Contar recorriendo los nodos | O(n) | O(1) | O(n) | O(n) |
| Sumar costos | O(n) | O(1) | O(n) | O(n) |
| Buscar la primera coincidencia | O(n) | O(1) | O(n) | O(n) |
| Imprimir al revés | O(n) | O(n) con copia invertida | O(n) | O(n) en la pila de llamadas |

- **Tamaño.** Mantengo `getSize()` como método oficial. Lee el contador actualizado en cada inserción y eliminación en O(1) de tiempo y memoria. El recorrido iterativo de la tabla sirve para verificar ese contador.
- **Costo.** Mantengo la suma iterativa con `traverse()` del reporte. Acumula el costo mientras muestra las atenciones y usa memoria auxiliar constante.
- **Búsqueda.** Mantengo `find()` iterativo. Ambas versiones terminan en la primera coincidencia, pero la iterativa puede llegar al final sin acumular llamadas.
- **Impresión inversa.** Adopto `printReverse()` recursivo para historiales cortos porque conserva los enlaces sin crear una copia explícita. Para historiales grandes evitaría esta versión por el riesgo de desbordamiento. La alternativa iterativa de la prueba requiere una copia de O(n) y queda fuera de la restricción del método solicitado.

# Reto 12 — Cierre de Motor Patitas v1.0

## De los nodos a la demostración

| MiniReto | Qué construí | Estructura elegida y motivo |
|---|---|---|
| 1. La consulta cero | Enlacé tres atenciones y recorrí la cadena. | Un nodo guarda el dato y el enlace. Cortar ese enlace muestra por qué se pierde acceso al resto. |
| 2. Historial clínico | Implementé inserciones en ambos extremos y recorridos. | La lista enlazada con cabeza y cola permite insertar al inicio y al final en O(1). |
| 3. Correcciones | Añadí búsqueda, inserción intermedia y eliminación. | Mantener el nodo anterior y el actual permite reconectar la cadena sin perder la siguiente atención. |
| 4. Motor v0.1 | Agrupé historiales y calculé costos y vacunaciones. | Un Map permite localizar por nombre la lista independiente de cada mascota. |
| 5. Sala de espera | Registré turnos y medí el costo de retirar 100.000 elementos. | Una cola FIFO con frente y final respeta la llegada y evita desplazar elementos. |
| 6. Urgencias | Simulé un consultorio y calculé los tiempos de espera. | Dos colas separan prioridades y conservan el orden dentro de cada grupo. |
| 7. Deshacer y rehacer | Guardé las acciones y las posiciones originales. | Dos pilas LIFO recuperan la operación más reciente en cada dirección. |
| 8. Motor v0.2 | Conecté recepción, editor e historiales y corregí el registro de Luna. | Las colas eligen al paciente, las listas conservan su historial y las pilas revierten errores. |
| 9. Catálogo | Conté y listé servicios y calculé niveles. | Las categorías anidadas forman un árbol que la recursión recorre sin fijar la profundidad. |
| 10. Facturación | Busqué rutas, filtré precios y calculé paquetes. | Un arreglo conserva la ruta y la suma recursiva combina ramas antes del único descuento. |
| 11. Historial recursivo | Comparé recorridos y reproduje el desbordamiento. | Elegí el contador para tamaño y recorridos iterativos para costos y búsqueda. La pila de llamadas permite imprimir al revés historiales cortos. |
| 12. Motor v1.0 | Integré la demostración, reorganicé los módulos y reuní las pruebas. | El mismo registro enlaza los turnos atendidos con las acciones del editor y los historiales finales. El catálogo aporta la ruta y el precio del paquete. |

En la demostración final, la consulta de Nala se registra dos veces. Al eliminar la copia queda una atención, al deshacer vuelven a aparecer dos y al rehacer queda una. Los siete historiales finales conservan una consulta cada uno. La ruta de Gata termina en Esterilización › Gata y el paquete de Cirugías cuesta $702.000.

Desde v1.0 el comando para ejecutar el catálogo del reto 9 es `node src/dominio/catalogo.js`.
