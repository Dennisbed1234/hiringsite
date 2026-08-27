export const metadata = {
  title: "We're Hiring — Remote (U.S.)",
  description: "U.S.-based remote job openings. Apply today.",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body style={{ margin: 0, fontFamily: "system-ui, sans-serif", background: "#0f1115", color: "#e6e6e6" }}>
        {children}
      </body>
    </html>
  );
}
