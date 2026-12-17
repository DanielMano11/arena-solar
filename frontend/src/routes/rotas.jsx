import { createBrowserRouter, Link } from 'react-router-dom';
import App from '../App';
import { Inicio } from '../pages/Inicio';
import { Cadastro } from '../components/Cadastro/Cadastro';
import { Clima } from '../pages/Clima';

export const rotas = createBrowserRouter([
  {
    path: '/',
    element: <App />,
    children: [
      { index: true, element: <Inicio /> },
      { path: 'cadastro', element: <main><Cadastro /></main> },
      { path: 'clima', element: <Clima /> },
      {
        path: '*',
        element: (
          <main className="pagina-clima">
            <h1 className="titulo-pagina-nao-encontrada">Página não encontrada</h1>
            <Link className="botao-voltar-inicio" to="/">Voltar ao início</Link>
          </main>
        )
      }
    ]
  }
]);
