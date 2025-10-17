import "./styles.css";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import TableNew from "./components/TableNew";
import PokemonDetail from "./components/PokemonDetail";

function App() {
  return (
    <Router>
      <Routes>
        <Route path="/" element={<TableNew />} />
        <Route path="/pokemon/:name" element={<PokemonDetail />} />
      </Routes>
    </Router>
  );
}

export default App;