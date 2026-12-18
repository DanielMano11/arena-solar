import { Outlet, useLocation } from 'react-router-dom';
import { useEffect } from 'react';
import { Cabecalho } from './components/Cabecalho/Cabecalho';
import { Rodape } from './components/Rodape/Rodape';
import './App.css';

export default function App() {
  const localizacao = useLocation();

  useEffect(() => {
    const { pathname, hash } = localizacao;
    const reduzirMovimento = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const comportamento = pathname === '/' && !reduzirMovimento ? 'smooth' : 'auto';

    if (hash) {
      const secao = document.getElementById(hash.slice(1));
      if (secao) {
        const alturaCabecalho = document.querySelector('.cabecalho')?.offsetHeight ?? 0;
        const topo = secao.getBoundingClientRect().top + window.scrollY - alturaCabecalho;
        window.scrollTo({ top: topo, behavior: comportamento });
      }
    } else {
      window.scrollTo({ top: 0, behavior: comportamento });
    }
  }, [localizacao]);

  return (
    <div className="aplicacao">
      <Cabecalho />
      <Outlet />
      <Rodape />
    </div>
  );
}
