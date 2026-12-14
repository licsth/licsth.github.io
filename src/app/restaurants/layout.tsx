import { Fredoka, Nunito } from "next/font/google";
import "./restaurants.css";

const display = Fredoka({
  variable: "--font-fredoka",
  subsets: ["latin"],
});

const body = Nunito({
  variable: "--font-nunito",
  subsets: ["latin"],
});

export default function RestaurantsLayout({ children }: LayoutProps<"/restaurants">) {
  return (
    <div className={`restaurants ${display.variable} ${body.variable} flex min-h-dvh flex-col antialiased`}>
      {children}
    </div>
  );
}
