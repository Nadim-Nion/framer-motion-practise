[⬅️ Back to README](./README.md)

# 🎬 Framer Motion with React — Learning Journal

> **Learning Resource:** [Framer Motion Tutorial – Master React Animations (Sheryians Coding School)](https://www.youtube.com/watch?v=JALCoY9MQg8&list=PLdj4o0sjyU_8&index=3&t=18s)  
> **Video Progress:** 00:18 – 23:46  
> **Technology:** React.js, Framer Motion  
> **Learning Period:** 21 December 2026 – Present

---

## 📅 Day 01 — 21 December 2026

### 📚 Topics Covered

1. `animate` prop
2. Animation values:
   - `x` — Horizontal movement.
   - `y` — Vertical movement.
   - `rotate` — Rotation of an element.

### 1. Animate Prop

The `animate` prop defines the target state of a component. Framer Motion automatically animates the component from its current state to the specified values.

**Example:**

```jsx
import { motion } from "framer-motion";

const App = () => {
  return (
    <motion.div className="box" animate={{ x: 500, y: 200, rotate: 45 }}>
      Hello Motion!
    </motion.div>
  );
};

export default App;
```

### 2. Animation Values

| Property | Description                               |
| -------- | ----------------------------------------- |
| `x`      | Moves an element horizontally.            |
| `y`      | Moves an element vertically.              |
| `rotate` | Rotates an element by a specified degree. |

**Key Takeaway:** The `animate` prop allows us to create animations declaratively without manually manipulating DOM elements.

---

## 📅 Day 02 — 23 December 2026

### 📚 Topics Covered

1. `transition` prop
2. Transition properties:
   - `duration`
   - `delay`
   - `repeat`
   - `ease` (timing function)
3. `initial` prop
4. Keyframes

### 1. Transition Prop

The `transition` prop controls how an animation behaves, including its speed, delay, repetition, and easing.

**Example:**

```jsx
<motion.div
  className="box"
  animate={{ x: 500, rotate: 360 }}
  transition={{
    duration: 3,
    delay: 1,
    repeat: Infinity,
    ease: "easeInOut",
  }}
/>
```

### 2. Transition Properties

| Property   | Description                                                                             |
| ---------- | --------------------------------------------------------------------------------------- |
| `duration` | Determines how long an animation takes (in seconds).                                    |
| `delay`    | Specifies how long to wait before starting an animation.                                |
| `repeat`   | Determines how many times an animation repeats. `Infinity` means continuous repetition. |
| `ease`     | Controls the acceleration and deceleration of an animation.                             |

**Common Easing Functions:**

- `linear` — Constant speed.
- `easeIn` — Starts slowly and accelerates.
- `easeOut` — Starts quickly and slows down.
- `easeInOut` — Starts slowly, accelerates, and slows down again.
- `anticipate` — Adds an anticipatory movement before the main animation.

### 3. Initial Prop

The `initial` prop defines the starting state of an animated component before it transitions to the target state defined by `animate`.

**Example:**

```jsx
<motion.div
  className="box"
  initial={{ x: 200, opacity: 0 }}
  animate={{ x: 0, opacity: 1 }}
  transition={{ duration: 2 }}
>
  Welcome!
</motion.div>
```

**How it works:**

1. The element initially appears 200px to the right with zero opacity.
2. The animation starts.
3. The element moves to its original position.
4. Its opacity gradually increases to 1.

### 4. Keyframes

Keyframes allow us to define multiple animation states in an array. The element transitions through these values sequentially.

**Example:**

```jsx
<motion.div
  className="box"
  animate={{
    x: [0, 200, 400, 200, 0],
    rotate: [0, 90, 180, 270, 360],
  }}
  transition={{
    duration: 4,
    repeat: Infinity,
    ease: "easeInOut",
  }}
/>
```

**How it works:**

- `x: [0, 200, 400, 200, 0]` — Moves the element through multiple horizontal positions.
- `rotate: [0, 90, 180, 270, 360]` — Rotates the element through multiple angles.
- `duration: 4` — Controls the animation duration.
- `repeat: Infinity` — Repeats the animation continuously.

**Key Takeaway:** Keyframes provide greater control over animations by allowing multiple intermediate states instead of animating directly from one state to another.

---

## 📊 Learning Progress Summary

| Date       | Topics                                                        | Status       |
| ---------- | ------------------------------------------------------------- | ------------ |
| 21/12/2026 | Animate, x, y, rotate                                         | ✅ Completed |
| 23/12/2026 | Transition, duration, delay, repeat, ease, initial, keyframes | ✅ Completed |

---

## 💡 Important Lessons Learned

1. `animate` defines the target animation state.
2. `initial` defines the starting animation state.
3. `transition` controls animation behaviour.
4. `x`, `y`, and `rotate` are useful transformation properties.
5. Keyframes allow multiple animation states to be defined using arrays.
6. Framer Motion makes animations easier to implement using React components.

---

## 🔗 Useful References

- [Motion for React — Official Documentation](https://motion.dev/docs/react)
- [React Animation Documentation](https://motion.dev/docs/react-animation)
- [Framer Motion Tutorial — YouTube](https://www.youtube.com/watch?v=JALCoY9MQg8&list=PLdj4o0sjyU_8&index=3&t=18s)

---

## 🎯 Next Learning Goal

Continue exploring Framer Motion and practise implementing the concepts learned so far in small React projects.

**Learning principle:** Don't just watch the tutorials. Rebuild every animation from scratch, experiment with different values, and understand why each property is used.
