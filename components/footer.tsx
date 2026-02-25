import Image from "next/image"

export function Footer() {
  const year = new Date().getFullYear()

  return (
    <footer className="border-t border-border bg-card py-16">
      <div className="mx-auto max-w-7xl px-6">
        <div className="flex flex-col items-center gap-10 md:flex-row md:items-start md:justify-between">
          {/* Brand */}
          <div className="flex flex-col items-center md:items-start">
            <div className="flex items-center gap-3">
              <Image
                src="/images/logo_letter.png"
                alt="Kongware"
                width={36}
                height={36}
                className="rounded-lg"
              />
              <span className="text-lg font-semibold text-foreground">Kongware</span>
            </div>
            <p className="mt-4 max-w-xs text-center text-sm text-muted-foreground md:text-left">
              Conectando ideias, construindo o futuro. Solucoes em software e automacao
              para o seu negocio.
            </p>
          </div>

          {/* Navigation */}
          <div className="flex gap-16">
            <div>
              <h4 className="mb-4 text-sm font-semibold uppercase tracking-wider text-foreground">
                Navegacao
              </h4>
              <ul className="space-y-3">
                {[
                  { href: "#home", label: "Home" },
                  { href: "#sobre", label: "Sobre" },
                  { href: "#servicos", label: "Servicos" },
                  { href: "#cases", label: "Cases" },
                  { href: "#contato", label: "Contato" },
                ].map((link) => (
                  <li key={link.href}>
                    <a
                      href={link.href}
                      className="text-sm text-muted-foreground transition-colors hover:text-foreground"
                    >
                      {link.label}
                    </a>
                  </li>
                ))}
              </ul>
            </div>

            <div>
              <h4 className="mb-4 text-sm font-semibold uppercase tracking-wider text-foreground">
                Social
              </h4>
              <ul className="space-y-3">
                <li>
                  <a
                    href="https://discord.gg/AdT494T9Zc"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-sm text-muted-foreground transition-colors hover:text-foreground"
                  >
                    Discord
                  </a>
                </li>
                <li>
                  <a
                    href="https://github.com/kongware"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-sm text-muted-foreground transition-colors hover:text-foreground"
                  >
                    GitHub
                  </a>
                </li>
                <li>
                  <a
                    href="#"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-sm text-muted-foreground transition-colors hover:text-foreground"
                  >
                    LinkedIn
                  </a>
                </li>
              </ul>
            </div>
          </div>
        </div>

        <div className="mt-12 flex flex-col items-center justify-between gap-4 border-t border-border pt-8 md:flex-row">
          <p className="text-sm text-muted-foreground">
            &copy; {year} Kongware Cia. Todos os direitos reservados.
          </p>
          <p className="text-xs text-muted-foreground">
            Projetado por{" "}
            <a
              href="https://neuxxkk.github.io/portifolio"
              className="text-primary transition-colors hover:text-primary/80"
            >
              vitornms
            </a>
          </p>
        </div>
      </div>
    </footer>
  )
}
