import { useEffect } from "react";
import { Outlet, useLocation } from "react-router-dom";
import Header from "../UI/Headers";
import Footer from "../UI/Footer";

const AppLayout = () => {
  const { pathname } = useLocation();

  useEffect(() => {
    window.scrollTo(0, 0);
  }, [pathname]);

  return (
    <div className="layout">
      <Header />

      <main>
        <Outlet />
      </main>

      <Footer />
    </div>
  );
};

export default AppLayout;



