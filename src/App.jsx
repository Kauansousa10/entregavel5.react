import { Routes, Route } from "react-router-dom";
import Layout from "./layout/Layout";
import Home from "./pages/Home";
import Lista from "./pages/Lista";
import Detalhes from "./pages/Detalhes";

function App() {
  return (
    <Routes>
      <Route path="/" element={<Layout />}>
        <Route index element={<Home />} />
        <Route path="tarefas" element={<Lista />} />
        <Route path="item/:id" element={<Detalhes />} />
      </Route>
    </Routes>
  );
}

export default App;