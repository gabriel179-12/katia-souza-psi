import { FormEvent, useState } from "react";
import { Loader2 } from "lucide-react";
import { Navigate, useNavigate } from "react-router-dom";
import { useAuth } from "../../context/AuthContext";

export function LoginPage() {
  const { login, isAuthenticated } = useAuth();
  const navigate = useNavigate();
  const [email, setEmail] = useState("admin@katiasouzapsi.com.br");
  const [password, setPassword] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  if (isAuthenticated) return <Navigate to="/admin" replace />;

  async function submit(event: FormEvent) {
    event.preventDefault();
    setError("");
    setLoading(true);
    try {
      await login(email, password);
      navigate("/admin");
    } catch {
      setError("Email ou senha inválidos.");
    } finally {
      setLoading(false);
    }
  }

  return (
    <main className="grid min-h-screen place-items-center bg-[#F7F2EA] px-5 text-[#3F3428]">
      <form onSubmit={submit} className="w-full max-w-md rounded-lg border border-[#E6D8C4] bg-white p-8 soft-shadow">
        <p className="text-sm font-bold uppercase tracking-[0.2em] text-[#A17125]">Admin</p>
        <h1 className="mt-3 text-3xl font-semibold">Entrar no painel</h1>
        <label className="mt-6 block">
          <span className="mb-2 block text-sm font-semibold">Email</span>
          <input
            type="email"
            value={email}
            onChange={(event) => setEmail(event.target.value)}
            className="w-full rounded-lg border border-[#D8C6AD] bg-[#FBFAF7] px-4 py-3 outline-none ring-[#B98839]/30 focus:ring-4"
          />
        </label>
        <label className="mt-4 block">
          <span className="mb-2 block text-sm font-semibold">Senha</span>
          <input
            type="password"
            value={password}
            onChange={(event) => setPassword(event.target.value)}
            className="w-full rounded-lg border border-[#D8C6AD] bg-[#FBFAF7] px-4 py-3 outline-none ring-[#B98839]/30 focus:ring-4"
          />
        </label>
        {error && <p className="mt-4 rounded-lg bg-red-50 px-4 py-3 text-sm text-red-700">{error}</p>}
        <button
          disabled={loading}
          className="mt-6 flex w-full items-center justify-center gap-2 rounded-lg bg-[#3F3428] px-5 py-4 font-semibold text-white disabled:opacity-70"
        >
          {loading && <Loader2 size={18} className="animate-spin" />}
          Entrar
        </button>
      </form>
    </main>
  );
}
