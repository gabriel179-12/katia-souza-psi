import { ArrowRight, CalendarDays, CheckCircle2, Clock, HeartHandshake, ShieldCheck } from "lucide-react";
import { Link } from "react-router-dom";

const topics = [
  "Como diferenciar limite firme de punição emocional",
  "A influência da comunicação dos adultos na segurança dos filhos",
  "Estratégias de reparação depois de conflitos familiares",
  "Rotinas que favorecem cooperação sem medo",
];

const benefits = [
  "Mais clareza para orientar crianças e adolescentes",
  "Ferramentas práticas para conversas difíceis",
  "Menos culpa e mais consistência na rotina familiar",
];

const testimonials = [
  ["Mariana A.", "A live me ajudou a enxergar disciplina como vínculo, não como controle."],
  ["Renata L.", "Conteúdo sensível, profundo e aplicável na vida real da família."],
  ["Juliana P.", "Saí com caminhos concretos para conversar melhor com meus filhos."],
];

const faqs = [
  ["Para quem é a live?", "Para mães, pais, cuidadores e profissionais interessados em educação emocional familiar."],
  ["A live será gravada?", "Sim. Participantes pagos receberão acesso temporário à gravação, conforme disponibilidade definida pela organização."],
  ["Como recebo o link?", "Após a inscrição e confirmação do pagamento, você recebe o link por email e entra no grupo oficial."],
];

export function LandingPage() {
  return (
    <main className="bg-[#FBFAF7] text-[#3F3428]">
      <section className="relative overflow-hidden border-b border-[#E8D9C3]">
        <div
          className="absolute inset-0 opacity-20"
          style={{
            backgroundImage:
              "url(https://images.unsplash.com/photo-1511895426328-dc8714191300?auto=format&fit=crop&w=1800&q=80)",
            backgroundSize: "cover",
            backgroundPosition: "center",
          }}
        />
        <div className="relative mx-auto grid min-h-[92vh] max-w-7xl items-center gap-10 px-5 py-12 md:grid-cols-[1.05fr_0.95fr]">
          <div>
            <span className="rounded-full border border-[#D9BE8A] bg-white/70 px-4 py-2 text-xs font-bold uppercase tracking-[0.2em] text-[#A17125]">
              Live online exclusiva
            </span>
            <h1 className="mt-6 max-w-3xl text-4xl font-semibold leading-tight md:text-6xl">
              Uma Disciplina Consciente na Saúde da Família ou Um Evento que Machuca?
            </h1>
            <p className="mt-6 max-w-2xl text-lg leading-8 text-[#6B563F]">
              Um encontro acolhedor e técnico para famílias que desejam construir limites
              com respeito, presença e segurança emocional.
            </p>
            <div className="mt-8 flex flex-wrap gap-3 text-sm font-semibold">
              <Info icon={<CalendarDays size={18} />} text="18 de junho de 2026" />
              <Info icon={<Clock size={18} />} text="20h, horário de Brasília" />
              <Info icon={<ShieldCheck size={18} />} text="Investimento R$ 49,90" />
            </div>
            <Link
              to="/inscricao"
              className="mt-9 inline-flex items-center gap-2 rounded-lg bg-[#9C6A22] px-6 py-4 font-semibold text-white shadow-lg shadow-[#9C6A22]/20 transition hover:bg-[#7D541C]"
            >
              Fazer inscrição <ArrowRight size={18} />
            </Link>
          </div>
          <div className="relative">
            <div className="absolute -left-4 top-8 h-24 w-24 rounded-full bg-[#D9BE8A]/40 blur-2xl" />
            <img
              src="https://images.unsplash.com/photo-1551836022-d5d88e9218df?auto=format&fit=crop&w=900&q=80"
              alt="Psicóloga em atendimento acolhedor"
              className="relative aspect-[4/5] w-full rounded-lg object-cover soft-shadow"
            />
          </div>
        </div>
      </section>

      <Section id="sobre" eyebrow="Sobre a psicóloga" title="Condução clínica, linguagem humana e foco na saúde familiar.">
        <div className="grid gap-8 md:grid-cols-[0.8fr_1.2fr]">
          <img
            src="https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&w=900&q=80"
            alt="Retrato profissional da psicóloga"
            className="aspect-[4/3] rounded-lg object-cover"
          />
          <div className="space-y-5 text-[#6B563F]">
            <p>
              Kátia Souza atua com escuta psicológica para famílias, fortalecendo vínculos,
              comunicação emocional e práticas de cuidado que respeitam a realidade de cada casa.
            </p>
            <p>
              Nesta live, ela une fundamentos da psicologia, exemplos cotidianos e orientação
              prática para que a disciplina deixe de ser um ponto de ruptura e se torne um
              recurso de desenvolvimento.
            </p>
          </div>
        </div>
      </Section>

      <Section eyebrow="Conteúdo" title="Tópicos abordados">
        <div className="grid gap-4 md:grid-cols-2">
          {topics.map((topic) => (
            <div key={topic} className="flex gap-3 rounded-lg border border-[#E6D8C4] bg-white p-5">
              <CheckCircle2 className="mt-1 shrink-0 text-[#B98839]" size={20} />
              <span className="font-medium">{topic}</span>
            </div>
          ))}
        </div>
      </Section>

      <Section eyebrow="Benefícios" title="O que você leva para a rotina">
        <div className="grid gap-4 md:grid-cols-3">
          {benefits.map((item) => (
            <div key={item} className="rounded-lg bg-[#EFE2CF] p-6">
              <HeartHandshake className="mb-5 text-[#9C6A22]" />
              <strong>{item}</strong>
            </div>
          ))}
        </div>
      </Section>

      <Section eyebrow="Depoimentos" title="Experiências de famílias participantes">
        <div className="grid gap-4 md:grid-cols-3">
          {testimonials.map(([name, text]) => (
            <blockquote key={name} className="rounded-lg border border-[#E6D8C4] bg-white p-6">
              <p className="leading-7 text-[#6B563F]">"{text}"</p>
              <cite className="mt-5 block font-semibold not-italic text-[#3F3428]">{name}</cite>
            </blockquote>
          ))}
        </div>
      </Section>

      <Section eyebrow="FAQ" title="Dúvidas frequentes">
        <div className="divide-y divide-[#E6D8C4] rounded-lg border border-[#E6D8C4] bg-white">
          {faqs.map(([question, answer]) => (
            <details key={question} className="group p-5">
              <summary className="cursor-pointer list-none font-semibold">{question}</summary>
              <p className="mt-3 leading-7 text-[#6B563F]">{answer}</p>
            </details>
          ))}
        </div>
      </Section>

      <section className="bg-[#3F3428] px-5 py-16 text-white">
        <div className="mx-auto flex max-w-5xl flex-col items-start justify-between gap-6 md:flex-row md:items-center">
          <div>
            <p className="text-sm font-bold uppercase tracking-[0.2em] text-[#D9BE8A]">Inscrições abertas</p>
            <h2 className="mt-3 text-3xl font-semibold">Reserve sua vaga na live.</h2>
          </div>
          <Link to="/inscricao" className="rounded-lg bg-[#D9BE8A] px-6 py-4 font-semibold text-[#3F3428]">
            Fazer inscrição
          </Link>
        </div>
      </section>
    </main>
  );
}

function Info({ icon, text }: { icon: React.ReactNode; text: string }) {
  return (
    <span className="inline-flex items-center gap-2 rounded-lg border border-[#E6D8C4] bg-white/80 px-4 py-3">
      {icon}
      {text}
    </span>
  );
}

function Section({
  id,
  eyebrow,
  title,
  children,
}: {
  id?: string;
  eyebrow: string;
  title: string;
  children: React.ReactNode;
}) {
  return (
    <section id={id} className="px-5 py-16 md:py-20">
      <div className="mx-auto max-w-6xl">
        <p className="text-sm font-bold uppercase tracking-[0.2em] text-[#A17125]">{eyebrow}</p>
        <h2 className="mt-3 mb-8 max-w-3xl text-3xl font-semibold md:text-4xl">{title}</h2>
        {children}
      </div>
    </section>
  );
}
