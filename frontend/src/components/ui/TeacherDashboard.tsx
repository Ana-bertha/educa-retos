import { GraduationCap, LogOut, Plus } from "lucide-react";
import { useNavigate } from "react-router-dom";

export default function TeacherDashboard() {
  const navigate = useNavigate();
  const teacherName = localStorage.getItem("nombreUsuario") || "Docente";

  return (
    <div className="min-h-screen p-6 bg-gradient-to-br from-purple-50 to-blue-50">
      <div className="max-w-6xl mx-auto">
        {/* Encabezado */}
        <header className="flex items-center justify-between mb-8">
          <div className="flex items-center gap-3">
            <div className="bg-gradient-to-br from-purple-500 to-blue-500 p-3 rounded-full">
              <GraduationCap className="w-8 h-8 text-white" />
            </div>
            <h1 className="text-3xl bg-gradient-to-r from-purple-600 to-blue-600 bg-clip-text text-transparent">
              educaRetos
            </h1>
          </div>
          <button
            onClick={() => navigate("/")}
            className="text-sm text-red-500 hover:underline flex items-center"
          >
            <LogOut className="w-4 h-4 mr-2" />
            Cerrar Sesión
          </button>
        </header>

        {/* Bienvenida */}
        <div className="mb-8">
          <h2 className="text-4xl mb-2">BIENVENIDO, {teacherName.toUpperCase()}</h2>
          <p className="text-gray-600">Crea juegos interactivos para tus estudiantes</p>
        </div>

        {/* Tarjeta de creación */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          <div
            onClick={() => navigate("/crear-juego")}
            className="hover:shadow-xl transition-shadow cursor-pointer border-2 border-dashed border-purple-300 bg-gradient-to-br from-purple-50 to-blue-50 p-6 rounded-lg"
          >
            <div className="flex items-center justify-center mb-4">
              <div className="bg-gradient-to-br from-purple-500 to-blue-500 p-4 rounded-full">
                <Plus className="w-8 h-8 text-white" />
              </div>
            </div>
            <h3 className="text-xl font-semibold text-center">Crear Juego</h3>
            <p className="text-center text-gray-600 mt-2">
              Comienza a crear un nuevo juego educativo
            </p>
            <button className="mt-4 w-full bg-gradient-to-r from-purple-600 to-blue-600 text-white py-2 rounded hover:from-purple-700 hover:to-blue-700">
              Adivina la Imagen
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}