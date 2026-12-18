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
