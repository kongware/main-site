"use client"

import { useState, type FormEvent } from "react"
import { Send, Mail, Phone } from "lucide-react"

export function Contact() {
  const [status, setStatus] = useState<"idle" | "sending" | "success" | "error">("idle")

  async function handleSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault()
    const form = e.currentTarget
    const formData = new FormData(form)
    const name = formData.get("name") as string
    const email = formData.get("email") as string
    const subject = formData.get("subject") as string
    const message = formData.get("message") as string

    if (!name || !email || !subject || !message) {
      setStatus("error")
      setTimeout(() => setStatus("idle"), 4000)
      return
    }

    setStatus("sending")

    try {
      // EmailJS integration
      const emailjs = await import("@emailjs/browser")
      emailjs.init("FDg9zbfq-NeTCeM4M")
      await emailjs.send("service_mbirtce", "template_88wbhip", {
        name,
        email,
        subject,
        message,
      })
      setStatus("success")
      form.reset()
      setTimeout(() => setStatus("idle"), 5000)
    } catch {
      setStatus("error")
      setTimeout(() => setStatus("idle"), 4000)
    }
  }

  return (
    <section id="contato" className="bg-background py-24 lg:py-32">
      <div className="mx-auto max-w-7xl px-6">
        <div className="mb-16 text-center">
          <p className="mb-3 text-sm font-medium uppercase tracking-widest text-secondary">
            Contato
          </p>
          <h2 className="text-balance text-3xl font-bold tracking-tight text-foreground md:text-4xl">
            Vamos conversar?
          </h2>
          <p className="mx-auto mt-4 max-w-2xl text-muted-foreground">
            Pronto para impulsionar sua empresa? Tem um projeto visionario? Nossa equipe
            esta pronta para co-criar a solucao ideal.
          </p>
        </div>

        <div className="mx-auto grid max-w-5xl grid-cols-1 gap-12 lg:grid-cols-5">
          {/* Contact info */}
          <div className="flex flex-col gap-6 lg:col-span-2">
            <div className="rounded-2xl border border-border bg-card p-6">
              <div className="mb-4 inline-flex rounded-xl bg-primary/10 p-3">
                <Mail className="h-5 w-5 text-primary" />
              </div>
              <h3 className="mb-1 font-semibold text-foreground">Email</h3>
              <a
                href="mailto:kongwarecia@gmail.com"
                className="text-sm text-muted-foreground transition-colors hover:text-primary"
              >
                kongwarecia@gmail.com
              </a>
            </div>

            <div className="rounded-2xl border border-border bg-card p-6">
              <div className="mb-4 inline-flex rounded-xl bg-secondary/10 p-3">
                <Phone className="h-5 w-5 text-secondary" />
              </div>
              <h3 className="mb-1 font-semibold text-foreground">WhatsApp</h3>
              <a
                href="https://wa.me/5531984152360"
                className="text-sm text-muted-foreground transition-colors hover:text-secondary"
              >
                (31) 98415-2360
              </a>
            </div>

            <div className="rounded-2xl border border-border bg-card p-6">
              <p className="text-sm leading-relaxed text-muted-foreground">
                Respondemos em ate 24 horas. Para projetos urgentes, entre em contato
                diretamente pelo WhatsApp.
              </p>
            </div>
          </div>

          {/* Form */}
          <div className="lg:col-span-3">
            <form
              onSubmit={handleSubmit}
              className="rounded-2xl border border-border bg-card p-8"
            >
              <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                <div>
                  <label
                    htmlFor="name"
                    className="mb-2 block text-sm font-medium text-foreground"
                  >
                    Nome
                  </label>
                  <input
                    type="text"
                    id="name"
                    name="name"
                    placeholder="Seu nome"
                    required
                    className="w-full rounded-lg border border-input bg-background px-4 py-3 text-sm text-foreground placeholder:text-muted-foreground focus:border-primary focus:outline-none focus:ring-2 focus:ring-primary/20"
                  />
                </div>
                <div>
                  <label
                    htmlFor="email"
                    className="mb-2 block text-sm font-medium text-foreground"
                  >
                    Email
                  </label>
                  <input
                    type="email"
                    id="email"
                    name="email"
                    placeholder="seu@email.com"
                    required
                    className="w-full rounded-lg border border-input bg-background px-4 py-3 text-sm text-foreground placeholder:text-muted-foreground focus:border-primary focus:outline-none focus:ring-2 focus:ring-primary/20"
                  />
                </div>
              </div>

              <div className="mt-5">
                <label
                  htmlFor="subject"
                  className="mb-2 block text-sm font-medium text-foreground"
                >
                  Assunto
                </label>
                <input
                  type="text"
                  id="subject"
                  name="subject"
                  placeholder="Sobre o que deseja falar?"
                  required
                  className="w-full rounded-lg border border-input bg-background px-4 py-3 text-sm text-foreground placeholder:text-muted-foreground focus:border-primary focus:outline-none focus:ring-2 focus:ring-primary/20"
                />
              </div>

              <div className="mt-5">
                <label
                  htmlFor="message"
                  className="mb-2 block text-sm font-medium text-foreground"
                >
                  Mensagem
                </label>
                <textarea
                  id="message"
                  name="message"
                  rows={5}
                  placeholder="Descreva seu projeto ou desafio..."
                  required
                  className="w-full resize-none rounded-lg border border-input bg-background px-4 py-3 text-sm text-foreground placeholder:text-muted-foreground focus:border-primary focus:outline-none focus:ring-2 focus:ring-primary/20"
                />
              </div>

              <button
                type="submit"
                disabled={status === "sending"}
                className="mt-6 inline-flex w-full items-center justify-center gap-2 rounded-lg bg-primary px-6 py-3.5 text-sm font-medium text-primary-foreground transition-all hover:bg-primary/90 disabled:opacity-60"
              >
                {status === "sending" ? (
                  "Enviando..."
                ) : (
                  <>
                    Enviar Mensagem
                    <Send className="h-4 w-4" />
                  </>
                )}
              </button>

              {status === "success" && (
                <p className="mt-4 text-center text-sm text-secondary">
                  Mensagem enviada com sucesso! Retornaremos em breve.
                </p>
              )}
              {status === "error" && (
                <p className="mt-4 text-center text-sm text-destructive">
                  Erro ao enviar. Por favor, tente novamente ou entre em contato
                  diretamente.
                </p>
              )}
            </form>
          </div>
        </div>
      </div>
    </section>
  )
}
