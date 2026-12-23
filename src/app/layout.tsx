import type { Metadata } from "next";
import CartData from "./context/CartContext";
import Navbar from "./components/Navbar";
import { Suspense } from "react";
import "./globals.css";


export const metadata: Metadata = {
  title: "Winter Trip | Home",
  description: "Winter Trip | Home",
  icons: {
    icon: "/icons/winter-trip-icon.ico"
  }
};

export default function RootLayout({ children }: LayoutProps<"/">) {

  return (
    <html
      lang="en"
      className={`h-full antialiased`}
    >
      <body className="min-h-full flex flex-col">
       <CartData>
        <Suspense fallback={null}>
            <Navbar />
        </Suspense>
        
        {children}
       </CartData>
      </body>
    </html>
  );
}
