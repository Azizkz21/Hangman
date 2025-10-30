import React from "react";
import Header from "./Header";
import Footer from "./Footer";

interface LayoutProps {
  children?: React.ReactNode;
  isLoser: boolean;
  isWinner: boolean;
}

export default function Layout({ children, isLoser, isWinner }: LayoutProps) {
  return (
    <>
      <Header isLoser={isLoser} isWinner={isWinner} />
      <main className="relative flex flex-col items-center justify-center mx-auto my-0 max-w-desk">
        {children}
      </main>
      <Footer />
    </>
  );
}
