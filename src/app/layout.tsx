import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "UploadKon — Share files with a cleaner interface",
  description: "Persian file & image host — uploadkon.ir. Guest upload, no account, no API key.",
  keywords: ["file sharing", "UploadKon", "file uploader"],
  icons: { icon: "/favicon.svg", apple: "/icon.svg" },
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return <html lang="en"><body>{children}</body></html>;
}
