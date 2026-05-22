import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Return Policy Generator — Compliant Policies for E-commerce Stores",
  description: "Generate legally compliant return policies based on your product type, location, and local laws. Built for e-commerce store owners."
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <head>
        <meta charSet="utf-8" />
        <meta name="viewport" content="width=device-width, initial-scale=1" />
        <script defer src="https://umami.microtool.dev/script.js" data-website-id="c341ca27-8135-4797-a811-dc87eb40eaf7"></script>
      </head>
      <body className="bg-[#0d1117] text-[#c9d1d9] antialiased">
        {children}
      </body>
    </html>
  );
}
