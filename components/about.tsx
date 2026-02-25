import Image from "next/image"

export function About() {
  return (
    <section id="sobre" className="bg-card py-24 lg:py-32">
      <div className="mx-auto max-w-7xl px-6">
        <div className="mb-16 max-w-2xl">
          <p className="mb-3 text-sm font-medium uppercase tracking-widest text-secondary">
            Quem somos
          </p>
          <h2 className="text-balance text-3xl font-bold tracking-tight text-foreground md:text-4xl">
            Desvendando a Kongware
          </h2>
        </div>

        <div className="flex flex-col items-center gap-12 lg:flex-row lg:gap-20">
          <div className="w-full lg:w-5/12">
            <div className="overflow-hidden rounded-2xl border border-border">
              <Image
                src="/images/crew.png"
                alt="Equipe da Kongware em reuniao"
                width={600}
                height={400}
                className="h-auto w-full object-cover"
              />
            </div>
          </div>

          <div className="w-full lg:w-7/12">
            <div className="space-y-6 text-base leading-relaxed text-muted-foreground">
              <p>
                Somos arquitetos do futuro digital, apaixonados por tecnologia e inovacao.
                Na Kongware, nao apenas criamos softwares e sistemas de automacao -{" "}
                <strong className="text-foreground">
                  esculpimos experiencias
                </strong>{" "}
                que redefinem o possivel.
              </p>
              <p>
                Nossa missao e{" "}
                <strong className="text-foreground">
                  catalisar a transformacao digital
                </strong>
                , simplificando a complexidade, otimizando a performance e capacitando
                empresas a liderarem em seus setores. Combinamos expertise tecnica de ponta
                com uma abordagem consultiva e imersiva.
              </p>
              <p>
                Com um time de especialistas conectados as ultimas tendencias e tecnologias
                emergentes, estamos prontos para co-criar o futuro do seu negocio.
              </p>
            </div>

            <div className="mt-10 grid grid-cols-3 gap-6">
              <div className="rounded-xl border border-border bg-background p-5">
                <p className="text-2xl font-bold text-primary">8+</p>
                <p className="mt-1 text-sm text-muted-foreground">
                  Especialistas no time
                </p>
              </div>
              <div className="rounded-xl border border-border bg-background p-5">
                <p className="text-2xl font-bold text-primary">3+</p>
                <p className="mt-1 text-sm text-muted-foreground">
                  Anos de experiencia
                </p>
              </div>
              <div className="rounded-xl border border-border bg-background p-5">
                <p className="text-2xl font-bold text-primary">100%</p>
                <p className="mt-1 text-sm text-muted-foreground">
                  Compromisso total
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
