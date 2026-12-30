import { motion } from "motion/react";
const App = () => {
  return (
    <div>
      <h2>Framer Motion with React</h2>
      {/* <motion.div
        className="box"
        animate={{ x: 1000, y: 400, rotate: 70 }}
        transition={{ duration: 3 , delay: 1}}
      ></motion.div>
      <motion.div
        className="circle"
        animate={{ x: 500, rotate: 90 }}
        transition={{ duration: 3, delay: 2 }}
      ></motion.div>
      <motion.h1 animate={{x:700}} transition={{duration: 10}}>Motion.dev</motion.h1> */}
      {/* <motion.div
        className="box"
        initial={{ x: 200 }}
        animate={{ x: 1000, rotate: 360 }}
        transition={{ duration: 2, delay: 2, repeat: Infinity, ease: "anticipate" }}
      >
        Hello
      </motion.div> */}
      {/* <motion.img
        src="https://i.pinimg.com/474x/49/4d/2e/494d2e25fad7412b4f11beb7242ba804.jpg"
        alt="Oggy"
        animate={{ x: 1000, rotate: 360 }}
        transition={{
          duration: 5,
          delay: 1,
          repeat: Infinity,
          ease: "anticipate",
        }}
      /> */}
      {/* <motion.div className="box"
      animate={{
        x: [0, 800, 800, 0, 0],
        y: [0, 0, 300, 300,0],
        rotate: [0, 360, -360, 0]
      }}
      transition={{duration:4, delay: 1, repeat: Infinity}}
      >Nion</motion.div> */}
      {/*  <motion.div
        className="box"
        whileHover={{ backgroundColor: "green" }}
        whileTap={{ scale: 0.8 }}
      ></motion.div> */}
      <motion.div
        className="box"
        drag
        whileDrag={{ scale: 0.8 }}
        dragConstraints={{ top: 0, left: 0, right: 1000, bottom: 400 }}
        dragDirectionLock={true}
      ></motion.div>
    </div>
  );
};

export default App;
