import React from "react";
import Header from "./Header";
import Footer from "./Footer";
import ChatBot from "./ChatBot";

const Layout: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  return (
    <div className="flex flex-col min-h-screen">
      <Header />
      <main className="flex-1 pt-16">{children}</main>
      <Footer />
      <ChatBot />
    </div>
  );
};

export default Layout;
