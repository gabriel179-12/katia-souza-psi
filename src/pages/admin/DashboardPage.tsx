import { useEffect, useState } from "react";
import { Area, AreaChart, Bar, BarChart, CartesianGrid, ResponsiveContainer, Tooltip, XAxis, YAxis } from "recharts";
import { MetricCard } from "../../components/ui/MetricCard";
import { api } from "../../services/api";
import { money } from "../../utils/format";

type Dashboard = {
  totals: {
    registrations: number;
    paid: number;
    pending: number;
    revenue: number;
  };
  charts: {
    registrations: Array<{ date: string; total: number }>;
    revenue: Array<{ date: string; amount: number }>;
  };
};

export function DashboardPage() {
  const [data, setData] = useState<Dashboard | null>(null);

  useEffect(() => {
    api.get("/admin/dashboard").then((response) => setData(response.data));
  }, []);

  if (!data) {
    return <div className="grid gap-4 md:grid-cols-4">{Array.from({ length: 4 }).map((_, i) => <div key={i} className="h-32 rounded-lg skeleton" />)}</div>;
  }

  return (
    <div>
      <h2 className="text-3xl font-semibold">Dashboard</h2>
      <div className="mt-6 grid gap-4 md:grid-cols-4">
        <MetricCard label="Total inscritos" value={String(data.totals.registrations)} />
        <MetricCard label="Total pagos" value={String(data.totals.paid)} />
        <MetricCard label="Pendentes" value={String(data.totals.pending)} />
        <MetricCard label="Valor arrecadado" value={money.format(data.totals.revenue)} />
      </div>
      <div className="mt-6 grid gap-5 lg:grid-cols-2">
        <ChartCard title="Inscrições por dia">
          <ResponsiveContainer width="100%" height={300}>
            <AreaChart data={data.charts.registrations}>
              <CartesianGrid stroke="#EEE3D3" />
              <XAxis dataKey="date" stroke="#806B52" />
              <YAxis stroke="#806B52" />
              <Tooltip />
              <Area type="monotone" dataKey="total" stroke="#B98839" fill="#E8D0A4" />
            </AreaChart>
          </ResponsiveContainer>
        </ChartCard>
        <ChartCard title="Financeiro confirmado">
          <ResponsiveContainer width="100%" height={300}>
            <BarChart data={data.charts.revenue}>
              <CartesianGrid stroke="#EEE3D3" />
              <XAxis dataKey="date" stroke="#806B52" />
              <YAxis stroke="#806B52" />
              <Tooltip formatter={(value) => money.format(Number(value))} />
              <Bar dataKey="amount" fill="#6B563F" radius={[6, 6, 0, 0]} />
            </BarChart>
          </ResponsiveContainer>
        </ChartCard>
      </div>
    </div>
  );
}

function ChartCard({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <section className="rounded-lg border border-[#E6D8C4] bg-white p-5 soft-shadow">
      <h3 className="mb-4 font-semibold">{title}</h3>
      {children}
    </section>
  );
}
