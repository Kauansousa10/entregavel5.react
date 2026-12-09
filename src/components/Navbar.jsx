import { NavLink } from "react-router-dom";

function Navbar() {
  const estiloLink = ({ isActive }) =>
    isActive
      ? "font-bold text-teal-300"
      : "text-white hover:text-teal-200";

  return (
    <header className="bg-slate-900 shadow-md">
      <nav className="mx-auto flex max-w-5xl items-center justify-between px-5 py-5">
        <NavLink to="/" className="text-2xl font-bold text-white">
          MOVA<span className="text-teal-300">+</span>
        </NavLink>

        <div className="flex gap-6">
          <NavLink to="/" end className={estiloLink}>Início</NavLink>
          <NavLink to="/tarefas" className={estiloLink}>Tarefas</NavLink>
        </div>
      </nav>
    </header>
  );
}

export default Navbar;