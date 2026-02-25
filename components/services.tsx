import {
  Code,
  Cog,
  Smartphone,
  Bot,
  Lightbulb,
  BarChart3,
} from "lucide-react"

const services = [
  {
    icon: Code,
    title: "Desenvolvimento de Software",
    description:
      "Softwares sob medida, perfeitamente alinhados com a vanguarda tecnologica e os objetivos do seu negocio.",
  },
  {
    icon: Cog,
    title: "Automacao Inteligente",
    description:
      "Solucoes de automacao com IA para otimizar fluxos de trabalho, liberar potencial humano e aumentar a produtividade.",
  },
  {
    icon: Smartphone,
    title: "Experiencias Web & Mobile",
    description:
      "Portais web dinamicos e aplicativos moveis intuitivos que engajam usuarios em jornadas digitais memoraveis.",
  },
  {
    icon: Bot,
    title: "Chatbots Avancados",
    description:
      "Assistentes virtuais com IA que oferecem interacoes fluidas, personalizadas e eficientes para seu atendimento.",
  },
  {
    icon: Lightbulb,
    title: "Consultoria Tecnologica",
    description:
      "Rotas de inovacao personalizadas para garantir que sua empresa esteja sempre a frente no ecossistema tecnologico.",
  },
  {
    icon: BarChart3,
    title: "Inteligencia de Dados & Ads",
    description:
      "Dados brutos em insights acionaveis e campanhas otimizadas com precisao algoritmica para resultados exponenciais.",
  },
]

export function Services() {
  return (
    <section id="servicos" className="bg-background py-24 lg:py-32">
      <div className="mx-auto max-w-7xl px-6">
        <div className="mb-16 text-center">
          <p className="mb-3 text-sm font-medium uppercase tracking-widest text-secondary">
            Servicos
          </p>
          <h2 className="text-balance text-3xl font-bold tracking-tight text-foreground md:text-4xl">
            Nossas Solucoes
          </h2>
          <p className="mx-auto mt-4 max-w-2xl text-muted-foreground">
            Oferecemos um portfolio completo de servicos para impulsionar a transformacao
            digital do seu negocio.
          </p>
        </div>

        <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
          {services.map((service) => (
            <div
              key={service.title}
              className="group rounded-2xl border border-border bg-card p-8 transition-all duration-300 hover:border-primary/30 hover:shadow-lg hover:shadow-primary/5"
            >
              <div className="mb-6 inline-flex rounded-xl bg-primary/10 p-3">
                <service.icon className="h-6 w-6 text-primary" />
              </div>
              <h3 className="mb-3 text-lg font-semibold text-foreground">
                {service.title}
              </h3>
              <p className="text-sm leading-relaxed text-muted-foreground">
                {service.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
