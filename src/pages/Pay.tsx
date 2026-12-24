import { useState } from "react";
import { createPortal } from "react-dom";
import { ArrowRight, Check, X } from "lucide-react";
import { Eyebrow, GlowOrb } from "../components/ui";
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
  // Essencial tem dois links no Asaas, pagos em sequência na mesma
  // janela: primeiro a entrada (cobrança única de R$ 997) e logo em
  // seguida a ativação da mensalidade (assinatura de R$ 97/mês).
  essencialEntrada: "https://www.asaas.com/000/c/3ytz0i6er2y745b5",
  essencialMensalidade: "https://www.asaas.com/000/c/589fcsq3lnbiq0yc",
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
  id: "essencial" | "completo";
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
  const [aberto, setAberto] = useState(false);
  const [passo, setPasso] = useState<1 | 2 | 3>(1);
  const [aprovado, setAprovado] = useState(false);
  const cls =
    "group inline-flex w-full items-center justify-center gap-2.5 rounded-full px-6 py-3.5 text-[14px] font-semibold tracking-[-0.01em] transition-all duration-300";
  const rotulo = `Assinar o ${plano.nome.replace("Plano ", "")}`;

  return (
    <>
      {plano.id === "completo" ? (
        /* Completo é uma etapa só: assinar abre o Asaas em outra aba e
           a página já fica aguardando a confirmação, igual ao fim do
           fluxo do Essencial. */
        <a
          href={LINKS_ASSINATURA.completo}
          target="_blank"
          rel="noreferrer"
          onClick={() => {
            setPasso(3);
            setAprovado(false);
            setAberto(true);
          }}
          className={`${cls} btn-glow bg-accent text-on-accent hover:-translate-y-0.5 hover:bg-accent-2 active:scale-[0.98]`}
        >
          {rotulo}
          <ArrowRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-0.5" />
        </a>
      ) : (
        <button
          type="button"
          onClick={() => {
            setPasso(1);
            setAprovado(false);
            setAberto(true);
          }}
          className={`${cls} btn-glow bg-accent text-on-accent hover:-translate-y-0.5 hover:bg-accent-2 active:scale-[0.98]`}
        >
          {rotulo}
          <ArrowRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-0.5" />
        </button>
      )}

      {aberto &&
        createPortal(
        <div
          className={`fixed inset-0 z-[70] flex items-end justify-center p-4 sm:items-center ${aprovado ? "bg-ink/55 backdrop-blur-xl" : "bg-ink/70 backdrop-blur-sm"}`}
          role="dialog"
          aria-modal="true"
          aria-label={`Como funciona o ${plano.nome}`}
          onClick={() => setAberto(false)}
        >
          <div
            className={aprovado ? "contents" : "w-full max-w-md rounded-[28px] border border-line bg-surface p-7 shadow-2xl sm:p-8"}
            onClick={(e) => e.stopPropagation()}
          >
            {!aprovado && (
            <div className="flex items-start justify-between gap-4">
              <h3 className="font-display text-xl font-semibold tracking-[-0.02em] text-fg">
                {plano.nome}
              </h3>
              <button
                type="button"
                onClick={() => setAberto(false)}
                aria-label="Fechar"
                className="rounded-full border border-line p-1.5 text-muted transition hover:text-fg"
              >
                <X className="h-4 w-4" />
              </button>
            </div>
            )}

            {passo !== 3 && (
            <ol className="mt-6 space-y-5">
              <li className="flex gap-4">
                <span
                  className={`flex h-7 w-7 shrink-0 items-center justify-center rounded-full text-[13px] font-bold ${
                    passo === 1
                      ? "bg-accent text-on-accent"
                      : "border border-line-2 text-muted"
                  }`}
                >
                  {passo === 1 ? "1" : <Check className="h-3.5 w-3.5" strokeWidth={3} />}
                </span>
                <div>
                  <p className="text-[15px] font-semibold text-fg">
                    Entrada de R$ 997, uma única vez
                  </p>
                  <p className="mt-1 text-[14px] leading-relaxed text-muted">
                    É o valor do seu site profissional. Pague agora pelo
                    Pix, boleto ou cartão.
                  </p>
                </div>
              </li>
              <li className="flex gap-4">
                <span
                  className={`flex h-7 w-7 shrink-0 items-center justify-center rounded-full text-[13px] font-bold ${
                    passo === 2
                      ? "bg-accent text-on-accent"
                      : "border border-line-2 text-muted"
                  }`}
                >
                  2
                </span>
                <div>
                  <p className="text-[15px] font-semibold text-fg">
                    Mensalidade de R$ 97/mês para manter o site no ar
                  </p>
                  <p className="mt-1 text-[14px] leading-relaxed text-muted">
                    Com hospedagem e domínio inclusos. Depois de pagar a
                    entrada, ative a mensalidade aqui mesmo para deixar
                    tudo pronto.
                  </p>
                </div>
              </li>
            </ol>
            )}

            {passo === 3 &&
              (aprovado ? (
                <div className="fixed inset-0 z-[80] flex flex-col items-center justify-center px-6 text-center">
                  <style>{`@keyframes vt-pop{0%{transform:scale(0) rotate(-14deg);opacity:0}55%{transform:scale(1.18) rotate(3deg);opacity:1}75%{transform:scale(.94)}100%{transform:scale(1) rotate(0);opacity:1}}@keyframes vt-draw{to{stroke-dashoffset:0}}@keyframes vt-ring{0%{transform:scale(.65);opacity:.55}100%{transform:scale(1.9);opacity:0}}@keyframes vt-up{from{transform:translateY(18px);opacity:0}to{transform:translateY(0);opacity:1}}`}</style>
                  <div className="relative flex items-center justify-center">
                    <span className="absolute h-32 w-32 rounded-full border-4 border-green-400" style={{ animation: "vt-ring 1.1s .15s ease-out both" }} />
                    <span className="absolute h-32 w-32 rounded-full border-4 border-green-400" style={{ animation: "vt-ring 1.1s .45s ease-out both" }} />
                    <span
                      className="flex h-32 w-32 items-center justify-center rounded-full bg-green-500 shadow-[0_24px_70px_-12px_rgba(34,197,94,0.75)]"
                      style={{ animation: "vt-pop .7s cubic-bezier(.22,1,.36,1) both" }}
                    >
                      <svg viewBox="0 0 24 24" className="h-16 w-16" fill="none" stroke="#fff" strokeWidth={3.2} strokeLinecap="round" strokeLinejoin="round">
                        <path d="M4 12.5l5 5L20 6.5" strokeDasharray={24} strokeDashoffset={24} style={{ animation: "vt-draw .55s .35s ease forwards" }} />
                      </svg>
                    </span>
                  </div>
                  <p className="mt-9 font-display text-3xl font-semibold tracking-[-0.02em] text-white drop-shadow-lg" style={{ animation: "vt-up .6s .45s ease both" }}>
                    Pagamento aprovado!
                  </p>
                  <p className="mt-3 max-w-sm text-[15px] leading-relaxed text-white/85 drop-shadow" style={{ animation: "vt-up .6s .6s ease both" }}>
                    {plano.nome} ativado. A gente já começa a colocar o
                    seu site no ar e te chama no WhatsApp.
                  </p>
                  <button
                    type="button"
                    onClick={() => setAberto(false)}
                    className="mt-9 inline-flex items-center justify-center gap-2.5 rounded-full bg-white px-8 py-3.5 text-[14px] font-semibold text-ink shadow-xl transition-all duration-300 hover:-translate-y-0.5 active:scale-[0.98]"
                    style={{ animation: "vt-up .6s .75s ease both" }}
                  >
                    Fechar
                  </button>
                </div>
              ) : (
                <div className="mt-8 flex flex-col items-center text-center">
                  <span className="h-10 w-10 animate-spin rounded-full border-[3px] border-line-2 border-t-accent" />
                  <p className="mt-5 text-[15px] font-semibold text-fg">
                    Aguardando a confirmação do pagamento…
                  </p>
                  <p className="mt-2 text-[14px] leading-relaxed text-muted">
                    {plano.id === "completo"
                      ? "Terminou de assinar na aba do Asaas? Volta aqui e confirma."
                      : "Terminou de pagar a mensalidade na aba do Asaas? Volta aqui e confirma."}
                  </p>
                  <button
                    type="button"
                    onClick={() => setAprovado(true)}
                    className={`${cls} btn-glow mt-7 bg-accent text-on-accent hover:-translate-y-0.5 hover:bg-accent-2 active:scale-[0.98]`}
                  >
                    Já paguei
                    <Check className="h-4 w-4" strokeWidth={3} />
                  </button>
                </div>
              ))}

            {passo === 1 ? (
              <a
                href={LINKS_ASSINATURA.essencialEntrada}
                target="_blank"
                rel="noreferrer"
                onClick={() => setPasso(2)}
                className={`${cls} btn-glow mt-7 bg-accent text-on-accent hover:-translate-y-0.5 hover:bg-accent-2 active:scale-[0.98]`}
              >
                Passo 1: pagar a entrada de R$ 997
                <ArrowRight className="h-4 w-4" />
              </a>
            ) : passo === 2 ? (
              <>
                <a
                  href={LINKS_ASSINATURA.essencialMensalidade}
                  target="_blank"
                  rel="noreferrer"
                  onClick={() => setPasso(3)}
                  className={`${cls} btn-glow mt-7 bg-accent text-on-accent hover:-translate-y-0.5 hover:bg-accent-2 active:scale-[0.98]`}
                >
                  Passo 2: ativar a mensalidade de R$ 97/mês
                  <ArrowRight className="h-4 w-4" />
                </a>
                <button
                  type="button"
                  onClick={() => setPasso(1)}
                  className="mt-3 w-full text-center text-[13px] text-muted underline-offset-4 transition hover:text-fg hover:underline"
                >
                  Voltar para o passo 1
                </button>
              </>
            ) : null}
            {!aprovado && (
              <p className="mt-3 text-center text-[12.5px] text-muted">
                Pagamento seguro processado pelo Asaas.
              </p>
            )}
          </div>
        </div>,
        document.body,
        )}
    </>
  );
}

function CardPlano({ plano, delay }: { plano: Plano; delay: number }) {
  return (
    <div className="h-full">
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
    </div>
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
          <div>
            <Eyebrow>Planos Vecttex</Eyebrow>
          </div>
          <div>
            <h1 className="mt-5 font-display text-[clamp(2rem,5vw,3.35rem)] font-semibold leading-[1.04] tracking-[-0.03em] text-fg">
              Escolha o plano do seu site
            </h1>
          </div>
          <div>
            <p className="mt-5 text-[15.5px] leading-relaxed text-muted md:text-base">
              Assine o plano que combina com a sua empresa e a gente coloca o
              seu site no ar, no seu domínio.
            </p>
          </div>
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
