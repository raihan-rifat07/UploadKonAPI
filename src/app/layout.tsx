import type { Metadata } from "next";
import { Toaster } from "sileo";
import "./globals.css";

export const metadata: Metadata = {
  title: "UploadKon — Share files with a cleaner interface",
  description: "Persian file & image host — uploadkon.ir. Guest upload, no account, no API key.",
  keywords: ["file sharing", "UploadKon", "file uploader"],
  icons: { icon: "/logo-mark.svg", apple: "/logo-mark.svg" },
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return <html lang="en"><body>{children}<Toaster position="top-right" theme="system" options={{ fill: "#FFFDF8" }} /></body></html>;
}
