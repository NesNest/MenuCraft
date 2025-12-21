import { Routes, Route } from "react-router-dom";
import MainLayout from "../layouts/MainLayout.tsx";
import Home from "../pages/Home/Home.tsx";
function App() {
  return (
    <Routes>
      <Route path="/" element={<MainLayout />}>
        <Route index element={<Home />} />
        {/* <Route path="login" element={<Login />} /> */}
      </Route>
    </Routes>
  );
}

export default App;
