import { ThemeProvider } from "@/components/theme-provider";
import "./globals.css";
import Header from "@/components/Header";
import { ConvexClientProvider } from "./ConvexClientProvider";
import { ClerkProvider } from "@clerk/nextjs";
import { dark } from '@clerk/ui/themes'


export const metadata = {
  title: "Spott",
  description: "Discover and create amazing events",
};

export default function RootLayout({ children }) {
  return (
    <html
      lang="en" suppressHydrationWarning
    >
      <body className="bg-linear-to-br from-gray-950 via-zinc-900 to-stone-900" suppressHydrationWarning>
        <ThemeProvider
          attribute="class"
          defaultTheme="system"
          enableSystem
          disableTransitionOnChange
        >

          <ClerkProvider
            appearance={{
              theme: dark,
            }}
          >
            <ConvexClientProvider>
              <Header />
              <main className=" relative min-h-screen container mx-auto pt-40 md:pt-32">
                <div className="pointer-events-none absolute inset-0 -z-10 overflow-hidden">
                  <div className=" absolute top-0 left-1/4 w-75 h-75 rounded-full bg-pink-600/20 blur-3xl" />
                  <div className=" absolute bottom-0 right-1/4 w-75 h-75 rounded-full bg-orange-600/20 blur-3xl" />
                </div>

                <div className="relative z-10 min-h-[70vh]">
                  {children}
                </div>

                <footer className="border-t border-gray-800/50 py-8 px-6 max-w-7xl mx-auto">
                  <div className="text-sm text-gray-400">Made by dev-momin</div>
                </footer>

              </main>
            </ConvexClientProvider>
          </ClerkProvider>
        </ThemeProvider>
      </body>
    </html>
  );
}
