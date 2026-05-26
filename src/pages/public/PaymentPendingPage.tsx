import { Link } from "react-router-dom";

export function PaymentPendingPage() {
  return (
    <main className="grid min-h-screen place-items-center bg-[#F7F2EA] px-5 text-center text-[#3F3428]">
      <div className="max-w-lg rounded-lg border border-[#E6D8C4] bg-white p-8 soft-shadow">
        <p className="text-sm font-bold uppercase tracking-[0.2em] text-[#A17125]">Inscrição recebida</p>
        <h1 className="mt-3 text-3xl font-semibold">Estamos aguardando a confirmação do pagamento.</h1>
        <p className="mt-4 leading-7 text-[#6B563F]">
          Assim que o Mercado Pago confirmar, você receberá o email com acesso e o sistema
          atualizará seu status automaticamente.
        </p>
        <Link to="/" className="mt-6 inline-flex rounded-lg bg-[#3F3428] px-5 py-3 font-semibold text-white">
          Voltar para a página da live
        </Link>
      </div>
    </main>
  );
}
