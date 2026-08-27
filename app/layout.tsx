import "./globals.css";

export const metadata = {
  title: "Career Opportunities | Remote U.S. Jobs",
  description:
    "Explore current remote job opportunities and apply for positions with our growing team.",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}