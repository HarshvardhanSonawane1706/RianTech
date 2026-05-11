import { Link } from "@tanstack/react-router";
import { Github, Twitter, Linkedin, Mail } from "lucide-react";
import logo from "@/assets/logo.png";

export function Footer() {
  return (
    <footer className="relative mt-32 border-t border-border/50">
      <div className="absolute inset-x-0 -top-px h-px bg-gradient-to-r from-transparent via-primary/50 to-transparent" />
      <div className="mx-auto max-w-7xl px-6 py-12 grid gap-10 md:grid-cols-4">
        <div className="md:col-span-2">
          <div className="flex items-center gap-2">
            <img src={logo} alt="Rian Tech logo" className="h-8 w-8 object-contain" />
            <span className="font-bold text-lg">Rian<span className="text-gradient">Tech</span></span>
          </div>
          <p className="mt-3 text-sm text-muted-foreground max-w-sm">
            Engineering software, web & mobile experiences that move businesses forward.
          </p>
          <div className="flex gap-3 mt-4">
            {[Github, Twitter, Linkedin, Mail].map((Icon, i) => (
              <a key={i} href="#" className="h-9 w-9 rounded-lg glass flex items-center justify-center hover:text-primary hover:scale-110 transition-all">
                <Icon className="h-4 w-4" />
              </a>
            ))}
          </div>
        </div>
        <div>
          <h4 className="font-semibold mb-3">Navigate</h4>
          <ul className="space-y-2 text-sm text-muted-foreground">
            <li><Link to="/" className="hover:text-primary">Home</Link></li>
            <li><Link to="/plans" className="hover:text-primary">Plans</Link></li>
            <li><Link to="/work" className="hover:text-primary">Work</Link></li>
            <li><Link to="/contact" className="hover:text-primary">Contact</Link></li>
          </ul>
        </div>
        <div>
          <h4 className="font-semibold mb-3">Contact</h4>
          <ul className="space-y-2 text-sm text-muted-foreground">
            <li>hello@riantech.io</li>
            <li>+91 7722035900</li>
            <li>Remote · Worldwide</li>
          </ul>
        </div>
      </div>
      <div className="border-t border-border/50 py-5 text-center text-xs text-muted-foreground">
        © {new Date().getFullYear()} Rian Tech. Crafted with precision.
      </div>
    </footer>
  );
}
