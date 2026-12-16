import { Check, Contact, FileText, LayoutDashboard, Mail, Package, Sheet, Users, Wallet, Workflow } from "lucide-react";
import { WhatsAppIcon } from "./SocialIcons";
import type { Locale } from "./i18n";

const copy = {
  es: {
    form: "Formulario", mail: "Correo", running: "En curso", done: "Proceso completado",
    actions: ["Consulta recibida", "Contacto creado", "Fila añadida", "Equipo avisado", "Correo enviado"],
    menu: ["Resumen", "Pedidos", "Clientes", "Pagos"], pending: "Pendientes", sales: "Ventas",
    week: "Últimos 7 días", paid: "Pagado", shipped: "Enviado", waiting: "Pendiente", received: "Pago recibido",
  },
  pt: {
    form: "Formulário", mail: "E-mail", running: "Em andamento", done: "Processo concluído",
    actions: ["Solicitação recebida", "Contato criado", "Linha adicionada", "Equipe avisada", "E-mail enviado"],
    menu: ["Resumo", "Pedidos", "Clientes", "Pagamentos"], pending: "Pendentes", sales: "Vendas",
    week: "Últimos 7 dias", paid: "Pago", shipped: "Enviado", waiting: "Pendente", received: "Pagamento recebido",
  },
  en: {
    form: "Web form", mail: "Email", running: "Running", done: "Workflow complete",
    actions: ["Inquiry received", "Contact created", "Row added", "Team notified", "Email sent"],
    menu: ["Overview", "Orders", "Customers", "Payments"], pending: "Pending", sales: "Sales",
    week: "Last 7 days", paid: "Paid", shipped: "Shipped", waiting: "Pending", received: "Payment received",
  },
};

type Props = { locale: Locale; title: string; step: number };

const nodes = [FileText, Contact, Sheet, WhatsAppIcon, Mail];
const paths = ["M15 50H44", "M44 50C63 50 53 17 73 17", "M44 50H73", "M44 50C63 50 53 83 73 83"];

export function WorkflowDemo({ locale, title, step }: Props) {
  const t = copy[locale];
  const names = [t.form, "CRM", "Google Sheets", "WhatsApp", t.mail];
  return (
    <div className="flow-demo">
      <div className="flow-title"><Workflow />{title}<span>{step >= 5 ? t.done : t.running}</span></div>
      <div className="flow-canvas">
        <svg viewBox="0 0 100 100" preserveAspectRatio="none" aria-hidden="true">
          {paths.map((d, i) => (
            <g key={d}>
              <path d={d} className={step > i ? "complete" : ""} />
              {step === i && <path d={d} pathLength="100" className="flow-pulse" />}
            </g>
          ))}
        </svg>
        {nodes.map((Icon, i) => (
          <div className="flow-node" key={names[i]} data-complete={step >= i}>
            <div><Icon />{step >= i && <Check />}</div>
            {names[i]}
          </div>
        ))}
      </div>
      <div className="flow-log"><Check />{t.actions[Math.min(step, 4)]}<span>#1042 · Ana Silva</span></div>
    </div>
  );
}

const nav = [LayoutDashboard, Package, Users, Wallet];
export function OrdersDemo({ locale, title, step }: Props) {
  const t = copy[locale];
  const added = step >= 2;
  const paid = step >= 3;
  const money = new Intl.NumberFormat({ es: "es-MX", pt: "pt-BR", en: "en-US" }[locale], {
    style: "currency", currency: locale === "pt" ? "BRL" : "USD", maximumFractionDigits: 0,
  });
  const metrics = [[t.menu[1], added ? 125 : 124], [t.pending, added && !paid ? 13 : 12], [t.sales, money.format(paid ? 8630 : 8450)]];
  const rows = [
    ...(added ? [["#1042", "Ana Silva", 180, paid ? t.paid : t.waiting]] as const : []),
    ["#1041", "Carlos Lima", 240, t.paid],
    ["#1040", "Sofia Dias", 320, t.shipped],
    ["#1039", "Leo Ruiz", 125, t.waiting],
  ] as const;
  return (
    <div className="orders-demo">
      <div className="orders-nav">
        <strong>◆ Atlas</strong>
        {nav.map((Icon, i) => <span key={i}><Icon />{t.menu[i]}</span>)}
      </div>
      <div className="orders-main">
        <div className="orders-title">{title}{step >= 4 && <span><Check />{t.received}</span>}</div>
        <div className="orders-metrics">
          {metrics.map(([label, value]) => <div key={label}>{label}<b key={value}>{value}</b></div>)}
        </div>
        <div className="orders-chart">
          {t.sales} · {t.week}
          {step >= 1 && <svg viewBox="0 0 300 40" preserveAspectRatio="none" aria-hidden="true">
            <path pathLength="1" d={`M0 36 L50 22 L100 28 L150 12 L200 20 L250 9 L300 ${paid ? 2 : 12}`} />
          </svg>}
        </div>
        {rows.slice(0, 3).map(([id, name, amount, state]) => (
          <div key={id} className="orders-row">
            <span>{id}</span><b>{name}</b>{money.format(amount)}
            <span data-state={state === t.waiting ? "pending" : state === t.paid ? "paid" : "sent"}>{state}</span>
          </div>
        ))}
      </div>
    </div>
  );
}
