import "/src/CSS/header.css";

function Header() {
  return (
    <header className="header-style">
      <div className="header-logo-container">
        <span>LogoTipo</span>
        <span>Loja Virtual</span>
      </div>

      <nav>
        <a href="#inicio" className="nav-link">Início</a>
        <a href="#produtos" className="nav-link">Produtos</a>
        <a href="#contato" className="nav-link">Contato</a>
        <a href="#sobre" className="nav-link">Sobre</a>
      </nav>
    </header>
  );
}

export default Header;

