import { useState } from "react"
import Reel from "./Reel"
import Resultado from "./Resultado"

function SlotMachine() {
  const simbolos = ["🍒", "🍋", "⭐", "🍇", "🔔"]

  const [reels, setReels] = useState(["🍒", "🍋", "⭐"])
  const [resultado, setResultado] = useState(null)

  const girar = () => {
    const r1 = simbolos[Math.floor(Math.random() * simbolos.length)]
    const r2 = simbolos[Math.floor(Math.random() * simbolos.length)]
    const r3 = simbolos[Math.floor(Math.random() * simbolos.length)]

    const nuevosReels = [r1, r2, r3]
    setReels(nuevosReels)

    if (r1 === r2 && r2 === r3) {
      setResultado("GANASTE")
    } else {
      setResultado("LO SIENTO PERDISTE")
    }
  }

  return (
    <div style={{ textAlign: "center", marginTop: "50px" }}>
      <h1> Presiona para Ganar !!!</h1>

      <div style={{ display: "flex", justifyContent: "center", gap: "20px", margin: "30px 0" }}>
        <Reel simbolo={reels[0]} />
        <Reel simbolo={reels[1]} />
        <Reel simbolo={reels[2]} />
      </div>

      <button
        onClick={girar}
        style={{
          padding: "10px 20px",
          fontSize: "18px",
          borderRadius: "8px",
          border: "none",
          backgroundColor: "purple",
          color: "white",
          cursor: "pointer",
        }}
      >
        Girar
      </button>
      { }
      <Resultado resultado={resultado} />
    </div>
  )
}

export default SlotMachine