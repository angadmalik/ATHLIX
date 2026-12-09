import type { Metadata } from "next";
import { Space_Grotesk, Plus_Jakarta_Sans, JetBrains_Mono } from "next/font/google";
import "./globals.css";
import { AuthProvider } from "@/components/providers/AuthProvider";

const spaceGrotesk = Space_Grotesk({
  variable: "--font-space-grotesk",
  subsets: ["latin"],
  weight: ["500", "600", "700"],
});

const plusJakarta = Plus_Jakarta_Sans({
  variable: "--font-plus-jakarta",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
});

const jetbrainsMono = JetBrains_Mono({
  variable: "--font-jetbrains-mono",
  subsets: ["latin"],
  weight: ["400", "500", "600"],
});

export const metadata: Metadata = {
  title: {
    default: "ATHLIX — Train Smart. Perform Strong.",
    template: "%s | ATHLIX",
  },
  description:
    "ATHLIX is an adaptive SportsTech training platform uniting Athlete Performance and Everyday Fitness with personalised, rules-based training plans.",
  keywords: [
    "ATHLIX",
    "SportsTech",
    "athletic performance",
    "everyday fitness",
    "training plan builder",
    "exercise library",
  ],
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      className={`${spaceGrotesk.variable} ${plusJakarta.variable} ${jetbrainsMono.variable} h-full antialiased dark`}
    >
      <body className="min-h-full flex flex-col bg-[#0B0B0D] text-white selection:bg-[#C6FF3D] selection:text-[#0B0B0D]">
        <AuthProvider>{children}</AuthProvider>
      </body>
    </html>
  );
}
