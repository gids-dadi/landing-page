import type { Metadata } from "next";
import localFont from "next/font/local";
import "../styles/globals.css";
import NavBar from "@/components/navBar";



// Font definitions
const poppinsBlack = localFont({
  weight: "100 200 300 400 500 600 700 800 900",
  src: "../assets/fonts/Poppins-Black.ttf",
  variable: "--font-poppins-black",
});
const poppinsLight = localFont({
  weight: "100 200 300 400 500 600 700 800 900",
  src: "../assets/fonts/Poppins-Light.ttf",
  variable: "--font-poppins-light",
});
const poppinsMedium = localFont({
  weight: "100 200 300 400 500 600 700 800 900",
  src: "../assets/fonts/Poppins-Medium.ttf",
  variable: "--font-poppins-medium",
});
const poppinsRegular = localFont({
  weight: "100 200 300 400 500 600 700 800 900",
  src: "../assets/fonts/Poppins-Regular.ttf",
  variable: "--font-poppins-regular",
});
const poppinsBold = localFont({
  weight: "100 200 300 400 500 600 700 800 900",
  src: "../assets/fonts/Poppins-Bold.ttf",
  variable: "--font-poppins-bold",
});

export const metadata: Metadata = {
  title: "Stripe Landing Page",
  description: "A modern landing page built with Next.js and Tailwind CSS",
  icons: {
    icon: "/logo.svg",
  },
};


export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body
        className={`${poppinsBlack.variable} ${poppinsBold.variable} ${poppinsLight.variable} ${poppinsMedium.variable} ${poppinsRegular.variable} antialiased`}
      >
        <main className="p-5 flex flex-col gap-y-10">
          <NavBar/>
        {children}
        </main>
      </body>
    </html>
  );
}
