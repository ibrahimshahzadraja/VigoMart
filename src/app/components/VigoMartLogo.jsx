"use client";
import React from "react";
import { motion } from "framer-motion";

const VigoMartLogo = () => {
  return (
    <motion.h1
      className="text-5xl font-extrabold tracking-wide text-center select-none"
      initial={{ opacity: 0, y: -10 }}
      animate={{ opacity: 1, y: 0.4 }}
      transition={{ duration: 0.9 }}
      style={{
        textShadow: "0 2px 8px rgba(0,150,255,0.44), 0 0 1px #00FFFF",
        WebkitFontSmoothing: "antialiased",
      }}
    >
      <span className="bg-gradient-to-r from-cyan-300 to-blue-500 bg-clip-text text-transparent">
        Vigo
      </span>
      <span className="text-cyan-300">Mart</span>
    </motion.h1>
  );
};

export default VigoMartLogo;
