import { useNavigate } from "react-router-dom";

export default function GameOver() {
  const navigate = useNavigate();

  return (
    <div style={{ textAlign: "center", marginTop: "100px" }}>
      <h1>Game Over</h1>

      <button onClick={() => navigate("/")}>Back to Menu</button>
    </div>
  );
}
