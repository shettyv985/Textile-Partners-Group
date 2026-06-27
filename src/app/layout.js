import "./globals.css";
import ClientLayout from "@/client-layout";

export const metadata = {
  title: "Textile Partners Group | OEM & ODM Garment Manufacturing",
  description:
    "Kyrgyzstan-based B2B garment product development, OEM manufacturing, ODM design and private-label production for fashion brands worldwide.",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body>
        <ClientLayout>{children}</ClientLayout>
      </body>
    </html>
  );
}
