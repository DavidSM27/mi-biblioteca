//layout  raiz: envuelve todas las paginas
import Link from "next/link";
import "./globals.css";

export default function RootLayout({ children }) {
    return( 
        <html lang="es">
            <body className="p-8">
                <Link href="/" className="font-bold">
                Mi biblioteca
                </Link>
                <main className="mt-6">
                    {children}
                </main>
            </body>
        </html>
    );
}