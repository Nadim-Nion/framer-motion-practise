import { motion, useScroll } from "motion/react";

const App = () => {
  const { scrollYProgress } = useScroll();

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
      {/* <motion.div
        className="box"
        drag
        whileDrag={{ scale: 0.8 }}
        dragConstraints={{ top: 0, left: 0, right: 1000, bottom: 400 }}
        dragDirectionLock={true}
      ></motion.div> */}

      <motion.div
        className="box-2"
        style={{ scaleX: scrollYProgress }}
      ></motion.div>

      <h2>I am learning Framer Motion</h2>
      <p>
        Lorem ipsum dolor sit amet consectetur adipisicing elit. Nihil incidunt
        corporis aperiam fuga necessitatibus culpa excepturi eos enim velit.
        Possimus dolor vero corrupti, soluta nobis, cumque perspiciatis ad,
        optio itaque quis voluptate nemo magni facilis consequatur quisquam
        impedit explicabo cum deserunt! Tenetur, animi quisquam distinctio,
        consequuntur eius consectetur velit voluptatum molestiae expedita sit,
        officia aliquid nulla deleniti. Quam modi voluptates dolore officiis
        numquam repudiandae, blanditiis maxime doloremque libero esse maiores
        natus veritatis, consectetur nihil amet voluptatem minus quos quo!
        Laudantium itaque, sunt praesentium commodi mollitia eum deserunt
        inventore asperiores illo debitis aliquid temporibus minima numquam
        quod, sequi voluptas reiciendis eius.
        <br /> <br /> <br />
        Lorem ipsum dolor sit amet consectetur, adipisicing elit. Omnis quod
        corporis corrupti soluta impedit natus voluptatum explicabo, nisi
        blanditiis magni odit alias libero dolore laudantium, aut quia eos
        deserunt! Necessitatibus voluptas maiores voluptates commodi, soluta
        magnam tenetur reprehenderit quam consectetur. Quae nisi qui quam ut
        corporis tempora aspernatur, numquam eligendi voluptas rerum ipsum
        delectus, neque sit, aut accusamus officia quas veniam veritatis
        repudiandae. Aliquam quaerat corrupti ullam rem neque nihil quibusdam
        voluptate atque nam. Perferendis tempore atque ipsum quasi laboriosam
        voluptates pariatur non praesentium totam, voluptatibus itaque tenetur
        error unde, deleniti voluptatem sapiente mollitia eveniet aliquid odit
        suscipit ratione. Animi cumque commodi voluptatibus minus ad libero
        repellat rerum et tempora, assumenda nesciunt sed id vel. Fuga inventore
        earum rerum nam magni enim odit amet, nulla adipisci mollitia! Autem
        illum odio voluptatem libero at, quo, est, iste maxime aperiam
        distinctio ad fugit tempore blanditiis rerum possimus sapiente fugiat?
        Illo neque fugit labore voluptatem. Voluptatum, adipisci modi unde nihil
        assumenda fuga ea voluptas reiciendis rerum ullam necessitatibus.
        Provident aliquam ut molestiae reprehenderit explicabo ex quo
        recusandae, eligendi animi. Dolore quibusdam, quod velit quidem incidunt
        libero veniam placeat in quos aliquid fugiat minus facilis laborum
        assumenda quia iste quaerat nihil. Omnis, voluptatibus ad.
        <br /> <br /> <br />
        Lorem ipsum dolor sit amet, consectetur adipisicing elit. Ratione
        necessitatibus vitae odio repellendus neque id suscipit maiores rerum
        quam. Eligendi non velit doloribus odio perferendis corrupti
        perspiciatis iste eos tenetur excepturi ipsa, dolorum nobis soluta, ab
        nisi natus culpa nesciunt amet in quibusdam facilis. Praesentium
        reprehenderit aspernatur, eligendi velit et est voluptate sunt voluptas
        voluptatem amet quidem? Iure, delectus. Quaerat, totam aperiam, nobis
        minus maxime sed dolor labore vero mollitia a eius eveniet sequi
        recusandae dolorem at modi deleniti quidem sit reprehenderit! Inventore
        omnis debitis veniam quis, sunt delectus ut laboriosam recusandae
        consequatur! Unde fugiat error optio. Dolorum dolores beatae libero
        expedita autem, vero, recusandae ullam modi, voluptate at tempore nam
        delectus eius provident magni maiores. Recusandae sint, quaerat
        reiciendis illum at maxime facilis? Ut consequuntur quam repellendus,
        cupiditate dicta, esse voluptate modi voluptatibus tempora omnis
        blanditiis. Earum sequi alias rerum praesentium nam voluptatem, pariatur
        qui rem, ipsum, omnis inventore sapiente labore neque! Rem labore natus
        nulla, distinctio eius ipsam eaque earum excepturi ad unde. Officia
        sequi beatae quasi illum optio accusantium vero, nemo voluptates
        debitis? Cupiditate sed nesciunt fuga tenetur est vitae eius nulla fugit
        ratione recusandae dicta ducimus minus officia quis enim expedita
        labore, tempore provident ullam vero!
        <br /> <br /> <br />
        Lorem ipsum dolor sit amet consectetur adipisicing elit. Alias aliquam
        porro voluptates blanditiis laudantium voluptatem, repellendus
        provident, a corrupti maxime minima voluptas exercitationem dolore
        perspiciatis officia eum distinctio! Obcaecati fuga culpa, quos aliquam
        libero, beatae dignissimos voluptatum cupiditate ea minima repellat
        consequatur corporis ipsam autem soluta tenetur praesentium est
        doloremque unde quidem rem adipisci sapiente impedit. Maiores nobis
        dignissimos nihil dolore, quis exercitationem, commodi voluptatum eius
        consequuntur voluptas facilis optio? Quisquam doloremque odio
        consectetur pariatur beatae vitae error dignissimos eum quasi veritatis?
        Quidem, odio perspiciatis? Iusto quis harum laboriosam quisquam magnam
        reiciendis nam incidunt dicta quam saepe, architecto facilis
        voluptatibus labore iure eligendi cupiditate tenetur totam eveniet
        cumque. Temporibus maxime assumenda nam enim ad inventore quibusdam
        corporis magni vero voluptatibus exercitationem fuga eligendi corrupti
        neque voluptatem asperiores, reprehenderit consequatur officia repellat,
        adipisci illo molestias perspiciatis ut. In, doloribus totam omnis
        repudiandae nam non nostrum quidem quia esse consequatur temporibus
        consequuntur doloremque nisi maiores a assumenda quis, itaque illo unde,
        accusantium eius consectetur delectus sunt quisquam! Repudiandae eius
        soluta illo qui ab consequuntur error saepe illum earum, rerum,
        veritatis, ullam a. Impedit eos harum reprehenderit in velit aliquam
        veniam beatae commodi, voluptatum fuga delectus, perspiciatis cupiditate
        totam omnis? Impedit, fuga sint.
        <br /> <br /> <br />
        Lorem ipsum dolor sit amet consectetur adipisicing elit. Ducimus,
        perspiciatis! Deleniti maxime minima quos quasi iusto optio quae tempore
        voluptatum voluptatem voluptas maiores dolorem provident temporibus
        ducimus, magnam eaque facere tempora ex libero fugit reprehenderit hic
        atque. Beatae obcaecati architecto repellat ullam expedita sequi
        molestiae iure non. Ad autem fuga fugiat pariatur aspernatur quasi
        commodi quo maxime iusto labore, atque doloribus optio provident.
        Provident, natus reiciendis temporibus illo sunt asperiores, dolores
        quas quisquam cum alias deleniti, reprehenderit ex architecto aliquid
        repudiandae corporis sapiente? Eligendi animi cum, soluta sapiente odit
        tenetur exercitationem molestiae beatae similique magni, corrupti
        debitis quibusdam error impedit aspernatur libero recusandae, dolor
        provident blanditiis. Accusantium itaque, impedit blanditiis suscipit,
        fugit dignissimos excepturi fugiat quasi in, natus nemo sunt.
        Perspiciatis, cum a nesciunt similique suscipit, libero neque molestiae
        sunt eos vero maxime accusamus repellat culpa blanditiis incidunt. Quae
        voluptatibus tenetur incidunt voluptatum consectetur ut aperiam, officia
        modi saepe explicabo eum in. Similique debitis laborum odio quos enim,
        non aliquid obcaecati, saepe laudantium eos totam itaque maiores
        inventore neque sequi beatae nulla accusamus dolore, quam dignissimos
        incidunt nemo ipsa? Voluptate accusamus eos beatae error obcaecati in
        nisi rerum! Quisquam odit consequatur sint veniam magni, numquam ad
        excepturi rem ducimus tempore.
        <br /> <br /> <br />
        Lorem ipsum dolor, sit amet consectetur adipisicing elit. Iusto velit
        nostrum maiores sunt veritatis provident omnis doloremque blanditiis vel
        magnam aut, id ducimus, consectetur unde pariatur esse, dignissimos
        vitae exercitationem quod est dolores atque. Nemo mollitia maiores
        cupiditate ab aliquid ut sunt vel? Temporibus ab ad nobis excepturi!
        Illo eius enim suscipit vel rerum. Consequuntur, nostrum! Voluptatem nam
        consequuntur quo odio laboriosam libero obcaecati, iusto id! Atque
        assumenda nostrum ab debitis aliquam, laudantium omnis similique, a,
        modi odit nam quae delectus at! Et ullam tenetur laboriosam quas facere
        dolorem molestias recusandae, repellat molestiae aperiam ut deleniti
        numquam reiciendis beatae architecto dolorum ex doloremque modi deserunt
        pariatur tempore vel. Voluptatem delectus quisquam sit itaque sint velit
        minus odio labore quas, qui at repellat eos vero corrupti, perferendis
        dicta neque. Aut atque quas nam molestiae ex quis, voluptate quae error,
        minima sed consequatur iste rerum architecto alias iure hic? Minima sint
        consequatur impedit ea placeat saepe officiis nihil doloribus est earum
        excepturi ad sed alias molestiae veniam laboriosam, qui itaque cumque id
        fuga quasi cum! Dolore quos consequuntur commodi, vitae tempore deleniti
        reprehenderit totam magnam ipsa nulla, iusto eos qui maxime assumenda
        atque, illo repellat iure delectus eaque enim nemo laudantium nisi?
        <br /> <br /> <br />
        Lorem ipsum dolor, sit amet consectetur adipisicing elit. Iusto velit
        nostrum maiores sunt veritatis provident omnis doloremque blanditiis vel
        magnam aut, id ducimus, consectetur unde pariatur esse, dignissimos
        vitae exercitationem quod est dolores atque. Nemo mollitia maiores
        cupiditate ab aliquid ut sunt vel? Temporibus ab ad nobis excepturi!
        Illo eius enim suscipit vel rerum. Consequuntur, nostrum! Voluptatem nam
        consequuntur quo odio laboriosam libero obcaecati, iusto id! Atque
        assumenda nostrum ab debitis aliquam, laudantium omnis similique, a,
        modi odit nam quae delectus at! Et ullam tenetur laboriosam quas facere
        dolorem molestias recusandae, repellat molestiae aperiam ut deleniti
        numquam reiciendis beatae architecto dolorum ex doloremque modi deserunt
        pariatur tempore vel. Voluptatem delectus quisquam sit itaque sint velit
        minus odio labore quas, qui at repellat eos vero corrupti, perferendis
        dicta neque. Aut atque quas nam molestiae ex quis, voluptate quae error,
        minima sed consequatur iste rerum architecto alias iure hic? Minima sint
        consequatur impedit ea placeat saepe officiis nihil doloribus est earum
        excepturi ad sed alias molestiae veniam laboriosam, qui itaque cumque id
        fuga quasi cum! Dolore quos consequuntur commodi, vitae tempore deleniti
        reprehenderit totam magnam ipsa nulla, iusto eos qui maxime assumenda
        atque, illo repellat iure delectus eaque enim nemo laudantium nisi?
        <br /> <br /> <br />
        Lorem ipsum dolor, sit amet consectetur adipisicing elit. Iusto velit
        nostrum maiores sunt veritatis provident omnis doloremque blanditiis vel
        magnam aut, id ducimus, consectetur unde pariatur esse, dignissimos
        vitae exercitationem quod est dolores atque. Nemo mollitia maiores
        cupiditate ab aliquid ut sunt vel? Temporibus ab ad nobis excepturi!
        Illo eius enim suscipit vel rerum. Consequuntur, nostrum! Voluptatem nam
        consequuntur quo odio laboriosam libero obcaecati, iusto id! Atque
        assumenda nostrum ab debitis aliquam, laudantium omnis similique, a,
        modi odit nam quae delectus at! Et ullam tenetur laboriosam quas facere
        dolorem molestias recusandae, repellat molestiae aperiam ut deleniti
        numquam reiciendis beatae architecto dolorum ex doloremque modi deserunt
        pariatur tempore vel. Voluptatem delectus quisquam sit itaque sint velit
        minus odio labore quas, qui at repellat eos vero corrupti, perferendis
        dicta neque. Aut atque quas nam molestiae ex quis, voluptate quae error,
        minima sed consequatur iste rerum architecto alias iure hic? Minima sint
        consequatur impedit ea placeat saepe officiis nihil doloribus est earum
        excepturi ad sed alias molestiae veniam laboriosam, qui itaque cumque id
        fuga quasi cum! Dolore quos consequuntur commodi, vitae tempore deleniti
        reprehenderit totam magnam ipsa nulla, iusto eos qui maxime assumenda
        atque, illo repellat iure delectus eaque enim nemo laudantium nisi?
        <br /> <br /> <br />
        Lorem ipsum dolor, sit amet consectetur adipisicing elit. Iusto velit
        nostrum maiores sunt veritatis provident omnis doloremque blanditiis vel
        magnam aut, id ducimus, consectetur unde pariatur esse, dignissimos
        vitae exercitationem quod est dolores atque. Nemo mollitia maiores
        cupiditate ab aliquid ut sunt vel? Temporibus ab ad nobis excepturi!
        Illo eius enim suscipit vel rerum. Consequuntur, nostrum! Voluptatem nam
        consequuntur quo odio laboriosam libero obcaecati, iusto id! Atque
        assumenda nostrum ab debitis aliquam, laudantium omnis similique, a,
        modi odit nam quae delectus at! Et ullam tenetur laboriosam quas facere
        dolorem molestias recusandae, repellat molestiae aperiam ut deleniti
        numquam reiciendis beatae architecto dolorum ex doloremque modi deserunt
        pariatur tempore vel. Voluptatem delectus quisquam sit itaque sint velit
        minus odio labore quas, qui at repellat eos vero corrupti, perferendis
        dicta neque. Aut atque quas nam molestiae ex quis, voluptate quae error,
        minima sed consequatur iste rerum architecto alias iure hic? Minima sint
        consequatur impedit ea placeat saepe officiis nihil doloribus est earum
        excepturi ad sed alias molestiae veniam laboriosam, qui itaque cumque id
        fuga quasi cum! Dolore quos consequuntur commodi, vitae tempore deleniti
        reprehenderit totam magnam ipsa nulla, iusto eos qui maxime assumenda
        atque, illo repellat iure delectus eaque enim nemo laudantium nisi?
        <br /> <br /> <br />
        Lorem ipsum dolor, sit amet consectetur adipisicing elit. Iusto velit
        nostrum maiores sunt veritatis provident omnis doloremque blanditiis vel
        magnam aut, id ducimus, consectetur unde pariatur esse, dignissimos
        vitae exercitationem quod est dolores atque. Nemo mollitia maiores
        cupiditate ab aliquid ut sunt vel? Temporibus ab ad nobis excepturi!
        Illo eius enim suscipit vel rerum. Consequuntur, nostrum! Voluptatem nam
        consequuntur quo odio laboriosam libero obcaecati, iusto id! Atque
        assumenda nostrum ab debitis aliquam, laudantium omnis similique, a,
        modi odit nam quae delectus at! Et ullam tenetur laboriosam quas facere
        dolorem molestias recusandae, repellat molestiae aperiam ut deleniti
        numquam reiciendis beatae architecto dolorum ex doloremque modi deserunt
        pariatur tempore vel. Voluptatem delectus quisquam sit itaque sint velit
        minus odio labore quas, qui at repellat eos vero corrupti, perferendis
        dicta neque. Aut atque quas nam molestiae ex quis, voluptate quae error,
        minima sed consequatur iste rerum architecto alias iure hic? Minima sint
        consequatur impedit ea placeat saepe officiis nihil doloribus est earum
        excepturi ad sed alias molestiae veniam laboriosam, qui itaque cumque id
        fuga quasi cum! Dolore quos consequuntur commodi, vitae tempore deleniti
        reprehenderit totam magnam ipsa nulla, iusto eos qui maxime assumenda
        atque, illo repellat iure delectus eaque enim nemo laudantium nisi?
        <br /> <br /> <br />
        Lorem ipsum dolor, sit amet consectetur adipisicing elit. Iusto velit
        nostrum maiores sunt veritatis provident omnis doloremque blanditiis vel
        magnam aut, id ducimus, consectetur unde pariatur esse, dignissimos
        vitae exercitationem quod est dolores atque. Nemo mollitia maiores
        cupiditate ab aliquid ut sunt vel? Temporibus ab ad nobis excepturi!
        Illo eius enim suscipit vel rerum. Consequuntur, nostrum! Voluptatem nam
        consequuntur quo odio laboriosam libero obcaecati, iusto id! Atque
        assumenda nostrum ab debitis aliquam, laudantium omnis similique, a,
        modi odit nam quae delectus at! Et ullam tenetur laboriosam quas facere
        dolorem molestias recusandae, repellat molestiae aperiam ut deleniti
        numquam reiciendis beatae architecto dolorum ex doloremque modi deserunt
        pariatur tempore vel. Voluptatem delectus quisquam sit itaque sint velit
        minus odio labore quas, qui at repellat eos vero corrupti, perferendis
        dicta neque. Aut atque quas nam molestiae ex quis, voluptate quae error,
        minima sed consequatur iste rerum architecto alias iure hic? Minima sint
        consequatur impedit ea placeat saepe officiis nihil doloribus est earum
        excepturi ad sed alias molestiae veniam laboriosam, qui itaque cumque id
        fuga quasi cum! Dolore quos consequuntur commodi, vitae tempore deleniti
        reprehenderit totam magnam ipsa nulla, iusto eos qui maxime assumenda
        atque, illo repellat iure delectus eaque enim nemo laudantium nisi?
        <br /> <br /> <br />
        Lorem ipsum dolor, sit amet consectetur adipisicing elit. Iusto velit
        nostrum maiores sunt veritatis provident omnis doloremque blanditiis vel
        magnam aut, id ducimus, consectetur unde pariatur esse, dignissimos
        vitae exercitationem quod est dolores atque. Nemo mollitia maiores
        cupiditate ab aliquid ut sunt vel? Temporibus ab ad nobis excepturi!
        Illo eius enim suscipit vel rerum. Consequuntur, nostrum! Voluptatem nam
        consequuntur quo odio laboriosam libero obcaecati, iusto id! Atque
        assumenda nostrum ab debitis aliquam, laudantium omnis similique, a,
        modi odit nam quae delectus at! Et ullam tenetur laboriosam quas facere
        dolorem molestias recusandae, repellat molestiae aperiam ut deleniti
        numquam reiciendis beatae architecto dolorum ex doloremque modi deserunt
        pariatur tempore vel. Voluptatem delectus quisquam sit itaque sint velit
        minus odio labore quas, qui at repellat eos vero corrupti, perferendis
        dicta neque. Aut atque quas nam molestiae ex quis, voluptate quae error,
        minima sed consequatur iste rerum architecto alias iure hic? Minima sint
        consequatur impedit ea placeat saepe officiis nihil doloribus est earum
        excepturi ad sed alias molestiae veniam laboriosam, qui itaque cumque id
        fuga quasi cum! Dolore quos consequuntur commodi, vitae tempore deleniti
        reprehenderit totam magnam ipsa nulla, iusto eos qui maxime assumenda
        atque, illo repellat iure delectus eaque enim nemo laudantium nisi?
      </p>
    </div>
  );
};

export default App;
