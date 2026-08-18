import "./globals.css";

export const metadata = {
  title: "Pecan",
  description:
    "Processor and Ecash Console for Alternative Numeraires — a cash counter for a Cashu mint.",
};

export const viewport = {
  viewportFit: "cover",
  colorScheme: "light dark",
  themeColor: [
    { media: "(prefers-color-scheme: light)", color: "#fcfcfc" },
    { media: "(prefers-color-scheme: dark)", color: "#121212" },
  ],
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
