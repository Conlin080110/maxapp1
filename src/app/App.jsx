import { Routes, Route, Navigate } from "react-router-dom";
import Home from "../pages/Home.jsx";
import DeliverySplit from "../pages/DeliverySplit.jsx";
import SettleUp from "../pages/SettleUp.jsx";
import PickFood from "../pages/PickFood.jsx";

export default function App() {
  return (
    <Routes>
      <Route path="/" element={<Home />} />
      <Route path="/delivery" element={<DeliverySplit />} />
      <Route path="/settle" element={<SettleUp />} />
      <Route path="/pick" element={<PickFood />} />
      <Route path="*" element={<Navigate to="/" replace />} />
    </Routes>
  );
}
