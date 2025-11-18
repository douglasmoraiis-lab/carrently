/* trunk-ignore-all(prettier) */
import ReactDOM from "react-dom/client";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import App from "./App";
import BestService from "./pages/Best";
import WhyChooseUs from "./pages/WhyUs";
import Register from "./pages/Register";

const root = document.getElementById("root")!;

ReactDOM.createRoot(root).render(
  <BrowserRouter>
    <Routes>
      <Route path="/" element={<App />} />
      <Route path="/Best" element={<BestService />} />
      <Route path="/WhyUs" element={<WhyChooseUs />} />
      <Route path="/Register" element={<Register />} />
    </Routes>
  </BrowserRouter>
);
