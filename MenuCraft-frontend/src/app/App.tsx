import { Routes, Route } from "react-router-dom";
import MainLayout from "../layouts/MainLayout.tsx";
import Home from "../pages/Home/Home.tsx";
// import { useState } from "react";
import ActiveWeek from "../pages/ActiveWeek/ActiveWeek.tsx";
import { useState } from "react";

type Week = {
  days: number;
};

function App() {
  const [activeWeek, setActiveWeek] = useState<Week | null>(null);
  return (
    <Routes>
      <Route
        path="/"
        element={
          <MainLayout>
            {activeWeek === null ? (
              <Home onCreateWeek={setActiveWeek} />
            ) : (
              <ActiveWeek week={activeWeek} />
            )}
          </MainLayout>
        }
      />
    </Routes>
  );
}

export default App;
