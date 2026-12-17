import { Outlet, useLocation } from 'react-router-dom';
import { useEffect } from 'react';
import { Cabecalho } from './components/Cabecalho/Cabecalho';
import { Rodape } from './components/Rodape/Rodape';
import './App.css';

export default function App() {
  const { pathname, hash } = useLocation();

  useEffect(() => {
    if (hash) {
      const secao = document.getElementById(hash.slice(1));
      if (secao) secao.scrollIntoView();
    } else {
      window.scrollTo(0, 0);
    }
  }, [pathname, hash]);

  return (
    <div className="aplicacao">
      <Cabecalho />
      <Outlet />
      <Rodape />
    </div>
  );
}
