import type { Metadata } from "next";
import type { ReactNode } from "react";
import { SessionProvider } from "@/components/session-provider";
import "@/styles/tailwind.css";
import "shomnu-global.css";

export const metadata: Metadata = {
    title: "SHOMNU",
};

export default function RootLayout({ children }: { children: ReactNode }) {
    return (
        <html lang="ko">
            <body>
                <SessionProvider>{children}</SessionProvider>
            </body>
        </html>
    );
}
