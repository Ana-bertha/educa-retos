const express = require("express");
const http = require("http");
const { Server } = require("socket.io");
const cors = require("cors");


const app = express();
app.use(cors());

const server = http.createServer(app);
const io = new Server(server, {
  cors: {
    origin: "*",
    methods: ["GET", "POST"]
  }
});

// Aquí se guardan las partidas activas
const partidas = {}; 
/*
  Formato:
  partidas[PIN] = {
    hostId: "socketID",
    jugadores: [
      { id: "socketID", nombre: "Ana", puntaje: 0 }
    ],
    preguntas: [...],
    preguntaActual: 0
  }
*/

io.on("connection", (socket) => {
  console.log("Cliente conectado:", socket.id);

  // --- 1. El HOST crea la partida ---
  socket.on("crear_partida", ({ pin, preguntas }) => {
    partidas[pin] = {
      hostId: socket.id,
      jugadores: [],
      preguntas,
      preguntaActual: 0
    };

    socket.join(pin);
    console.log("Partida creada con PIN:", pin);
  });

  // --- 2. Un jugador se une ---
  socket.on("unirse", ({ pin, nombre }) => {
    if (!partidas[pin]) {
      socket.emit("pin_invalido");
      return;
    }

    const jugador = {
      id: socket.id,
      nombre,
      puntaje: 0
    };

    partidas[pin].jugadores.push(jugador);
    socket.join(pin);

    // Notificar al host
    io.to(partidas[pin].hostId).emit("jugador_nuevo", jugador);

    console.log(`${nombre} se unió a la partida ${pin}`);
  });

  // --- 3. El host envía una pregunta ---
  socket.on("enviar_pregunta", ({ pin }) => {
    const partida = partidas[pin];
    if (!partida) return;

    const pregunta = partida.preguntas[partida.preguntaActual];

    // Enviar pregunta a todos los jugadores
    io.to(pin).emit("nueva_pregunta", pregunta);
  });

  // --- 4. Jugador envía respuesta ---
  socket.on("respuesta_jugador", ({ pin, respuesta }) => {
    const partida = partidas[pin];
    if (!partida) return;

    const pregunta = partida.preguntas[partida.preguntaActual];

    const jugador = partida.jugadores.find(j => j.id === socket.id);

    if (!jugador) return;

    // Comprobar respuesta
    if (respuesta === pregunta.correcta) {
      jugador.puntaje += 100;
    }

    console.log(`Jugador ${jugador.nombre} respondió: ${respuesta}`);

    // Notificar al host
    io.to(partida.hostId).emit("respuesta_recibida", {
      jugador: jugador.nombre,
      respuesta
    });
  });

  // --- 5. El host pasa a la siguiente pregunta ---
  socket.on("siguiente_pregunta", ({ pin }) => {
    const partida = partidas[pin];
    if (!partida) return;

    partida.preguntaActual++;

    if (partida.preguntaActual >= partida.preguntas.length) {
      io.to(pin).emit("fin_juego", partida.jugadores);
      return;
    }

    const pregunta = partida.preguntas[partida.preguntaActual];
    io.to(pin).emit("nueva_pregunta", pregunta);
  });

  // --- 6. Desconexión ---
  socket.on("disconnect", () => {
    console.log("Cliente desconectado:", socket.id);
  });
});

server.listen(3000, () => {
  console.log("Servidor Socket.IO en http://localhost:3000");
});
