function Reel({ simbolo }) {
  return (
    <div
      style={{
        width: "80px",
        height: "80px",
        border: "2px solid black",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        fontSize: "40px",
        borderRadius: "10px",
        backgroundColor: "#f5f5f5",
      }}
    >
      {simbolo}
    </div>
  )
}

export default Reel