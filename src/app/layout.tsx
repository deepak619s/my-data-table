import "./globals.css";
import RootProviders from "../RootProviders";

export const metadata = { title: "Dynamic Data Table" };

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body>
        <RootProviders>{children}</RootProviders>
      </body>
    </html>
  );
}
