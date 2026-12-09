import type { Metadata } from "next";
import type { ReactNode } from "react";
import "@/styles/tailwind.css";
import "@/styles/global.css";

export const metadata: Metadata = {
    title: "SHOMNU",
};

export default function RootLayout({ children }: { children: ReactNode }) {
    return (
        <html lang="ko">
            <body>{children}</body>
        </html>
    );
}
