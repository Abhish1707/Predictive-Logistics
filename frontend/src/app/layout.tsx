import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";
import DashboardLayout from "@/components/DashboardLayout";

const inter = Inter({ subsets: ["latin"] });

export const metadata: Metadata = {
    title: "FreightPredict - AI Pricing Engine",
    description: "Predictive pricing for logistics",
};

export default function RootLayout({
    children,
}: Readonly<{
    children: React.ReactNode;
}>) {
    return (
        <html lang="en">
            <body className={inter.className}>
                <DashboardLayout>
                    {children}
                </DashboardLayout>
            </body>
        </html>
    );
}
