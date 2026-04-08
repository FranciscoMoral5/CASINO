function Resultado({ resultado }) {
  return (
    <div style={{ marginTop: "20px", fontSize: "24px", fontWeight: "bold" }}>
      {resultado && <p>{resultado}</p>}
    </div>
  )
}

export default Resultado