"use client";

import { motion } from "framer-motion";

const CosquestAnimation = ({ children, direction = "left" }) => {
  return (
    <div style={{ overflow: "hidden" }}>
      <motion.div
        initial={{ opacity: 0, x: direction === "left" ? -30 : 30 }}
        whileInView={{ opacity: 1, x: 0 }}
        viewport={{ once: true, margin: "-50px" }}
        transition={{ duration: 1, ease: [0.25, 0.46, 0.45, 0.94] }}
      >
        {children}
      </motion.div>
    </div>
  );
};

export default CosquestAnimation;
