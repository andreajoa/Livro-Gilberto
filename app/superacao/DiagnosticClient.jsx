"use client"

import { useState } from "react"
import { motion } from "framer-motion"

export function HookTest() {
  const [count, setCount] = useState(0)

  return (
    <main style={{ padding: 80, color: "white", background: "#111" }}>
      <h1>Teste de hook React</h1>
      <button onClick={() => setCount(value => value + 1)}>
        Contador: {count}
      </button>
    </main>
  )
}

export function MotionTest() {
  return (
    <motion.main
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      style={{ padding: 80, color: "white", background: "#111" }}
    >
      <h1>Teste do Framer Motion</h1>
    </motion.main>
  )
}
