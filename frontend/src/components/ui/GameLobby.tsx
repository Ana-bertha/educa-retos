import { useParams, useNavigate } from "react-router-dom";
import { ArrowLeft, Users, QrCode, Play } from "lucide-react";

export default function GameLobby() {
  const { pin } = useParams();
  const navigate = useNavigate();

  return (
    <div className="min-h-screen p-6 bg-gradient-to-br from-purple-50 to-blue-50">
      <div className="max-w-4xl mx-auto space-y-6">
        {/* Encabezado */}
        <div className="flex justify-between items-center">
          <button
            onClick={() => navigate("/docente")}
            className="text-purple-600 hover:underline flex items-center gap-2"
          >
            <ArrowLeft className="w-5 h-5" />
            Volver
          </button>
          <button className="bg-gradient-to-r from-purple-600 to-blue-600 text-white px-4 py-2 rounded flex items-center gap-2 hover:from-purple-700 hover:to-blue-700">
            <Play className="w-5 h-5" />
            Iniciar Juego
          </button>
        </div>

        {/* PIN y QR */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div className="bg-white p-6 rounded-lg shadow-md border border-purple-200">
            <h2 className="text-xl font-semibold mb-2 text-purple-700">PIN del Juego</h2>
            <p className="text-3xl font-bold text-blue-600">{pin}</p>
            <p className="text-sm text-gray-600 mt-2">Los jugadores pueden usar este PIN para unirse</p>

            <div className="mt-6">
              <h3 className="text-md font-semibold mb-2 text-purple-700">Código QR</h3>
              <div className="flex justify-center items-center border border-gray-300 rounded-lg p-4">
                <QrCode className="w-24 h-24 text-gray-400" />
              </div>
            </div>
          </div>

          {/* Jugadores conectados */}
          <div className="bg-white p-6 rounded-lg shadow-md border border-purple-200">
            <h2 className="text-xl font-semibold mb-2 text-purple-700">
              Jugadores Conectados (0)
            </h2>
            <p className="text-sm text-gray-600">Esperando jugadores... aparecerán aquí cuando se unan</p>
            <div className="mt-4 space-y-2">
              {/* Aquí se mostrarán los nombres de los jugadores */}
              {/* <p className="text-gray-800">👤 Ana</p> */}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}