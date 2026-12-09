import { Link } from "react-router-dom";

function Home() {
  return (
    <section className="rounded-2xl bg-white p-8 shadow">
      <p className="mb-2 font-semibold text-teal-700">Organização e produtividade</p>
      <h1 className="mb-4 text-4xl font-bold text-slate-900">
        Bem-vindo ao MOVA+
      </h1>
      <p className="mb-6 max-w-2xl text-slate-600">
        Um espaço simples para acompanhar suas tarefas e organizar sua rotina.
      </p>
      <Link
        to="/tarefas"
        className="inline-block rounded-lg bg-teal-600 px-5 py-3 font-semibold text-white hover:bg-teal-700"
      >
        Ver tarefas
      </Link>
    </section>
  );
}

export default Home;