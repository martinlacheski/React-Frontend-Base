import { Outlet } from "react-router";
import { Footer } from "../components/Footer";
import { Header } from "../components/Header";

export const AppLayout = () => {
  return (
    <div className="min-h-screen bg-background">
      <Header />

      <Outlet />

      <Footer />
    </div>
  );
};
