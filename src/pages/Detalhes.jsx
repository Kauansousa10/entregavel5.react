import { Link, useParams } from "react-router-dom";

const tarefas = [
  { id: 1, nome: "Estudar React", descricao: "Revisar componentes e rotas." },
  { id: 2, nome: "Organizar a rotina", descricao: "Planejar as atividades da semana." },
  { id: 3, nome: "Concluir o projeto", descricao: "Revisar e entregar o Entregável 5." }
];

function Detalhes() {
  const { id } = useParams();
  const tarefa = tarefas.find((item) => item.id === Number(id));

  if (!tarefa) {
    return (
      <section className="rounded-xl bg-white p-6 shadow">
        <h1 className="mb-3 text-2xl font-bold">Tarefa não encontrada</h1>
        <Link to="/tarefas" className="text-teal-700 underline">Voltar para tarefas</Link>
      </section>
    );
  }

  return (
    <section className="rounded-xl bg-white p-6 shadow">
      <p className="mb-2 font-semibold text-teal-700">Detalhes da tarefa</p>
      <h1 className="mb-3 text-3xl font-bold text-slate-900">{tarefa.nome}</h1>
      <p className="mb-6 text-slate-600">{tarefa.descricao}</p>
      <Link to="/tarefas" className="font-semibold text-teal-700 hover:underline">
        Voltar para tarefas
      </Link>
    </section>
  );
}

export default Detalhes;