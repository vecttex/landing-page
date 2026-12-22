import { ArrowRight, Check, X } from "lucide-react";
import { Eyebrow, GlowOrb, Reveal } from "../components/ui";
import { LogoMark } from "../components/Logo";
import { DocumentMeta } from "../components/DocumentMeta";
import { WhatsAppGlyph } from "../components/WhatsAppFab";
import { SITE, waLink } from "../config/site";

/* -------------------------------------------------------------------------
 * Página escondida de pagamento (/pay).
 *
 * Nenhum link do site principal aponta para cá: o endereço é enviado
 * diretamente para quem já aprovou o site e vai assinar um plano.
 *
 * TODO(gateway): quando a conta do gateway de pagamento (Asaas) estiver
 * criada, cole aqui os links de assinatura de cada plano. Enquanto a
 * constante estiver vazia, o botão fica desabilitado — nenhum outro
 * trecho da página precisa mudar.
 * ---------------------------------------------------------------------- */
const LINKS_ASSINATURA = {
  essencial: "",
  completo: "https://www.asaas.com/000/c/q3bsunjcmwm6if1h",
} as const;

type Item = { texto: string; incluso: boolean };

const ITENS_BASE: Item[] = [
  { texto: "Site profissional sob medida", incluso: true },
  { texto: "Otimizado para celular e computador", incluso: true },
  {
    texto: "Botão de WhatsApp com mensagem pronta por tratamento",
    incluso: true,
  },
  { texto: 'Mapa com "Como chegar"', incluso: true },
  { texto: "Publicação do site no ar", incluso: true },
  { texto: "Hospedagem e domínio inclusos", incluso: true },
];

type Plano = {
  id: keyof typeof LINKS_ASSINATURA;
  nome: string;
  precoAntigo: string;
  preco: string;
  detalhePreco: string;
  destaque?: boolean;
  itens: Item[];
};

const PLANOS: Plano[] = [
  {
    id: "essencial",
    nome: "Plano Essencial",
    precoAntigo: "De R$ 1.497",
    preco: "R$ 997",
    detalhePreco: "pagamento único + R$ 97/mês para manter o site no ar",
    itens: [
      ...ITENS_BASE,
      {
        texto:
          "Suporte para alterações e ajustes no site (após o primeiro mês, cobrado à parte)",
        incluso: true,
      },
      { texto: "Relatório de visitas e cliques no site", incluso: false },
    ],
  },
  {
    id: "completo",
    nome: "Plano Completo",
    precoAntigo: "De R$ 397/mês",
    preco: "R$ 297/mês",
    detalhePreco: "sem custo inicial",
    destaque: true,
    itens: [
      ...ITENS_BASE,
      {
        texto: "Suporte para alterações e ajustes no site sempre disponível",
        incluso: true,
      },
      { texto: "Relatório de visitas e cliques no site", incluso: true },
    ],
  },
];

function BotaoAssinar({ plano }: { plano: Plano }) {
  const link = LINKS_ASSINATURA[plano.id];
  const cls =
    "group inline-flex w-full items-center justify-center gap-2.5 rounded-full px-6 py-3.5 text-[14px] font-semibold tracking-[-0.01em] transition-all duration-300";

  if (!link) {
    return (
      <button
        type="button"
        disabled
        aria-disabled="true"
        className={`${cls} cursor-not-allowed bg-accent/40 text-on-accent/70`}
      >
        Assinar o {plano.nome.replace("Plano ", "")}
        <ArrowRight className="h-4 w-4" />
      </button>
    );
  }

  return (
    <a
      href={link}
      target="_blank"
      rel="noreferrer"
      className={`${cls} btn-glow bg-accent text-on-accent hover:-translate-y-0.5 hover:bg-accent-2 active:scale-[0.98]`}
    >
      Assinar o {plano.nome.replace("Plano ", "")}
      <ArrowRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-0.5" />
    </a>
  );
}

function CardPlano({ plano, delay }: { plano: Plano; delay: number }) {
  return (
    <Reveal delay={delay} className="h-full">
      <article
        className={`relative flex h-full flex-col rounded-[28px] border p-7 transition-all duration-500 hover:-translate-y-1 sm:p-9 ${
          plano.destaque
            ? "border-accent/50 bg-gradient-to-br from-surface via-ink-2 to-ink-2"
            : "border-line bg-surface/45 hover:border-line-2"
        }`}
      >
        <div className="flex flex-wrap items-center gap-2">
          <span className="rounded-full border border-accent/30 bg-accent/10 px-3 py-1 font-label text-[9.5px] uppercase tracking-[0.18em] text-gold-soft">
            Condição de lançamento
          </span>
          {plano.destaque && (
            <span className="rounded-full bg-accent px-3 py-1 font-label text-[9.5px] font-semibold uppercase tracking-[0.18em] text-on-accent">
              Mais escolhido
            </span>
          )}
        </div>

        <h2 className="mt-6 font-display text-[1.65rem] font-semibold leading-tight tracking-[-0.02em] text-fg">
          {plano.nome}
        </h2>

        <p className="mt-4 text-[14px] text-muted line-through">
          {plano.precoAntigo}
        </p>
        <p className="font-display text-[clamp(2.4rem,6vw,3.2rem)] font-semibold leading-none tracking-[-0.03em]">
          <span className="text-gradient">{plano.preco}</span>
        </p>
        <p className="mt-3 text-[14px] leading-relaxed text-muted">
          {plano.detalhePreco}
        </p>

        <ul className="mt-7 flex-1 space-y-3 border-t border-line pt-7">
          {plano.itens.map((item) => (
            <li key={item.texto} className="flex items-start gap-3">
              <span
                className={`mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full border ${
                  item.incluso
                    ? "border-accent/30 bg-accent/10 text-gold-text"
                    : "border-line-2/60 text-muted"
                }`}
              >
                {item.incluso ? (
                  <Check className="h-3 w-3" strokeWidth={3} />
                ) : (
                  <X className="h-3 w-3" strokeWidth={3} />
                )}
              </span>
              <span
                className={`text-[14px] leading-snug ${
                  item.incluso ? "text-fg/85" : "text-muted"
                }`}
              >
                {item.texto}
              </span>
            </li>
          ))}
        </ul>

        <div className="mt-8">
          <BotaoAssinar plano={plano} />
        </div>
      </article>
    </Reveal>
  );
}

export default function Pay() {
  return (
    <div className="relative min-h-screen bg-ink">
      <DocumentMeta />
      {/* Barra preta do topo igual à do site, mas sem navegação: só a
          assinatura da Vecttex — símbolo + nome (sem link — clicar não
          leva para a home) — e o botão de WhatsApp. Sem footer. */}
      <header className="fixed inset-x-0 top-0 z-[60] border-b border-line/70 bg-ink/80 backdrop-blur-xl">
        <div className="mx-auto flex h-[84px] w-full max-w-[1200px] items-center justify-between px-5 sm:px-8">
          <span className="flex items-center gap-[3px]" aria-label={SITE.name}>
            <LogoMark className="h-[53px] w-auto" />
            <img
              src={SITE.wordmark.dark}
              alt={SITE.name}
              className="h-[28px] w-auto"
            />
          </span>
          <a
            href={waLink(
              "Olá! Vim pela página de planos da Vecttex e quero falar sobre a assinatura do meu site.",
            )}
            target="_blank"
            rel="noreferrer"
            className="inline-flex items-center gap-2 rounded-full bg-wa px-5 py-2.5 text-[13px] font-semibold text-on-wa transition-all duration-300 hover:-translate-y-0.5 hover:brightness-110 active:scale-[0.98]"
          >
            <WhatsAppGlyph className="h-4 w-4" />
            WhatsApp
          </a>
        </div>
      </header>
      <section className="relative overflow-hidden px-5 pb-20 pt-36 sm:px-8 md:pb-28 md:pt-44">
        <div className="grid-lines mask-fade-b absolute inset-0 opacity-50" />
        <GlowOrb className="-top-40 left-1/2 -translate-x-1/2" size={680} />
        <div className="relative mx-auto w-full max-w-[980px]">
        <div className="mx-auto max-w-2xl text-center">
          <Reveal>
            <Eyebrow>Planos Vecttex</Eyebrow>
          </Reveal>
          <Reveal delay={0.06}>
            <h1 className="mt-5 font-display text-[clamp(2rem,5vw,3.35rem)] font-semibold leading-[1.04] tracking-[-0.03em] text-fg">
              Escolha o plano do seu site
            </h1>
          </Reveal>
          <Reveal delay={0.12}>
            <p className="mt-5 text-[15.5px] leading-relaxed text-muted md:text-base">
              Assine o plano que combina com a sua empresa e a gente coloca o
              seu site no ar, no seu domínio.
            </p>
          </Reveal>
        </div>

          <div className="mt-12 grid gap-6 md:mt-16 md:grid-cols-2">
            {PLANOS.map((plano, i) => (
              <CardPlano key={plano.id} plano={plano} delay={0.08 + i * 0.08} />
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
