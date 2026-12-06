import { Link, useLocation } from 'react-router-dom';
import { montarUrlImagem } from '../App';

const Header = () => {
  const location = useLocation();

  const handleIrParaModelos = (event) => {
    if (location.pathname === '/') {
      event.preventDefault();
      const secaoModelos = document.getElementById('modelos');
      if (secaoModelos) {
        secaoModelos.scrollIntoView({ behavior: 'smooth' });
      }
    }
  };

  return (
    <header className="header">
      <Link to="/" className="logo" style={{ textDecoration: 'none', color: '#ffffff' }}>
        <img
          src={montarUrlImagem('logo-png.png')}
          alt="BRV Motors"
          className="imagem-logo"
        />
        <span>
          BRV <strong>MOTORS</strong>
        </span>
      </Link>

      <nav className="navegacao">
        <Link to="/">INÍCIO</Link>
        <Link to="/#modelos" onClick={handleIrParaModelos}>
          DESTAQUES
        </Link>
        <Link to="/estoque">ESTOQUE</Link>
        <Link to="/#contato">CONTATO</Link>
      </nav>
    </header>
  );
};

export default Header;