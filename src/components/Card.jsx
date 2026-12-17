function Card({ children }) {
  const cardStyle = {
    border: "1px solid #ccc",
    padding: "12px",
    margin: "10px 0",
    maxWidth: "300px"
  };

  return <div style={cardStyle}>{children}</div>;
}

export default Card;