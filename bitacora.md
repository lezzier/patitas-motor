# Bitácora de Aprendizaje - Estructuras de Datos

## 1. Diagrama de Nodos y Flechas (Lista Enlazada Completa)

En una lista simplemente enlazada, cada nodo almacena sus propios datos (`fact`) y una referencia o puntero (`next`) que apunta a la dirección de memoria del siguiente nodo. El recorrido comienza siempre desde la cabeza (`head`).

```text
[head]
  │
  ▼
┌──────────────────────────────┐         ┌──────────────────────────────┐         ┌──────────────────────────────┐
│     Nodo 1 (attention1)      │         │     Nodo 2 (attention2)      │         │     Nodo 3 (attention3)      │
├──────────────────────────────┤         ├──────────────────────────────┤         ├──────────────────────────────┤
│ fact:                        │         │ fact:                        │         │ fact:                        │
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
│ fact: { ... , cost: 85000 }  │ ──────> null  (Fin abrupto de la lista accesible)
└──────────────────────────────┘
      x   (Enlace perdido / roto)
      │
      ▼
┌──────────────────────────────┐         ┌──────────────────────────────┐
│     Nodo 2 (attention2)      │         │     Nodo 3 (attention3)      │
├──────────────────────────────┤  next   ├──────────────────────────────┤  next
│ fact: { ... , cost: 40000 }  │ ──────> │ fact: { ... , cost: 150000 } │ ──────> null
└──────────────────────────────┘         └──────────────────────────────┘
[ INALCANZABLES DESDE 'head' - NODOS HUÉRFANOS EN LA LISTA ]
```

---

## 3. ¿Qué ocurre con el recorrido y los cálculos?

Al ejecutar el código con el enlace perdido (`attention1.next = null`):

### A. Recorrido de Impresión (`console.log(current.fact)`)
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

