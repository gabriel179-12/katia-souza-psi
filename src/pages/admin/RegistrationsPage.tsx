import { useCallback, useEffect, useState } from "react";
import { Download, Search, Trash2 } from "lucide-react";
import { api } from "../../services/api";
import { dateTime } from "../../utils/format";

type Registration = {
  id: number;
  name: string;
  email: string;
  phone: string;
  payment_status: "pending" | "paid" | "cancelled";
  created_at: string;
};

export function RegistrationsPage() {
  const [items, setItems] = useState<Registration[]>([]);
  const [search, setSearch] = useState("");
  const [status, setStatus] = useState("");

  const load = useCallback(() => {
    api.get("/admin/registrations", { params: { search, status } }).then((response) => setItems(response.data.data));
  }, [search, status]);

  useEffect(() => {
    load();
  }, [load]);

  async function updateStatus(id: number, payment_status: string) {
    await api.patch(`/admin/registrations/${id}/status`, { payment_status });
    load();
  }

  async function remove(id: number) {
    await api.delete(`/admin/registrations/${id}`);
    load();
  }

  function exportCsv() {
    window.open(`${import.meta.env.VITE_API_URL ?? "http://localhost:8080/api"}/admin/registrations/export?token=${localStorage.getItem("admin_token")}`, "_blank");
  }

  return (
    <div>
      <div className="flex flex-col justify-between gap-4 md:flex-row md:items-center">
        <h2 className="text-3xl font-semibold">Inscrições</h2>
        <button onClick={exportCsv} className="inline-flex items-center gap-2 rounded-lg bg-[#3F3428] px-4 py-3 text-sm font-semibold text-white">
          <Download size={16} /> Exportar CSV
        </button>
      </div>
      <div className="mt-6 grid gap-3 md:grid-cols-[1fr_220px]">
        <label className="relative">
          <Search className="absolute left-3 top-3.5 text-[#9A8060]" size={18} />
          <input
            value={search}
            onChange={(event) => setSearch(event.target.value)}
            placeholder="Pesquisar por nome, email ou telefone"
            className="w-full rounded-lg border border-[#D8C6AD] bg-white py-3 pl-10 pr-4 outline-none ring-[#B98839]/30 focus:ring-4"
          />
        </label>
        <select
          value={status}
          onChange={(event) => setStatus(event.target.value)}
          className="rounded-lg border border-[#D8C6AD] bg-white px-4 py-3 outline-none ring-[#B98839]/30 focus:ring-4"
        >
          <option value="">Todos os status</option>
          <option value="pending">Pendente</option>
          <option value="paid">Pago</option>
          <option value="cancelled">Cancelado</option>
        </select>
      </div>
      <div className="mt-5 overflow-hidden rounded-lg border border-[#E6D8C4] bg-white soft-shadow">
        <div className="overflow-x-auto">
          <table className="w-full min-w-[860px] text-left text-sm">
            <thead className="bg-[#EFE2CF] text-[#6B563F]">
              <tr>
                <th className="px-4 py-3">Nome</th>
                <th className="px-4 py-3">Email</th>
                <th className="px-4 py-3">Telefone</th>
                <th className="px-4 py-3">Status</th>
                <th className="px-4 py-3">Data</th>
                <th className="px-4 py-3">Ações</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[#EFE2CF]">
              {items.map((item) => (
                <tr key={item.id}>
                  <td className="px-4 py-3 font-semibold">{item.name}</td>
                  <td className="px-4 py-3">{item.email}</td>
                  <td className="px-4 py-3">{item.phone}</td>
                  <td className="px-4 py-3">
                    <select
                      value={item.payment_status}
                      onChange={(event) => updateStatus(item.id, event.target.value)}
                      className="rounded-md border border-[#D8C6AD] px-2 py-1"
                    >
                      <option value="pending">Pendente</option>
                      <option value="paid">Pago</option>
                      <option value="cancelled">Cancelado</option>
                    </select>
                  </td>
                  <td className="px-4 py-3">{dateTime(item.created_at)}</td>
                  <td className="px-4 py-3">
                    <button onClick={() => remove(item.id)} className="rounded-md p-2 text-red-700 hover:bg-red-50" aria-label="Excluir inscrição">
                      <Trash2 size={16} />
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
