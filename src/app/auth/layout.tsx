import { readThemeContext } from "@/lib/theme/server";
import "../globals.css";

export default async function AuthLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const { theme } = await readThemeContext();

  return (
    <html lang="en" data-theme={theme}>
      <body className="min-h-screen">{children}</body>
    </html>
  );
}
