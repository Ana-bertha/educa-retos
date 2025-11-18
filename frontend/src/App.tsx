import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import LoginPage from "@/pages/LoginPage";
import TeacherDashboard from "@/components/ui/TeacherDashboard";
import GameCreator from "@/components/ui/GameCreator";
import GameCreatorWrapper from "@/components/ui/GameCreatorWrapper";
import GameLobby from "./components/ui/GameLobby";
import JoinGame from "@/components/ui/JoinGame";



function App() {
  return (
    <Router>
      <Routes>
      <Route path="/lobby/:pin" element={<GameLobby />} />

        <Route path="/" element={<LoginPage />} />
        <Route path="/docente" element={<TeacherDashboard />} />

    <Route path="/crear-juego" element={<GameCreatorWrapper />} />
        <Route path="/unirse" element={<JoinGame />} />


      </Routes>
    </Router>
  );
}

export default App;
