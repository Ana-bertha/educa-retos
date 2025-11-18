import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { ArrowLeft } from "lucide-react";

export default function JoinGame() {
  const [pin, setPin] = useState("");
  const navigate = useNavigate();

//erifica si el PIN ingresado existe como clav
const handleJoin = () => {
  const juegosGuardados = JSON.parse(localStorage.getItem("juegos") || "{}");

  
   if(!pin.trim()) {
    alert("Escribe un Pin valido")
   }

  if (!juegosGuardados[pin]) {
    alert("❌ El PIN no corresponde a ningún juego creado");
    return;
  }

  navigate(`/jugar/${pin}`);
};

  return (
    <div className="min-h-screen flex flex-col items-center justify-center bg-gradient-to-br from-blue-50 to-purple-50 p-6">
      <div className="max-w-md w-full space-y-6 bg-white p-6 rounded-lg shadow-md border border-purple-200">
        <button
          onClick={() => navigate("/")}
          className="text-purple-600 hover:underline flex items-center gap-2"
        >
          <ArrowLeft className="w-5 h-5" />
          Volver
        </button>

        <h1 className="text-2xl font-bold text-purple-700 text-center">
          Unirse al Juego
        </h1>

        <input
          type="text"
          placeholder="PIN del juego"
          value={pin}
          onChange={(e) => setPin(e.target.value)}
          className="w-full border px-4 py-2 rounded"
        />

        <button
          onClick={handleJoin}
          className="w-full bg-gradient-to-r from-purple-600 to-blue-600 text-white px-4 py-2 rounded hover:from-purple-700 hover:to-blue-700"
        >
          Entrar
        </button>
      </div>
    </div>
  );
}