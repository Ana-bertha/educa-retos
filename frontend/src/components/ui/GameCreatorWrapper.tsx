import { useNavigate } from "react-router-dom";
import GameCreator from "./GameCreator";

const generatePin = () => Math.floor(100000 + Math.random() * 900000).toString();

export default function GameCreatorWrapper() {
  const navigate = useNavigate();

  const handleGameCreated = (preguntas: any[]) => {
    const pin = generatePin();

    // ✅ Aquí guardamos el juego en localStorage
    const juegos = JSON.parse(localStorage.getItem("juegos") || "{}");
    juegos[pin] = preguntas;
    localStorage.setItem("juegos", JSON.stringify(juegos));

    // ✅ Navegamos al lobby
    navigate(`/lobby/${pin}`);
  };

  return (
    <GameCreator
      onGameCreated={handleGameCreated}
      onCancel={() => navigate("/docente")}
    />
  );
}