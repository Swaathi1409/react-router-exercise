function Button({ onClick, label, children }) {
  const style = {
    margin: "10px",
    padding: "0.6em 1.5em",
    backgroundColor: "#3c59a9ff",
    color: "white",
    borderRadius: "8px",
    border: "1px solid transparent",
    cursor: "pointer",
    fontSize: "1em",
    fontWeight: 500,
    transition: "0.3s",
  };

  return (
    <button onClick={onClick} style={style}>
      {label || children}
    </button>
  );
}

export default Button;
