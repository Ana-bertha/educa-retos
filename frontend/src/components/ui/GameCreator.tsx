import { useState } from "react";

// ✅ Recibe funciones desde el wrapper: para finalizar y cancelar
type GameCreatorProps = {
  onGameCreated: (questions: any[]) => void;
  onCancel: () => void;
};

export default function GameCreator({ onGameCreated, onCancel }: GameCreatorProps) {
  // ✅ Estado con una pregunta inicial vacía
  const [preguntas, setPreguntas] = useState([
    {
      imagen: "",
      pregunta: "",
      respuestas: ["", "", "", ""],
      correcta: null,
    },
  ]);

  // ✅ Agrega una nueva pregunta al array
  const handleAgregarPregunta = () => {
    setPreguntas([
      ...preguntas,
      {
        imagen: "",
        pregunta: "",
        respuestas: ["", "", "", ""],
        correcta: null,
      },
    ]);
  };

  // ✅ Actualiza campos de cada pregunta (imagen, texto, respuestas, correcta)
  const handleChange = (index: number, field: string, value: any) => {
    const nuevas = [...preguntas];
    if (field === "imagen" || field === "pregunta") {
      nuevas[index][field] = value;
    } else if (field === "correcta") {
      nuevas[index].correcta = value;
    } else {
      nuevas[index].respuestas[parseInt(field)] = value;
    }
    setPreguntas(nuevas);
  };

  return (
    <div className="p-6 space-y-6">
      {/* ✅ Encabezado con botones de navegación */}
      <div className="flex justify-between items-center">
        <h2 className="text-2xl font-bold text-purple-600">Crear: Adivina la Imagen</h2>
        <div className="space-x-2">
          {/* 🔙 Botón para volver al panel del docente */}
          <button onClick={onCancel} className="text-sm text-blue-500 hover:underline">
            Volver
          </button>
          {/* ✅ Botón para finalizar y enviar las preguntas al wrapper */}
          <button
            onClick={() => {
  const incompletas = preguntas.some((p) =>
    !p.imagen ||
    !p.pregunta ||
    p.respuestas.some((r) => r.trim() === "") ||
    p.correcta === null
  );

  if (incompletas) {
    alert("⚠️ Completa todas las preguntas antes de finalizar.");
    return;
  }

  onGameCreated(preguntas);
}}
  className="text-sm text-green-600 hover:underline"
          >
            Finalizar Juego
          </button>
        </div>
      </div>

      {/* ✅ Renderiza cada pregunta en el array */}
      {preguntas.map((p, index) => (
        <div key={index} className="space-y-4 border-t pt-4">
          <h3 className="font-semibold">Pregunta {index + 1} de {preguntas.length}</h3>

          {/* 📷 Campo para URL de imagen */}
<input
  type="text"
  placeholder="URL de la imagen"
  value={p.imagen}
  onChange={(e) => handleChange(index, "imagen", e.target.value)}
  className="w-full border px-3 py-2 rounded"
/>

{/* 🖼️ Vista previa de la imagen con validación */}
{p.imagen && (
  <div className="mt-2 flex flex-col items-center">
    <img
      src={p.imagen}
      alt={`Imagen de la pregunta ${index + 1}`}
      className="max-h-64 object-contain rounded border"
      onError={(e) => {
        e.currentTarget.style.display = "none";
        const fallback = document.createElement("p");
        fallback.textContent = "⚠️ No se pudo cargar la imagen. Verifica la URL.";
        fallback.className = "text-sm text-red-500 mt-2";
        e.currentTarget.parentNode?.appendChild(fallback);
      }}
    />
  </div>
)}

          {/* ❓ Campo para texto de la pregunta */}
          <input
            type="text"
            placeholder="¿Qué es?"
            value={p.pregunta}
            onChange={(e) => handleChange(index, "pregunta", e.target.value)}
            className="w-full border px-3 py-2 rounded"
          />

          {/* 🟥🟩🟦🟨 Campos para respuestas con selección de la correcta */}
          <div className="grid grid-cols-2 gap-4">
            {["Rojo", "Verde", "Azul", "Amarillo"].map((color, i) => (
              <div key={i} className="flex items-center space-x-2">
                {/* 🔘 Radio para marcar la respuesta correcta */}
                <input
                  type="radio"
                  name={`correcta-${index}`}
                  checked={p.correcta === i}
                  onChange={() => handleChange(index, "correcta", i)}
                />
                {/* ✏️ Campo para texto de la respuesta */}
                <input
                  type="text"
                  placeholder={`Respuesta ${color}`}
                  value={p.respuestas[i]}
                  onChange={(e) => handleChange(index, `${i}`, e.target.value)}
                  className="flex-1 border px-3 py-2 rounded"
                />
              </div>
            ))}
          </div>
        </div>
      ))}

      {/* ➕ Botón para agregar nueva pregunta */}
      <button
        onClick={handleAgregarPregunta}
        className="bg-purple-500 text-white px-4 py-2 rounded hover:bg-purple-600"
      >
        Agregar Pregunta
      </button>
    </div>
  );
}