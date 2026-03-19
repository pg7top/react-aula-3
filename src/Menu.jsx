import { Link } from "react-router-dom";

export function Menu() {
  return (
    <header className="header">
      {/* “Marca”/título do site leva para Home */}
      <Link to="/" className="header__brand">Meu Site</Link>

      {/* Navegação */}
      <nav className="header__nav">
        <Link to="/">Home</Link>
        <Link to="/sobre">Sobre Nós</Link>
        <Link to="/cadastro">Cadastro</Link>
        <Link to="/contato">Contato</Link>
      </nav>
    </header>
  );
}