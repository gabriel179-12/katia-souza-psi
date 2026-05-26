import { FormEvent, useState } from "react";
import { Loader2 } from "lucide-react";
import { api } from "../../services/api";

export function RegisterPage() {
  const [form, setForm] = useState({ name: "", email: "", phone: "", lgpd: false });
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  async function submit(event: FormEvent) {
    event.preventDefault();
    setError("");
    setLoading(true);
    try {
      const { data } = await api.post("/registrations", {
        name: form.name,
        email: form.email,
        phone: form.phone,
        lgpd_accepted: form.lgpd,
      });
      if (data.checkout_url) {
        window.location.href = data.checkout_url;
        return;
      }
      window.location.href = data.group_url ?? "/pagamento-pendente";
    } catch {
      setError("Não foi possível finalizar sua inscrição. Confira os dados e tente novamente.");
    } finally {
      setLoading(false);
    }
  }

  return (
    <main className="min-h-screen bg-[#F7F2EA] px-5 py-10 text-[#3F3428]">
      <div className="mx-auto grid max-w-6xl gap-8 md:grid-cols-[0.9fr_1.1fr]">
        <section className="flex flex-col justify-center">
          <p className="text-sm font-bold uppercase tracking-[0.2em] text-[#A17125]">Inscrição</p>
          <h1 className="mt-3 text-4xl font-semibold leading-tight">
            Garanta sua participação na live de disciplina consciente.
          </h1>
          <p className="mt-5 leading-8 text-[#6B563F]">
            Após o cadastro você será direcionada para pagamento PIX ou Mercado Pago.
            A confirmação libera o acesso ao grupo oficial.
          </p>
        </section>
        <form onSubmit={submit} className="rounded-lg border border-[#E6D8C4] bg-white p-6 soft-shadow md:p-8">
          <Field label="Nome completo" value={form.name} onChange={(name) => setForm({ ...form, name })} />
          <Field label="Email" type="email" value={form.email} onChange={(email) => setForm({ ...form, email })} />
          <Field label="Telefone" value={form.phone} onChange={(phone) => setForm({ ...form, phone })} />
          <label className="mt-4 flex gap-3 text-sm leading-6 text-[#6B563F]">
            <input
              type="checkbox"
              checked={form.lgpd}
              onChange={(event) => setForm({ ...form, lgpd: event.target.checked })}
              className="mt-1 h-4 w-4 accent-[#9C6A22]"
              required
            />
            Autorizo o uso dos meus dados para comunicação sobre a inscrição, pagamento
            e acesso à live, conforme a LGPD.
          </label>
          {error && <p className="mt-4 rounded-lg bg-red-50 px-4 py-3 text-sm text-red-700">{error}</p>}
          <button
            disabled={loading}
            className="mt-6 flex w-full items-center justify-center gap-2 rounded-lg bg-[#9C6A22] px-5 py-4 font-semibold text-white transition hover:bg-[#7D541C] disabled:cursor-wait disabled:opacity-70"
          >
            {loading && <Loader2 size={18} className="animate-spin" />}
            Finalizar inscrição
          </button>
        </form>
      </div>
    </main>
  );
}

function Field({
  label,
  value,
  onChange,
  type = "text",
}: {
  label: string;
  value: string;
  onChange: (value: string) => void;
  type?: string;
}) {
  return (
    <label className="mb-4 block">
      <span className="mb-2 block text-sm font-semibold">{label}</span>
      <input
        required
        type={type}
        value={value}
        onChange={(event) => onChange(event.target.value)}
        className="w-full rounded-lg border border-[#D8C6AD] bg-[#FBFAF7] px-4 py-3 outline-none ring-[#B98839]/30 transition focus:ring-4"
      />
    </label>
  );
}
