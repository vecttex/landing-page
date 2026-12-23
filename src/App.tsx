import { Routes, Route, Navigate } from "react-router-dom";
import { Layout } from "./components/Layout";
import Home from "./pages/Home";
import Sobre from "./pages/Sobre";
import Servicos from "./pages/Servicos";
import Pay from "./pages/Pay";
import NotFound from "./pages/NotFound";

export default function App() {
  return (
    <Routes>
      <Route element={<Layout />}>
        <Route path="/" element={<Home />} />
        <Route path="/sobre" element={<Sobre />} />
        <Route path="/servicos" element={<Servicos />} />
        {/* A página de contato virou a janelinha de orçamento — links
            antigos caem na home com a janelinha aberta. */}
        <Route
          path="/contato"
          element={<Navigate to="/?orcamento=1" replace />}
        />
        {/* O processo passou a ser uma seção de Serviços — links antigos seguem válidos */}
        <Route
          path="/processo"
          element={<Navigate to="/servicos#processo" replace />}
        />
        <Route path="*" element={<NotFound />} />
      </Route>
      {/* Página escondida de pagamento: sem link no site principal,
          o endereço /pay é enviado só para quem vai assinar.
          Fica fora do Layout de propósito — sem header, sem footer,
          só o símbolo da Vecttex (sem link para a home). */}
      <Route path="/pay" element={<Pay />} />
    </Routes>
  );
}
