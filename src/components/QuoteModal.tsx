import {
  useCallback,
  useEffect,
  useMemo,
  useRef,
  useState,
  type ReactNode,
} from "react";
import { createPortal } from "react-dom";
import { useSearchParams } from "react-router-dom";
import { AnimatePresence, motion } from "framer-motion";
import {
  ArrowLeft,
  ArrowRight,
  Check,
  RotateCcw,
  ShieldCheck,
  X,
} from "lucide-react";
import { useTranslation } from "react-i18next";
import { waLink } from "../config/site";
import { QuoteContext } from "./quote-context";
import { WhatsAppGlyph } from "./WhatsAppFab";

/* -------------------------------------------------------------------------
 * Janelinha de pedido de orçamento — substitui a antiga página Contato.
 *
 * Cinco etapas, um tema por tela:
 * Contato → Perfil → Empresa → Projeto → Prazo.
 * No fim, a tela
 * "Pedido feito!" (mesmo verificado verde animado do /pay) mostra o resumo
 * e o botão que abre o WhatsApp já com a mensagem preenchida. Nada é
 * armazenado no site: o resumo só existe na conversa que o próprio
 * visitante abre.
 *
 * O provider monta uma vez no Layout; qualquer CTA chama `openQuote()`
 * (ver quote-context.ts). Links antigos /contato redirecionam para
 * /?orcamento=1 e o provider abre a janelinha limpando o parâmetro.
 * ---------------------------------------------------------------------- */

const UNKNOWN_TYPE = "unknown";
const DONE_STEP = 5;

/* Tudo é obrigatório (decisão do Renato): contato validado na etapa 1,
   empresa e texto de verdade sobre o projeto na etapa 3. */
const EMAIL_REQUIRED = true;
const PHONE_REQUIRED = true;
const ABOUT_MIN_LENGTH = 10;

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

function isValidEmail(value: string) {
  return EMAIL_RE.test(value.trim());
}

/* Código do país: +55 por padrão, mas a pessoa pode mudar para outro
   país. Só dígitos, de 1 a 3, sem começar com zero. */
function countryDigits(value: string) {
  return value.replace(/\D/g, "").slice(0, 3);
}

function maskCountryCode(value: string) {
  const digits = countryDigits(value);
  return digits ? `+${digits}` : "+";
}

/* Só os dígitos nacionais: no Brasil aceita colar com o 55 na frente. */
function phoneDigits(value: string, countryCode: string) {
  const digits = value.replace(/\D/g, "");
  if (countryDigits(countryCode) === "55") {
    return digits.length > 11 && digits.startsWith("55")
      ? digits.slice(2, 13)
      : digits.slice(0, 11);
  }
  return digits.slice(0, 14);
}

function isValidPhone(countryCode: string, value: string) {
  const country = countryDigits(countryCode);
  if (!/^[1-9]\d{0,2}$/.test(country)) return false;
  const digits = phoneDigits(value, countryCode);
  if (country === "55") {
    /* DDD + número de 8 ou 9 dígitos. */
    if (digits.length !== 10 && digits.length !== 11) return false;
    const ddd = Number(digits.slice(0, 2));
    if (ddd < 11) return false;
    /* Número de 9 dígitos tem o 9 na frente. */
    if (digits.length === 11 && digits[2] !== "9") return false;
    return true;
  }
  /* Outro país: total internacional razoável, sem regra brasileira. */
  const total = country.length + digits.length;
  return digits.length >= 6 && total >= 8 && total <= 15;
}

/* Máscara brasileira (51) 99999-9999 ou (51) 3456-7890 enquanto digita;
   para outro país, só os dígitos do número nacional. */
function maskPhone(value: string, countryCode: string) {
  const digits = phoneDigits(value, countryCode);
  if (countryDigits(countryCode) !== "55") return digits;
  if (digits.length <= 2) return digits ? `(${digits}` : "";
  const splitAt = digits.length > 10 ? 7 : 6;
  const head = digits.slice(2, splitAt);
  const tail = digits.slice(splitAt);
  return `(${digits.slice(0, 2)}) ${head}${tail ? `-${tail}` : ""}`;
}

type Answers = {
  project: string;
  profile: string;
  deadline: string;
  about: string;
  name: string;
  company: string;
  email: string;
  countryCode: string;
  phone: string;
};

const EMPTY_ANSWERS: Answers = {
  project: "",
  profile: "",
  deadline: "",
  about: "",
  name: "",
  company: "",
  email: "",
  countryCode: "+55",
  phone: "",
};

const inputCls =
  "w-full rounded-xl border border-line bg-ink-2/80 px-4 py-3.5 text-[16px] text-fg sm:text-[14px] placeholder:text-muted/80 outline-none transition-all duration-300 focus:border-accent/70 focus:bg-ink-2 focus:ring-2 focus:ring-accent/15";

const labelCls =
  "mb-2 block font-label text-[9.5px] uppercase tracking-[0.2em] text-muted";

/* Mesmo input, com borda vermelha quando o campo está inválido. */
function fieldCls(hasError: boolean) {
  return hasError
    ? inputCls.replace(
        "border-line",
        "border-red-400/80 ring-2 ring-red-400/15 focus:border-red-400/80 focus:ring-red-400/20"
      )
    : inputCls;
}

function FieldError({ id, message }: { id: string; message?: string }) {
  if (!message) return null;
  return (
    <p id={id} role="alert" className="mt-2 text-[12.5px] leading-snug text-red-400">
      {message}
    </p>
  );
}

function OptionCard({
  title,
  desc,
  tag,
  selected,
  onSelect,
  className = "",
}: {
  title: string;
  desc?: string;
  tag?: string;
  selected: boolean;
  onSelect: () => void;
  className?: string;
}) {
  return (
    <button
      type="button"
      onClick={onSelect}
      aria-pressed={selected}
      className={`group relative h-full w-full rounded-2xl border p-4 text-left transition-all duration-300 active:scale-[0.99] sm:p-5 ${
        selected
          ? "border-accent/70 bg-accent/[0.08] shadow-[0_0_0_1px_var(--color-accent)]"
          : "border-line bg-raise hover:-translate-y-0.5 hover:border-line-2 hover:bg-raise-2"
      } ${className}`}
    >
      <span
        className={`absolute right-3 top-3 flex h-5 w-5 items-center justify-center rounded-full transition-all duration-300 ${
          selected
            ? "scale-100 bg-accent text-on-accent opacity-100"
            : "scale-50 opacity-0"
        }`}
      >
        <Check className="h-3 w-3" strokeWidth={3.5} />
      </span>
      {tag && (
        <span className="font-label text-[9px] uppercase tracking-[0.2em] text-gold-soft">
          {tag}
        </span>
      )}
      <span
        className={`block font-display text-[15px] font-semibold leading-snug tracking-[-0.01em] text-fg ${
          tag ? "mt-1.5" : ""
        } pr-5`}
      >
        {title}
      </span>
      {desc && (
        <span className="mt-1.5 block text-[12.5px] leading-snug text-muted">
          {desc}
        </span>
      )}
    </button>
  );
}

/* Verificado verde da tela final — mesmo desenho e tempos do /pay
   (keyframes vt-* em index.css, compartilhados com Pay.tsx). */
function DoneCheck() {
  return (
    <div className="relative flex items-center justify-center">
      <span
        className="absolute h-24 w-24 rounded-full border-4 border-green-400"
        style={{ animation: "vt-ring 1.1s .15s ease-out both" }}
      />
      <span
        className="absolute h-24 w-24 rounded-full border-4 border-green-400"
        style={{ animation: "vt-ring 1.1s .45s ease-out both" }}
      />
      <span
        className="flex h-24 w-24 items-center justify-center rounded-full bg-green-500 shadow-[0_24px_70px_-12px_rgba(34,197,94,0.75)]"
        style={{ animation: "vt-pop .7s cubic-bezier(.22,1,.36,1) both" }}
      >
        <svg
          viewBox="0 0 24 24"
          className="h-12 w-12"
          fill="none"
          stroke="#fff"
          strokeWidth={3.2}
          strokeLinecap="round"
          strokeLinejoin="round"
          aria-hidden
        >
          <path
            d="M4 12.5l5 5L20 6.5"
            strokeDasharray={24}
            strokeDashoffset={24}
            style={{ animation: "vt-draw .55s .35s ease forwards" }}
          />
        </svg>
      </span>
    </div>
  );
}

function QuoteDialog({
  open,
  onClose,
}: {
  open: boolean;
  onClose: () => void;
}) {
  const { t } = useTranslation();
  const [step, setStep] = useState(0);
  const [direction, setDirection] = useState(1);
  const [answers, setAnswers] = useState<Answers>(EMPTY_ANSWERS);
  /* Erros só aparecem depois de sair do campo ou de tentar avançar —
     nada de gritar com a pessoa enquanto ela digita. */
  const [touched, setTouched] = useState<Record<string, boolean>>({});
  const [contactAttempted, setContactAttempted] = useState(false);
  const [companyAttempted, setCompanyAttempted] = useState(false);
  const panelRef = useRef<HTMLDivElement>(null);
  const restoreFocusRef = useRef<HTMLElement | null>(null);

  const steps = t("quote.steps", { returnObjects: true });
  const types = t("services.types.items", { returnObjects: true });
  const profileOptions = t("quote.profile.options", { returnObjects: true });
  const deadlineOptions = t("quote.deadline.options", {
    returnObjects: true,
  });

  const set = useCallback(
    (key: keyof Answers, value: string) =>
      setAnswers((a) => ({ ...a, [key]: value })),
    []
  );

  const reset = useCallback(() => {
    setAnswers(EMPTY_ANSWERS);
    setTouched({});
    setContactAttempted(false);
    setCompanyAttempted(false);
    setDirection(1);
    setStep(0);
  }, []);

  /* Fechar no meio mantém as respostas (reabrir continua de onde parou);
     fechar depois de concluir zera para o próximo pedido. O reset espera
     a animação de saída para não piscar a etapa 1 durante o fechamento. */
  const close = useCallback(() => {
    onClose();
    if (step === DONE_STEP) {
      window.setTimeout(reset, 400);
    }
  }, [onClose, reset, step]);

  /* Trava o scroll do fundo, foca o painel ao abrir e devolve o foco
     para quem abriu ao fechar. */
  useEffect(() => {
    if (!open) return;
    restoreFocusRef.current = document.activeElement as HTMLElement | null;
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    const focusTimer = window.setTimeout(() => panelRef.current?.focus(), 60);
    return () => {
      window.clearTimeout(focusTimer);
      document.body.style.overflow = previousOverflow;
      restoreFocusRef.current?.focus?.();
    };
  }, [open]);

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        close();
        return;
      }
      /* Prende o Tab dentro da janelinha enquanto ela está aberta. */
      if (e.key === "Tab" && panelRef.current) {
        const focusables = panelRef.current.querySelectorAll<HTMLElement>(
          'button:not([disabled]), input, textarea, [href], [tabindex]:not([tabindex="-1"])'
        );
        if (!focusables.length) return;
        const first = focusables[0];
        const last = focusables[focusables.length - 1];
        if (
          e.shiftKey &&
          (document.activeElement === first ||
            document.activeElement === panelRef.current)
        ) {
          e.preventDefault();
          last.focus();
        } else if (!e.shiftKey && document.activeElement === last) {
          e.preventDefault();
          first.focus();
        }
      }
    };
    document.addEventListener("keydown", onKey);
    return () => document.removeEventListener("keydown", onKey);
  }, [open, close]);

  /* Ao concluir, o botão Continuar sai de cena: o foco volta para o
     painel para o Tab continuar preso dentro da janelinha. */
  useEffect(() => {
    if (open && step === DONE_STEP) panelRef.current?.focus();
  }, [open, step]);

  const nameError =
    answers.name.trim() === "" ? t("quote.contact.errors.name") : undefined;
  const phoneError =
    answers.phone.trim() === ""
      ? PHONE_REQUIRED
        ? t("quote.contact.errors.phoneRequired")
        : undefined
      : isValidPhone(answers.countryCode, answers.phone)
        ? undefined
        : t("quote.contact.errors.phoneInvalid");
  const emailError =
    answers.email.trim() === ""
      ? EMAIL_REQUIRED
        ? t("quote.contact.errors.emailRequired")
        : undefined
      : isValidEmail(answers.email)
        ? undefined
        : t("quote.contact.errors.emailInvalid");
  const companyError =
    answers.company.trim() === ""
      ? t("quote.company.errors.company")
      : undefined;
  const aboutError =
    answers.about.trim().length < ABOUT_MIN_LENGTH
      ? t("quote.company.errors.about")
      : undefined;
  const contactValid = !nameError && !phoneError && !emailError;
  const companyValid = !companyError && !aboutError;
  const showError = (field: string, error: string | undefined, attempted: boolean) =>
    attempted || touched[field] ? error : undefined;

  /* Nas etapas de formulário o botão fica ativo para a validação
     mostrar o que falta; nos cards, só avança com uma escolha. */
  const canContinue =
    step === 1
      ? answers.profile !== ""
      : step === 3
        ? answers.project !== ""
        : step === 4
          ? answers.deadline !== ""
          : true;

  const goNext = () => {
    if (step >= DONE_STEP) return;
    if (step === 0) {
      if (!contactValid) {
        setContactAttempted(true);
        const firstInvalid = nameError
          ? "quote-name"
          : phoneError
            ? "quote-phone"
            : "quote-email";
        document.getElementById(firstInvalid)?.focus();
        return;
      }
    } else if (step === 2) {
      if (!companyValid) {
        setCompanyAttempted(true);
        document
          .getElementById(companyError ? "quote-company" : "quote-about")
          ?.focus();
        return;
      }
    } else if (!canContinue) {
      return;
    }
    setDirection(1);
    setStep((s) => s + 1);
  };
  const goBack = () => {
    setDirection(-1);
    setStep((s) => Math.max(0, s - 1));
  };

  const projectLabel =
    answers.project === UNKNOWN_TYPE
      ? t("quote.project.unknownTitle")
      : (types.find((type) => type.id === answers.project)?.title ?? "");
  const profileLabel =
    profileOptions.find((o) => o.id === answers.profile)?.title ?? "";
  const deadlineLabel =
    deadlineOptions.find((o) => o.id === answers.deadline)?.title ?? "";

  const fullPhone = `${answers.countryCode.trim()} ${answers.phone.trim()}`.trim();

  const summaryRows: { label: string; value: string; multiline?: boolean }[] = [
    { label: t("quote.done.labels.name"), value: answers.name.trim() },
    { label: t("quote.done.labels.phone"), value: fullPhone },
    { label: t("quote.done.labels.email"), value: answers.email.trim() },
    { label: t("quote.done.labels.company"), value: answers.company.trim() },
    { label: t("quote.done.labels.profile"), value: profileLabel },
    { label: t("quote.done.labels.project"), value: projectLabel },
    { label: t("quote.done.labels.deadline"), value: deadlineLabel },
    {
      label: t("quote.done.labels.about"),
      value: answers.about.trim(),
      multiline: true,
    },
  ];

  const whatsappHref = (() => {
    const lines = [
      t("quote.waMessage.greeting", {
        name: answers.name.trim(),
        company: answers.company.trim(),
      }),
      t("quote.waMessage.intro"),
      "",
      t("quote.waMessage.project", { type: projectLabel }),
      t("quote.waMessage.profile", { profile: profileLabel }),
      t("quote.waMessage.phone", { phone: fullPhone }),
      t("quote.waMessage.email", { email: answers.email.trim() }),
      t("quote.waMessage.deadline", { deadline: deadlineLabel }),
      "",
      t("quote.waMessage.about"),
      answers.about.trim(),
    ];
    return waLink(lines.join("\n"));
  })();

  const stepTitle =
    step === 0
      ? t("quote.contact.title")
      : step === 1
        ? t("quote.profile.title")
        : step === 2
          ? t("quote.company.title")
          : step === 3
            ? t("quote.project.title")
            : t("quote.deadline.title");
  const stepLead =
    step === 0
      ? t("quote.contact.lead")
      : step === 1
        ? t("quote.profile.lead")
        : step === 2
          ? t("quote.company.lead")
          : step === 3
            ? t("quote.project.lead")
            : t("quote.deadline.lead");

  return createPortal(
    <AnimatePresence>
      {open && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.25 }}
          className="fixed inset-0 z-[80] flex items-end justify-center bg-[#0c0c0c]/65 p-2 backdrop-blur-md sm:items-center sm:p-6"
          onMouseDown={(e) => {
            if (e.target === e.currentTarget) close();
          }}
        >
          <motion.div
            ref={panelRef}
            role="dialog"
            aria-modal="true"
            aria-label={t("quote.ariaLabel")}
            tabIndex={-1}
            initial={{ opacity: 0, y: 36, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 24, scale: 0.98 }}
            transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
            className="relative max-h-[calc(100dvh-16px)] w-full max-w-[760px] overflow-y-auto rounded-[28px] border border-line bg-surface shadow-[var(--vt-shadow-pop)] outline-none sm:max-h-[calc(100dvh-40px)]"
          >
            {/* Filete dourado no topo, assinatura da marca */}
            <div
              aria-hidden
              className="gold-gradient absolute inset-x-0 top-0 h-[3px]"
            />
            <button
              type="button"
              onClick={close}
              aria-label={t("common.closeAria")}
              className="absolute right-4 top-4 z-10 flex h-9 w-9 items-center justify-center rounded-full border border-line bg-raise text-muted transition-colors hover:border-line-2 hover:text-fg"
            >
              <X className="h-4 w-4" />
            </button>

            <div className="p-5 pt-7 sm:p-10 sm:pt-11">
              {step < DONE_STEP ? (
                <>
                  {/* Indicador numerado das etapas */}
                  <ol className="flex items-start pr-8 sm:pr-10" aria-hidden>
                    {steps.map((s, i) => (
                      <li
                        key={s.id}
                        className={`flex items-start ${i < steps.length - 1 ? "flex-1" : ""}`}
                      >
                        <span className="flex flex-col items-center gap-1.5">
                          <span
                            className={`flex h-7 w-7 items-center justify-center rounded-full text-[12px] font-bold transition-all duration-300 sm:h-8 sm:w-8 sm:text-[13px] ${
                              i < step
                                ? "bg-accent/15 text-gold-text"
                                : i === step
                                  ? "bg-accent text-on-accent"
                                  : "border border-line-2 text-muted"
                            }`}
                          >
                            {i < step ? (
                              <Check className="h-4 w-4" strokeWidth={3} />
                            ) : (
                              i + 1
                            )}
                          </span>
                          <span
                            className={`font-label text-[8px] uppercase tracking-[0.08em] sm:text-[9px] sm:tracking-[0.16em] ${
                              i === step ? "text-fg" : "text-muted"
                            }`}
                          >
                            {s.label}
                          </span>
                        </span>
                        {i < steps.length - 1 && (
                          <span
                            className={`mx-1 mt-3.5 h-px flex-1 transition-colors duration-500 sm:mx-2 sm:mt-4 ${
                              i < step ? "bg-accent/60" : "bg-line"
                            }`}
                          />
                        )}
                      </li>
                    ))}
                  </ol>

                  <form
                    noValidate
                    onSubmit={(e) => {
                      e.preventDefault();
                      goNext();
                    }}
                  >
                    <AnimatePresence mode="wait" initial={false}>
                      <motion.div
                        key={step}
                        initial={{ opacity: 0, x: 28 * direction }}
                        animate={{ opacity: 1, x: 0 }}
                        exit={{ opacity: 0, x: -28 * direction }}
                        transition={{ duration: 0.32, ease: [0.22, 1, 0.36, 1] }}
                      >
                        <h2 className="mt-6 font-display text-[clamp(1.45rem,4.5vw,1.9rem)] font-semibold leading-tight tracking-[-0.02em] text-fg">
                          {stepTitle}
                        </h2>
                        <p className="mt-2 text-[14px] leading-relaxed text-muted">
                          {stepLead}
                        </p>

                        <div className="mt-6">
                          {step === 0 && (
                            <div className="grid gap-5 sm:grid-cols-2">
                              <div className="sm:col-span-2">
                                <label className={labelCls} htmlFor="quote-name">
                                  {t("quote.contact.nameLabel")}
                                </label>
                                <input
                                  id="quote-name"
                                  required
                                  value={answers.name}
                                  onChange={(e) => set("name", e.target.value)}
                                  onBlur={() =>
                                    setTouched((v) => ({ ...v, name: true }))
                                  }
                                  placeholder={t("quote.contact.namePlaceholder")}
                                  className={fieldCls(
                                    !!showError("name", nameError, contactAttempted)
                                  )}
                                  autoComplete="name"
                                  aria-invalid={
                                    !!showError("name", nameError, contactAttempted)
                                  }
                                  aria-describedby={
                                    showError("name", nameError, contactAttempted)
                                      ? "quote-name-error"
                                      : undefined
                                  }
                                />
                                <FieldError
                                  id="quote-name-error"
                                  message={showError(
                                    "name",
                                    nameError,
                                    contactAttempted
                                  )}
                                />
                              </div>
                              <div>
                                <label className={labelCls} htmlFor="quote-phone">
                                  {t("quote.contact.phoneLabel")}
                                </label>
                                <div className="flex gap-2">
                                  <input
                                    id="quote-country-code"
                                    type="tel"
                                    required={PHONE_REQUIRED}
                                    value={answers.countryCode}
                                    onChange={(e) => {
                                      const code = maskCountryCode(e.target.value);
                                      set("countryCode", code);
                                      set("phone", maskPhone(answers.phone, code));
                                    }}
                                    onBlur={() =>
                                      setTouched((v) => ({ ...v, phone: true }))
                                    }
                                    aria-label={t("quote.contact.countryCodeLabel")}
                                    style={{ width: 76 }}
                                    className={`${fieldCls(
                                      !!showError(
                                        "phone",
                                        phoneError,
                                        contactAttempted
                                      )
                                    )} shrink-0 px-2 text-center`}
                                    autoComplete="tel-country-code"
                                    inputMode="tel"
                                    aria-invalid={
                                      !!showError(
                                        "phone",
                                        phoneError,
                                        contactAttempted
                                      )
                                    }
                                  />
                                  <input
                                    id="quote-phone"
                                    type="tel"
                                    required={PHONE_REQUIRED}
                                    value={answers.phone}
                                    onChange={(e) =>
                                      set(
                                        "phone",
                                        maskPhone(
                                          e.target.value,
                                          answers.countryCode
                                        )
                                      )
                                    }
                                    onBlur={() =>
                                      setTouched((v) => ({ ...v, phone: true }))
                                    }
                                    placeholder={t("quote.contact.phonePlaceholder")}
                                    className={`${fieldCls(
                                      !!showError(
                                        "phone",
                                        phoneError,
                                        contactAttempted
                                      )
                                    )} min-w-0 flex-1`}
                                    autoComplete="tel"
                                    inputMode="tel"
                                    aria-invalid={
                                      !!showError(
                                        "phone",
                                        phoneError,
                                        contactAttempted
                                      )
                                    }
                                    aria-describedby={
                                      showError(
                                        "phone",
                                        phoneError,
                                        contactAttempted
                                      )
                                        ? "quote-phone-error"
                                        : undefined
                                    }
                                  />
                                </div>
                                <FieldError
                                  id="quote-phone-error"
                                  message={showError(
                                    "phone",
                                    phoneError,
                                    contactAttempted
                                  )}
                                />
                              </div>
                              <div>
                                <label className={labelCls} htmlFor="quote-email">
                                  {t("quote.contact.emailLabel")}
                                </label>
                                <input
                                  id="quote-email"
                                  type="email"
                                  required={EMAIL_REQUIRED}
                                  value={answers.email}
                                  onChange={(e) => set("email", e.target.value)}
                                  onBlur={() =>
                                    setTouched((v) => ({ ...v, email: true }))
                                  }
                                  placeholder={t("quote.contact.emailPlaceholder")}
                                  className={fieldCls(
                                    !!showError(
                                      "email",
                                      emailError,
                                      contactAttempted
                                    )
                                  )}
                                  autoComplete="email"
                                  inputMode="email"
                                  aria-invalid={
                                    !!showError(
                                      "email",
                                      emailError,
                                      contactAttempted
                                    )
                                  }
                                  aria-describedby={
                                    showError(
                                      "email",
                                      emailError,
                                      contactAttempted
                                    )
                                      ? "quote-email-error"
                                      : undefined
                                  }
                                />
                                <FieldError
                                  id="quote-email-error"
                                  message={showError(
                                    "email",
                                    emailError,
                                    contactAttempted
                                  )}
                                />
                              </div>
                            </div>
                          )}

                          {step === 1 && (
                            <div className="grid gap-3 sm:grid-cols-2">
                              {profileOptions.map((option) => (
                                <OptionCard
                                  key={option.id}
                                  title={option.title}
                                  desc={option.desc}
                                  selected={answers.profile === option.id}
                                  onSelect={() => set("profile", option.id)}
                                />
                              ))}
                            </div>
                          )}

                          {step === 2 && (
                            <div className="grid gap-5">
                              <div>
                                <label
                                  className={labelCls}
                                  htmlFor="quote-company"
                                >
                                  {t("quote.company.companyLabel")}
                                </label>
                                <input
                                  id="quote-company"
                                  required
                                  value={answers.company}
                                  onChange={(e) => set("company", e.target.value)}
                                  onBlur={() =>
                                    setTouched((v) => ({ ...v, company: true }))
                                  }
                                  placeholder={t(
                                    "quote.company.companyPlaceholder"
                                  )}
                                  className={fieldCls(
                                    !!showError(
                                      "company",
                                      companyError,
                                      companyAttempted
                                    )
                                  )}
                                  autoComplete="organization"
                                  aria-invalid={
                                    !!showError(
                                      "company",
                                      companyError,
                                      companyAttempted
                                    )
                                  }
                                  aria-describedby={
                                    showError(
                                      "company",
                                      companyError,
                                      companyAttempted
                                    )
                                      ? "quote-company-error"
                                      : undefined
                                  }
                                />
                                <FieldError
                                  id="quote-company-error"
                                  message={showError(
                                    "company",
                                    companyError,
                                    companyAttempted
                                  )}
                                />
                              </div>
                              <div>
                                <label className={labelCls} htmlFor="quote-about">
                                  {t("quote.company.aboutLabel")}
                                </label>
                                <textarea
                                  id="quote-about"
                                  rows={5}
                                  required
                                  value={answers.about}
                                  onChange={(e) => set("about", e.target.value)}
                                  onBlur={() =>
                                    setTouched((v) => ({ ...v, about: true }))
                                  }
                                  placeholder={t("quote.company.aboutPlaceholder")}
                                  className={`${fieldCls(
                                    !!showError(
                                      "about",
                                      aboutError,
                                      companyAttempted
                                    )
                                  )} resize-none leading-relaxed`}
                                  aria-invalid={
                                    !!showError(
                                      "about",
                                      aboutError,
                                      companyAttempted
                                    )
                                  }
                                  aria-describedby={
                                    showError(
                                      "about",
                                      aboutError,
                                      companyAttempted
                                    )
                                      ? "quote-about-error"
                                      : undefined
                                  }
                                />
                                <FieldError
                                  id="quote-about-error"
                                  message={showError(
                                    "about",
                                    aboutError,
                                    companyAttempted
                                  )}
                                />
                                <p className="mt-2.5 text-[12.5px] leading-relaxed text-muted">
                                  {t("quote.company.aboutHint")}
                                </p>
                              </div>
                            </div>
                          )}

                          {step === 3 && (
                            <div className="grid grid-cols-2 gap-3 sm:grid-cols-3">
                              {types.map((type) => (
                                <OptionCard
                                  key={type.id}
                                  tag={type.tag}
                                  title={type.title}
                                  selected={answers.project === type.id}
                                  onSelect={() => set("project", type.id)}
                                />
                              ))}
                              <OptionCard
                                title={t("quote.project.unknownTitle")}
                                desc={t("quote.project.unknownDesc")}
                                selected={answers.project === UNKNOWN_TYPE}
                                onSelect={() => set("project", UNKNOWN_TYPE)}
                                className="col-span-2 sm:col-span-3"
                              />
                            </div>
                          )}

                          {step === 4 && (
                            <>
                              <div className="grid grid-cols-2 gap-3">
                                {deadlineOptions.map((option, i) => (
                                  <OptionCard
                                    key={option.id}
                                    title={option.title}
                                    desc={option.desc}
                                    selected={answers.deadline === option.id}
                                    onSelect={() => set("deadline", option.id)}
                                    className={
                                      i === deadlineOptions.length - 1
                                        ? "col-span-2"
                                        : ""
                                    }
                                  />
                                ))}
                              </div>
                              <p className="mt-6 flex items-start gap-2.5 rounded-xl border border-line bg-raise px-4 py-3.5 text-[12.5px] leading-relaxed text-muted">
                                <ShieldCheck className="mt-0.5 h-4 w-4 shrink-0 text-gold-text" />
                                {t("quote.contact.privacyNote")}
                              </p>
                            </>
                          )}
                        </div>
                      </motion.div>
                    </AnimatePresence>

                    {/* Voltar discreto, Continuar dominante */}
                    <div className="mt-8 flex items-center justify-between gap-3">
                      {step > 0 ? (
                        <button
                          type="button"
                          onClick={goBack}
                          className="inline-flex items-center gap-2 rounded-full border border-line px-5 py-3 text-[13.5px] font-semibold text-muted transition-all duration-300 hover:border-line-2 hover:text-fg active:scale-[0.98]"
                        >
                          <ArrowLeft className="h-4 w-4" />
                          {t("quote.nav.back")}
                        </button>
                      ) : (
                        <span />
                      )}
                      <button
                        type="submit"
                        disabled={!canContinue}
                        /* Sem isto, o toque tira o foco do campo, o erro
                           aparece, o botão anda e o primeiro toque se perde
                           no celular. */
                        onPointerDown={(e) => e.preventDefault()}
                        className={`group inline-flex items-center justify-center gap-2.5 rounded-full bg-accent px-7 py-3.5 text-[14px] font-semibold text-on-accent transition-all duration-300 enabled:hover:-translate-y-0.5 enabled:hover:bg-accent-2 enabled:active:scale-[0.98] disabled:cursor-not-allowed disabled:opacity-40 ${canContinue ? "btn-glow" : ""}`}
                      >
                        {step === 4
                          ? t("quote.nav.finish")
                          : t("quote.nav.continue")}
                        <ArrowRight className="h-4 w-4 transition-transform duration-300 group-enabled:group-hover:translate-x-0.5" />
                      </button>
                    </div>
                  </form>
                </>
              ) : (
                <div className="flex flex-col items-center text-center">
                  <div className="pt-2">
                    <DoneCheck />
                  </div>
                  <h2
                    className="mt-7 font-display text-[clamp(1.7rem,5vw,2.2rem)] font-semibold tracking-[-0.02em] text-fg"
                    style={{ animation: "vt-up .6s .45s ease both" }}
                  >
                    {t("quote.done.title")}
                  </h2>
                  <p
                    className="mt-2.5 max-w-md text-[14.5px] leading-relaxed text-muted"
                    style={{ animation: "vt-up .6s .6s ease both" }}
                  >
                    {t("quote.done.subtitle")}
                  </p>

                  <div
                    className="mt-7 w-full rounded-2xl border border-line bg-ink-2/60 p-5 text-left"
                    style={{ animation: "vt-up .6s .75s ease both" }}
                  >
                    <p className="font-label text-[9.5px] uppercase tracking-[0.22em] text-gold-soft">
                      {t("quote.done.summary")}
                    </p>
                    <dl className="mt-3">
                      {summaryRows.map((row) => (
                        <div
                          key={row.label}
                          className={`border-b border-line/60 py-2.5 last:border-b-0 last:pb-0 ${
                            row.multiline
                              ? ""
                              : "flex items-baseline justify-between gap-6"
                          }`}
                        >
                          <dt className="shrink-0 text-[12.5px] text-muted">
                            {row.label}
                          </dt>
                          <dd
                            className={
                              row.multiline
                                ? "mt-1.5 whitespace-pre-wrap break-words text-[13.5px] leading-relaxed text-fg"
                                : "break-words text-right text-[13.5px] font-semibold text-fg"
                            }
                          >
                            {row.value}
                          </dd>
                        </div>
                      ))}
                    </dl>
                  </div>

                  <a
                    href={whatsappHref}
                    target="_blank"
                    rel="noreferrer"
                    className="wa-glow mt-6 flex w-full items-center justify-center gap-2.5 rounded-full bg-wa px-6 py-4 text-[15px] font-semibold text-on-wa transition-all duration-300 hover:-translate-y-0.5 hover:brightness-110 active:scale-[0.98]"
                    style={{ animation: "vt-up .6s .9s ease both" }}
                  >
                    <WhatsAppGlyph className="h-5 w-5" />
                    {t("quote.done.whatsapp")}
                  </a>
                  <button
                    type="button"
                    onClick={reset}
                    className="mt-4 inline-flex items-center gap-1.5 text-[13px] font-medium text-muted underline-offset-4 transition-colors hover:text-fg hover:underline"
                    style={{ animation: "vt-up .6s 1.05s ease both" }}
                  >
                    <RotateCcw className="h-3.5 w-3.5" />
                    {t("quote.done.redo")}
                  </button>
                </div>
              )}
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>,
    document.body
  );
}

export function QuoteProvider({ children }: { children: ReactNode }) {
  const [open, setOpen] = useState(false);
  const [searchParams, setSearchParams] = useSearchParams();
  const wantsQuote = searchParams.get("orcamento") === "1";
  const [prevWantsQuote, setPrevWantsQuote] = useState(false);
  if (wantsQuote !== prevWantsQuote) {
    setPrevWantsQuote(wantsQuote);
    if (wantsQuote) setOpen(true);
  }

  const openQuote = useCallback(() => setOpen(true), []);
  const closeQuote = useCallback(() => setOpen(false), []);

  /* Link antigo /contato cai em /?orcamento=1: abre a janelinha e limpa
     o parâmetro para a URL voltar a ser a home limpa. */
  useEffect(() => {
    if (searchParams.get("orcamento") === "1") {
      const next = new URLSearchParams(searchParams);
      next.delete("orcamento");
      setSearchParams(next, { replace: true });
    }
  }, [searchParams, setSearchParams]);

  const value = useMemo(() => ({ openQuote }), [openQuote]);

  return (
    <QuoteContext.Provider value={value}>
      {children}
      <QuoteDialog open={open} onClose={closeQuote} />
    </QuoteContext.Provider>
  );
}
