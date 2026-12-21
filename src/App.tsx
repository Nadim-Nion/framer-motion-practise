import { motion } from "motion/react";

const App = () => {
  return (
    <div>
      <h2>Framer Motion with React</h2>
      <motion.div className="box" animate={{ x: 100, y:400, rotate: 70 }}></motion.div>
      <motion.div
        className="circle"
        animate={{ x: 100, rotate: 90 }}
      ></motion.div>
    </div>
  );
};

export default App;
