import React, { lazy, Suspense } from "react";
import Header from "./Header";
import Footer from "./Footer";
import ChatBot from "./ChatBot";

const OilGasScene = lazy(() => import("./OilGasScene"));

const Layout: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  return (
    <div className="scene-on relative flex flex-col min-h-screen">
      <Suspense fallback={null}>
        <OilGasScene />
      </Suspense>
      <Header />
      <main className="relative z-10 flex-1 pt-16">{children}</main>
      <Footer />
      <ChatBot />
    </div>
  );
};

export default Layout;
