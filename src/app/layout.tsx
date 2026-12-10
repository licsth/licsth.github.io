import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Linda Thelen",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en">
      <body className="dark:bg-slate-800">{children}</body>
    </html>
  );
}
