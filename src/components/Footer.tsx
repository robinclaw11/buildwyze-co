import Link from "next/link";

const footerLinks = {
  Solutions: [
    { label: "AI Decision Systems", href: "/solutions" },
    { label: "Workflow Automation", href: "/solutions" },
    { label: "System Integration", href: "/solutions" },
    { label: "AI Consulting", href: "/solutions" },
  ],
  Capabilities: [
    { label: "Automation Architecture", href: "/capabilities/automation-architecture" },
    { label: "Integration Architecture", href: "/capabilities/integration-architecture" },
    { label: "Supporting Engineering", href: "/capabilities/supporting-engineering" },
    { label: "AI Capabilities", href: "/capabilities/ai-capabilities" },
  ],
  Company: [
    { label: "About", href: "/company/about" },
    { label: "Our Process", href: "/company/process" },
    { label: "Career", href: "/company/career" },
    { label: "Contact", href: "/company/contact" },
  ],
};

export default function Footer() {
  return (
    <footer className="relative border-t border-white/5">
      <div className="max-w-7xl mx-auto px-6 py-16">
        <div className="grid grid-cols-2 md:grid-cols-5 gap-12">
          <div className="col-span-2">
            <Link href="/" className="flex items-center gap-2 mb-5">
              <div className="w-9 h-9 rounded-lg bg-gradient-to-br from-violet-500 to-cyan-500 flex items-center justify-center">
                <span className="text-white font-bold text-sm">B</span>
              </div>
              <span className="text-xl font-bold text-white tracking-tight">
                Build<span className="gradient-text">wyze</span>
              </span>
            </Link>
            <p className="text-white/30 text-sm leading-relaxed max-w-xs mb-6">
              We design and deploy AI-powered automation infrastructure that
              transforms how businesses operate.
            </p>
            <div className="flex items-center gap-3">
              {["LinkedIn", "X", "GitHub"].map((social) => (
                <a
                  key={social}
                  href="#"
                  className="w-9 h-9 rounded-lg border border-white/5 bg-white/[0.02] flex items-center justify-center text-white/30 hover:text-violet-400 hover:border-violet-500/20 transition-all duration-300"
                  aria-label={social}
                >
                  <span className="text-xs font-bold">{social[0]}</span>
                </a>
              ))}
            </div>
          </div>

          {Object.entries(footerLinks).map(([title, links]) => (
            <div key={title}>
              <h4 className="text-sm font-semibold text-white/60 mb-5 uppercase tracking-wider">
                {title}
              </h4>
              <ul className="space-y-3">
                {links.map((link) => (
                  <li key={link.label}>
                    <Link
                      href={link.href}
                      className="text-sm text-white/25 hover:text-white/60 transition-colors duration-300"
                    >
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        <div className="mt-16 pt-8 border-t border-white/5 flex flex-col sm:flex-row items-center justify-between gap-4">
          <p className="text-xs text-white/20">
            &copy; {new Date().getFullYear()} Buildwyze. All rights reserved.
          </p>
          <div className="flex items-center gap-6">
            <a href="#" className="text-xs text-white/20 hover:text-white/40 transition-colors">
              Privacy Policy
            </a>
            <a href="#" className="text-xs text-white/20 hover:text-white/40 transition-colors">
              Terms of Service
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}
