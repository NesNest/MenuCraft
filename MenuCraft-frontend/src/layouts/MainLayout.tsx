import { Header } from "../components/Header/Header.tsx";
import { Footer } from "../components/Footer/Footer.tsx";
import { Card } from "../components/Card/Card.tsx";
// import { Children } from "react";

const MainLayout = ({ children }: { children: React.ReactNode }) => {
  return (
    <>
      <Header />
      <Card>
        <main>{children}</main>
      </Card>
      <Footer />
    </>
  );
};

export default MainLayout;
