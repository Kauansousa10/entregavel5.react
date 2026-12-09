import { Link } from "react-router-dom";

const tarefas = [
  { id: 1, nome: "Estudar React", descricao: "Revisar componentes e rotas." },
  { id: 2, nome: "Organizar a rotina", descricao: "Planejar as atividades da semana." },
  { id: 3, nome: "Concluir o projeto", descricao: "Revisar e entregar o Entregável 5." }
];

function Lista() {
  return (
    <section>
      <h1 className="mb-2 text-3xl font-bold text-slate-900">Minhas tarefas</h1>
      <p className="mb-6 text-slate-600">Escolha uma tarefa para ver os detalhes.</p>

      <div className="grid gap-4">
        {tarefas.map((tarefa) => (
          <article key={tarefa.id} className="rounded-xl bg-white p-5 shadow">
            <h2 className="mb-2 text-xl font-bold text-slate-800">{tarefa.nome}</h2>
            <p className="mb-4 text-slate-600">{tarefa.descricao}</p>
            <Link
              to={`/item/${tarefa.id}`}
              className="font-semibold text-teal-700 hover:underline"
            >
              Ver detalhes
            </Link>
          </article>
        ))}
      </div>
    </section>
  );
}

export default Lista;