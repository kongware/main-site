import Image from "next/image"
import { ArrowRight } from "lucide-react"

export function Hero() {
  return (
    <section
      id="home"
      className="relative flex min-h-[90vh] items-center overflow-hidden bg-background pt-20"
    >
      {/* Subtle grid pattern */}
      <div className="pointer-events-none absolute inset-0 bg-[linear-gradient(to_right,hsl(var(--border))_1px,transparent_1px),linear-gradient(to_bottom,hsl(var(--border))_1px,transparent_1px)] bg-[size:4rem_4rem] opacity-30" />

      {/* Accent glow */}
      <div className="pointer-events-none absolute -top-40 left-1/2 h-[500px] w-[800px] -translate-x-1/2 rounded-full bg-primary/8 blur-3xl" />
      <div className="pointer-events-none absolute -bottom-40 right-0 h-[400px] w-[600px] rounded-full bg-secondary/6 blur-3xl" />

      <div className="relative z-10 mx-auto flex w-full max-w-7xl flex-col items-center gap-12 px-6 py-20 lg:flex-row lg:gap-16 lg:py-28">
        <div className="flex max-w-2xl flex-1 flex-col items-center text-center lg:items-start lg:text-left">
          <div className="mb-6 inline-flex items-center gap-2 rounded-full border border-border bg-muted px-4 py-1.5 text-sm text-muted-foreground">
            <span className="h-2 w-2 rounded-full bg-secondary" />
            Desenvolvimento de Software & Automacao
          </div>

          <h1 className="text-balance text-4xl font-bold leading-tight tracking-tight text-foreground md:text-5xl lg:text-6xl">
            Transformamos ideias em{" "}
            <span className="text-primary">solucoes digitais</span> de impacto
          </h1>

          <p className="mt-6 max-w-xl text-pretty text-lg leading-relaxed text-muted-foreground">
            Na Kongware, projetamos o amanha hoje. Combinamos expertise tecnica com visao
            estrategica para criar softwares e sistemas de automacao que impulsionam o seu
            negocio.
          </p>

          <div className="mt-10 flex flex-col gap-4 sm:flex-row">
            <a
              href="#servicos"
              className="inline-flex items-center justify-center gap-2 rounded-lg bg-primary px-8 py-3.5 text-sm font-medium text-primary-foreground transition-all hover:bg-primary/90 hover:shadow-lg hover:shadow-primary/20"
            >
              Explorar Solucoes
              <ArrowRight className="h-4 w-4" />
            </a>
            <a
              href="#sobre"
              className="inline-flex items-center justify-center gap-2 rounded-lg border border-border bg-background px-8 py-3.5 text-sm font-medium text-foreground transition-colors hover:bg-muted"
            >
              Conheca a Kongware
            </a>
          </div>

          {/* Trust indicators */}
          <div className="mt-12 flex items-center gap-8 text-sm text-muted-foreground">
            <div className="flex flex-col">
              <span className="text-2xl font-bold text-foreground">50+</span>
              <span>Projetos entregues</span>
            </div>
            <div className="h-8 w-px bg-border" />
            <div className="flex flex-col">
              <span className="text-2xl font-bold text-foreground">100%</span>
              <span>Satisfacao</span>
            </div>
            <div className="h-8 w-px bg-border" />
            <div className="flex flex-col">
              <span className="text-2xl font-bold text-foreground">24/7</span>
              <span>Suporte</span>
            </div>
          </div>
        </div>

        <div className="relative flex flex-1 items-center justify-center">
          <div className="relative">
            {/* Background card */}
            <div className="absolute -inset-4 rounded-3xl border border-border bg-card/50" />
            <div className="absolute -inset-4 rounded-3xl bg-primary/5" />
            <Image
              src="/images/logo.png"
              alt="Kongware - Gorila mascote representando forca e inovacao"
              width={400}
              height={400}
              className="relative z-10 rounded-2xl"
              priority
            />
          </div>
        </div>
      </div>
    </section>
  )
}
