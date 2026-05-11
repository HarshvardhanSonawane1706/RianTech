import { Outlet, Link, createRootRoute, HeadContent, Scripts } from "@tanstack/react-router";
import { Navbar } from "../components/Navbar";
import { Footer } from "../components/Footer";
import { Background } from "../components/Background";
import { Toaster } from "sonner";

import appCss from "../styles.css?url";

function NotFoundComponent() {
  return (
    <div className="flex min-h-screen items-center justify-center px-4">
      <div className="max-w-md text-center">
        <h1 className="text-8xl font-bold text-gradient">404</h1>
        <h2 className="mt-4 text-xl font-semibold">Lost in the matrix</h2>
        <p className="mt-2 text-sm text-muted-foreground">The page you're looking for doesn't exist.</p>
        <div className="mt-6">
          <Link to="/" className="inline-flex items-center justify-center rounded-lg bg-gradient-primary px-5 py-2.5 text-sm font-medium text-primary-foreground shadow-neon">
            Go home
          </Link>
        </div>
      </div>
    </div>
  );
}

export const Route = createRootRoute({
  head: () => ({
    meta: [
      { charSet: "utf-8" },
      { name: "viewport", content: "width=device-width, initial-scale=1" },
      { title: "Rian Tech — Software, Web & Mobile Development" },
      { name: "description", content: "Rian Tech builds custom software, websites, web applications and mobile apps for ambitious businesses." },
      { property: "og:title", content: "Rian Tech — Software, Web & Mobile Development" },
      { property: "og:description", content: "Rian Tech builds custom software, websites, web applications and mobile apps for ambitious businesses." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
      { name: "twitter:title", content: "Rian Tech — Software, Web & Mobile Development" },
      { name: "twitter:description", content: "Rian Tech builds custom software, websites, web applications and mobile apps for ambitious businesses." },
      { property: "og:image", content: "https://storage.googleapis.com/gpt-engineer-file-uploads/KiEqer63GYcvEWDbm06VSzhCTG22/social-images/social-1777806341513-logo_1.webp" },
      { name: "twitter:image", content: "https://storage.googleapis.com/gpt-engineer-file-uploads/KiEqer63GYcvEWDbm06VSzhCTG22/social-images/social-1777806341513-logo_1.webp" },
    ],
    links: [{ rel: "stylesheet", href: appCss }],
  }),
  shellComponent: RootShell,
  component: RootComponent,
  notFoundComponent: NotFoundComponent,
});

function RootShell({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <head><HeadContent /></head>
      <body>{children}<Scripts /></body>
    </html>
  );
}

function RootComponent() {
  return (
    <>
      <Background />
      <Navbar />
      <main className="pt-28">
        <Outlet />
      </main>
      <Footer />
      <Toaster theme="dark" position="bottom-right" richColors closeButton />
    </>
  );
}
