import type { Metadata } from "next";
import { Lato, Oswald, Montserrat } from "next/font/google";
import { Toaster } from "react-hot-toast";
import "./globals.css";

const lato = Lato({
  weight: ['300', '400', '700', '900'],
  variable: "--font-lato",
  subsets: ["latin"],
});

const oswald = Oswald({
  weight: ['400', '500', '600', '700'],
  variable: "--font-oswald",
  subsets: ["latin"],
});

const montserrat = Montserrat({
  weight: ['400', '500', '600', '700', '800'],
  variable: "--font-montserrat",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Get ₹1000 Free Gaming Credits - Shott Gaming Zone",
  description: "Register now and get ₹1000 free gaming credits at Shott - India's ultimate gaming destination! Play bowling, arcade, VR, go-karting & more!",
  keywords: "shott, gaming, bowling, arcade, offers, free credits, mumbai, pune, hyderabad",
  openGraph: {
    title: "Get ₹1000 Free Gaming Credits - Shott",
    description: "Register now and get ₹1000 free credits to play games!",
    type: "website",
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
        className={`${lato.variable} ${oswald.variable} ${montserrat.variable} antialiased`}
      >
        <Toaster 
          position="top-center"
          toastOptions={{
            duration: 3000,
            style: {
              background: '#0A1E3C',
              color: '#fff',
              fontWeight: '500',
            },
            success: {
              iconTheme: {
                primary: '#FFD700',
                secondary: '#0A1E3C',
              },
            },
          }}
        />
        {children}
      </body>
    </html>
  );
}
