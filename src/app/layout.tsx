import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Anger Navigation System",
  description: "Hệ thống chuyển hóa cảm xúc giận dữ",
  viewport: "width=device-width, initial-scale=1, maximum-scale=1",
  themeColor: "#0b0d14",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="vi">
      <body>
        <div className="mx-auto max-w-[430px] min-h-dvh flex flex-col relative">
          {children}
        </div>
      </body>
    </html>
  );
}
