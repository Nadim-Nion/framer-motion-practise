[⬅️ Back to README](./README.md)

# 🎬 Framer Motion with React — Learning Journal

> **Learning Resource:** [Framer Motion Tutorial – Master React Animations (Sheryians Coding School)](https://www.youtube.com/watch?v=JALCoY9MQg8&list=PLdj4o0sjyU_8&index=3&t=18s)  
> **Video Progress:** 00:00 – 01:11:47 (Completed)  
> **Technology:** React.js, Motion for React  
> **Learning Period:** 21 December 2026 – 31 December 2026  
> **Study Days:** 4 Days

---

## 📅 Day 01 — 21 December 2026

### 📚 Topics Covered

1. `animate` prop
2. Animation values:
   - `x` — Horizontal movement.
   - `y` — Vertical movement.
   - `rotate` — Rotation of an element.

### 1. Animate Prop

The `animate` prop defines the target state of a component. Motion automatically animates the component from its current state to the specified values.

**Example:**

```jsx
import { motion } from "motion/react";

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

## 📅 Day 03 — 30 December 2026

### 📚 Topics Covered

1. Hover animation (`whileHover`)
2. Tap animation (`whileTap`)
3. Drag animation (`drag`)
4. Drag state animation (`whileDrag`)
5. Drag constraints (`dragConstraints`)
6. Drag direction locking (`dragDirectionLock`)

### 1. Hover Animation — `whileHover`

The `whileHover` prop defines an animation that runs when the user moves the mouse pointer over an element.

**Example:**

```jsx
<motion.div
  className="box"
  whileHover={{
    scale: 1.2,
    rotate: 10,
  }}
/>
```

**How it works:**

- When the mouse enters the element, its size increases.
- The element also rotates slightly.
- When the mouse leaves, it returns to its normal state.

### 2. Tap Animation — `whileTap`

The `whileTap` prop defines an animation that runs while the user presses or clicks an element.

**Example:**

```jsx
<motion.div
  className="box"
  whileTap={{
    scale: 0.8,
    rotate: -10,
  }}
/>
```

**How it works:**

- When the user presses the element, it becomes smaller.
- When the user releases it, the element returns to its original state.

### 3. Drag Animation — `drag`

The `drag` prop allows users to move an element by dragging it with a pointer.

**Example:**

```jsx
<motion.div className="box" drag />
```

**Available drag directions:**

| Value  | Description                                  |
| ------ | -------------------------------------------- |
| `true` | Allows dragging horizontally and vertically. |
| `"x"`  | Allows horizontal dragging only.             |
| `"y"`  | Allows vertical dragging only.               |

### 4. Drag State Animation — `whileDrag`

The `whileDrag` prop defines how an element should look while the user is dragging it.

**Example:**

```jsx
<motion.div
  className="box"
  drag
  whileDrag={{
    scale: 1.2,
    backgroundColor: "red",
  }}
/>
```

**How it works:**

- The element becomes larger while dragging.
- Its background colour changes.
- When dragging stops, it returns to its normal appearance.

### 5. Drag Constraints — `dragConstraints`

The `dragConstraints` prop restricts how far an element can move while being dragged.

**Example:**

```jsx
<motion.div className="container">
  <motion.div
    className="box"
    drag
    dragConstraints={{
      top: -100,
      right: 100,
      bottom: 100,
      left: -100,
    }}
  />
</motion.div>
```

**How it works:**

- `top` — Maximum upward movement.
- `right` — Maximum rightward movement.
- `bottom` — Maximum downward movement.
- `left` — Maximum leftward movement.

These values define the allowed movement boundaries relative to the element's starting position.

### 6. Drag Direction Lock — `dragDirectionLock`

The `dragDirectionLock` prop allows the drag interaction to lock onto one direction (horizontal or vertical) after the user starts dragging.

**Example:**

```jsx
<motion.div className="box" drag dragDirectionLock />
```

**How it works:**

1. The user starts dragging the element.
2. Motion detects the initial drag direction.
3. The element locks onto either the horizontal or vertical direction.
4. The element cannot freely move in both directions after the lock.

### ⚠️ Issue Encountered

**Problem:** `dragDirectionLock` is not working as expected.

**Status:** Unresolved.

**Things to investigate:**

- Check whether `dragDirectionLock` is correctly added to the Motion component.
- Verify that `drag` is enabled.
- Check whether the drag interaction is being interrupted by another pointer or gesture event.
- Test horizontal and vertical dragging separately.
- Check the installed Motion version and its API compatibility.

---

## 📅 Day 04 — 31 December 2026

### 📚 Topics Covered

1. Scroll-based animations
2. `useScroll()` hook
3. Scroll Motion values:
   - `scrollX`
   - `scrollY`
   - `scrollXProgress`
   - `scrollYProgress`
   - `scrollXLength`
   - `scrollYLength`

### 1. Scroll-Based Animations

Scroll-based animations allow us to animate elements based on the user's scrolling behaviour.

For example:

- A progress bar that fills as the user scrolls.
- An element that moves based on scroll position.
- An image that scales while scrolling.
- Content that animates as the user moves through a webpage.

### 2. `useScroll()` Hook

The `useScroll()` hook tracks the scrolling position and returns six Motion values.

**Example:**

```tsx
import { motion, useScroll } from "motion/react";

const App = () => {
  const { scrollYProgress } = useScroll();

  return <motion.div className="box-2" style={{ scaleX: scrollYProgress }} />;
};

export default App;
```

**How it works:**

1. `useScroll()` tracks the scrolling behaviour.
2. `scrollYProgress` provides the vertical scroll progress.
3. The value changes between `0` and `1`.
4. `scaleX` uses this value to scale the element horizontally.

### 3. Six Motion Values Returned by `useScroll()`

| Motion Value      | Description                                     |
| ----------------- | ----------------------------------------------- |
| `scrollX`         | Current horizontal scroll position in pixels.   |
| `scrollY`         | Current vertical scroll position in pixels.     |
| `scrollXProgress` | Horizontal scroll progress between `0` and `1`. |
| `scrollYProgress` | Vertical scroll progress between `0` and `1`.   |
| `scrollXLength`   | Maximum horizontal scroll distance in pixels.   |
| `scrollYLength`   | Maximum vertical scroll distance in pixels.     |

### 4. Understanding the Three Groups

**A. Absolute Scroll Position — `scrollX` and `scrollY`**

These values indicate how many pixels the user has scrolled.

For example:

| User Scrolls    | `scrollY` |
| --------------- | --------: |
| At the top      |       0px |
| Scrolls down    |     200px |
| Scrolls further |     500px |
| Scrolls further |   1,000px |

**B. Scroll Progress — `scrollXProgress` and `scrollYProgress`**

These values indicate how much of the available scroll distance has been completed.

Formula:

```text
Scroll Progress = Current Scroll Position / Maximum Scroll Distance
```

Example:

| Current Scroll | Progress | Percentage |
| -------------- | -------: | ---------: |
| 0px            |        0 |         0% |
| 250px          |     0.25 |        25% |
| 500px          |      0.5 |        50% |
| 750px          |     0.75 |        75% |
| 1,000px        |        1 |       100% |

**C. Maximum Scroll Distance — `scrollXLength` and `scrollYLength`**

These values indicate the maximum distance the user can scroll.

Example:

```text
Total Content Height = 3,000px
Viewport Height      = 1,000px

Maximum Scroll Distance = 3,000 - 1,000
                        = 2,000px
```

Therefore:

```text
scrollYLength = 2,000px
```

### 5. Practical Example — Scroll Progress Bar

```tsx
import { motion, useScroll } from "motion/react";

const App = () => {
  const { scrollYProgress } = useScroll();

  return (
    <>
      <motion.div
        className="progress-bar"
        style={{
          scaleX: scrollYProgress,
          transformOrigin: "left",
        }}
      />

      <div className="content">{/* Your webpage content */}</div>
    </>
  );
};

export default App;
```

**CSS:**

```css
.progress-bar {
  position: fixed;
  top: 0;
  left: 0;
  width: 100%;
  height: 5px;
  background: red;
  z-index: 999;
}
```

**How it works:**

1. Initially, `scrollYProgress` is `0`.
2. As the user scrolls, the value increases.
3. The `scaleX` property increases with the scroll progress.
4. When the user reaches the bottom, the value becomes `1`.

**Key Takeaway:** `useScroll()` allows us to connect a component's animation directly to the user's scrolling behaviour using Motion values.

---

## 📊 Learning Progress Summary

| Date       | Topics                                                          | Status                 |
| ---------- | --------------------------------------------------------------- | ---------------------- |
| 21/12/2026 | Animate, x, y, rotate                                           | ✅ Completed           |
| 23/12/2026 | Transition, duration, delay, repeat, ease, initial, keyframes   | ✅ Completed           |
| 30/12/2026 | Hover, tap, drag, whileDrag, dragConstraints, dragDirectionLock | ⚠️ Partially completed |
| 31/12/2026 | Scroll-based animation, useScroll, scrollYProgress              | ✅ Completed           |

---

## 💡 Important Lessons Learned

1. `animate` defines the target animation state.
2. `initial` defines the starting animation state.
3. `transition` controls animation behaviour.
4. `x`, `y`, and `rotate` are useful transformation properties.
5. Keyframes allow multiple animation states to be defined using arrays.
6. `whileHover` adds animations when the pointer enters an element.
7. `whileTap` adds animations during pointer presses.
8. `drag` enables interactive element movement.
9. `whileDrag` changes an element's appearance during dragging.
10. `dragConstraints` restricts the movement area.
11. `dragDirectionLock` locks dragging to one direction.
12. `useScroll()` tracks horizontal and vertical scrolling.
13. `scrollX` and `scrollY` represent absolute scroll positions.
14. `scrollXProgress` and `scrollYProgress` represent scroll progress between 0 and 1.
15. `scrollXLength` and `scrollYLength` represent maximum scroll distances.

---

## 🔗 Useful References

- [Motion for React — Official Documentation](https://motion.dev/docs/react)
- [React Animation Documentation](https://motion.dev/docs/react-animation)
- [Drag Animation Documentation](https://motion.dev/docs/react-drag)
- [Scroll Animation Documentation](https://motion.dev/docs/react-scroll-animations)
- [Motion Values Documentation](https://motion.dev/docs/react-motion-value)
- [Framer Motion Tutorial — YouTube](https://www.youtube.com/watch?v=JALCoY9MQg8&list=PLdj4o0sjyU_8&index=3&t=18s)

---

## 🎯 Next Learning Goal

Continue exploring Motion for React and practise implementing the concepts learned so far in small React projects.

**Learning principle:** Don't just watch the tutorials. Rebuild every animation from scratch, experiment with different values, and understand why each property is used.
