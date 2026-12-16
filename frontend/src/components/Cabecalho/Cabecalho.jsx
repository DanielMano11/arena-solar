import { Link } from 'react-router-dom';
import './Cabecalho.css';

export function Cabecalho() {
  return (
    <header className="cabecalho">
      <div className="container">
        <Link to="/">
          <img src="/images/logo.png" alt="Arena Solar" className="logo" />
        </Link>

        <nav className="menu">
          <Link to="/">Início</Link>
          <Link to="/#sobre">Sobre a arena</Link>
          <Link to="/#modalidades">Modalidades</Link>
          <Link to="/#estrutura">Estrutura</Link>
          <Link to="/cadastro">Cadastro</Link>
          <Link to="/clima">Clima para jogar</Link>
        </nav>

        <Link to="/cadastro" className="botao-atleta">
          <span>ÁREA DO ATLETA</span>
        </Link>
      </div>
    </header>
  );
}

export default Cabecalho;
