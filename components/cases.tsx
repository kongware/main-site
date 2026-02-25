import { ArrowUpRight } from "lucide-react"

const cases = [
  {
    title: "Ecossistema de Gestao Integrada",
    tags: ["Automacao", "Gestao"],
    description:
      "Sistema integrado para a Padaria do Seu Ze, automatizando controle de estoque, gestao de vendas e pedidos.",
    color: "bg-secondary/10 text-secondary",
  },
  {
    title: "Plataforma Escola de Jiu-Jitsu",
    tags: ["Web", "E-commerce"],
    description:
      "Plataforma digital integrando gestao de alunos, pagamentos recorrentes, agendamento de aulas e loja virtual.",
    color: "bg-primary/10 text-primary",
  },
  {
    title: "Assistente Virtual Cognitivo",
    tags: ["IA Conversacional", "Suporte"],
    description:
      "Chatbot com processamento de linguagem natural avancado, elevando satisfacao e otimizando o suporte ao cliente.",
    color: "bg-secondary/10 text-secondary",
  },
]

export function Cases() {
  return (
    <section id="cases" className="bg-card py-24 lg:py-32">
      <div className="mx-auto max-w-7xl px-6">
        <div className="mb-16 text-center">
          <p className="mb-3 text-sm font-medium uppercase tracking-widest text-secondary">
            Portfolio
          </p>
          <h2 className="text-balance text-3xl font-bold tracking-tight text-foreground md:text-4xl">
            Projetos em Destaque
          </h2>
          <p className="mx-auto mt-4 max-w-2xl text-muted-foreground">
            Conhea alguns dos projetos que desenvolvemos com excelencia e dedicacao.
          </p>
        </div>

        <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
          {cases.map((item, index) => (
            <div
              key={index}
              className="group flex flex-col rounded-2xl border border-border bg-background p-8 transition-all duration-300 hover:border-primary/30 hover:shadow-lg hover:shadow-primary/5"
            >
              {/* Number indicator */}
              <span className="mb-6 text-5xl font-bold text-muted/60">
                {String(index + 1).padStart(2, "0")}
              </span>

              <div className="mb-4 flex flex-wrap gap-2">
                {item.tags.map((tag) => (
                  <span
                    key={tag}
                    className={`rounded-full px-3 py-1 text-xs font-medium ${item.color}`}
                  >
                    {tag}
                  </span>
                ))}
              </div>

              <h3 className="mb-3 text-xl font-semibold text-foreground">
                {item.title}
              </h3>

              <p className="mb-6 flex-1 text-sm leading-relaxed text-muted-foreground">
                {item.description}
              </p>

              <div className="mt-auto">
                <span className="inline-flex items-center gap-1.5 text-sm font-medium text-primary transition-colors group-hover:text-primary/80">
                  Ver detalhes
                  <ArrowUpRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                </span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
