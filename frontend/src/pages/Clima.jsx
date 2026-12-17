import { useEffect, useState } from 'react';
import axios from 'axios';
import { localArena } from '../config/clima';
import './Clima.css';

export function Clima() {
  const [clima, setClima] = useState(null);
  const [carregando, setCarregando] = useState(true);
  const [erro, setErro] = useState('');
  const [atualizacao, setAtualizacao] = useState(0);

  // Consulta ao abrir a página e ao clicar em Atualizar clima.
  useEffect(() => {
    const controle = new AbortController();

    async function carregarClima() {
      setCarregando(true);
      setErro('');
      setClima(null);
      try {
        const resposta = await axios.get('https://api.open-meteo.com/v1/forecast', {
          params: {
            latitude: localArena.latitude,
            longitude: localArena.longitude,
            current: 'temperature_2m,wind_speed_10m,precipitation,weather_code',
            timezone: 'America/Fortaleza',
            wind_speed_unit: 'kmh'
          },
          timeout: 15000,
          signal: controle.signal
        });
        const atual = resposta.data.current;

        if (!atual || !Number.isFinite(atual.temperature_2m)
          || !Number.isFinite(atual.wind_speed_10m)
          || !Number.isFinite(atual.precipitation)
          || !Number.isFinite(atual.weather_code)) {
          throw new Error('Dados incompletos');
        }

        if (!controle.signal.aborted) {
          setClima(atual);
        }
      } catch {
        if (!controle.signal.aborted) {
          setErro('Não foi possível consultar o clima. Verifique sua conexão e tente novamente.');
        }
      } finally {
        if (!controle.signal.aborted) {
          setCarregando(false);
        }
      }
    }

    carregarClima();

    // Cancela a consulta quando o usuário sai da página.
    return () => controle.abort();
  }, [atualizacao]);

  function recomendarPartida() {
    if (clima.weather_code >= 95) {
      return 'Indicação de tempestade: adie a atividade ao ar livre.';
    }
    if (clima.precipitation > 0) {
      return 'Há precipitação no momento. Confira com a arena se as quadras estão disponíveis.';
    }
    if (clima.wind_speed_10m >= 25) {
      return 'Vento forte: pode interferir na trajetória da bola. Reavalie o horário da partida.';
    }
    if (clima.temperature_2m >= 32) {
      return 'Calor elevado: faça pausas, hidrate-se e prefira horários mais frescos.';
    }
    return 'Vento fraco e sem chuva no momento. Confira as condições na quadra antes de jogar.';
  }

  function atualizarClima() {
    setAtualizacao(atualizacao + 1);
  }

  return (
    <main className="pagina-clima">
    <header className="cabecalho-clima">
      <small>PLANEJE SUA PARTIDA</small>
      <h1>Clima <span>para jogar</span></h1>
      <p>Condições atuais em {localArena.nome}</p>
    </header>
    <div aria-live="polite" aria-busy={carregando}>
      {carregando && <p role="status" className="estado-clima">Consultando as condições do tempo...</p>}
      {erro && <p role="alert" className="erro-clima">{erro}</p>}
      {clima && <>
        <div className="dados-clima">
          <article><h2>Temperatura</h2><strong>{clima.temperature_2m.toLocaleString('pt-BR')} °C</strong></article>
          <article><h2>Vento</h2><strong>{clima.wind_speed_10m.toLocaleString('pt-BR')} km/h</strong></article>
          <article><h2>Precipitação</h2><strong>{clima.precipitation.toLocaleString('pt-BR')} mm</strong></article>
        </div>
        <section className="recomendacao-clima">
          <h2>Antes de entrar em quadra</h2>
          <p>{recomendarPartida()}</p>
        </section>
        <p className="horario-clima">Horário dos dados: {clima.time?.replace('T', ' às ')} (horário local).</p>
      </>}
    </div>
    <button
      className="botao-atualizar-clima"
      disabled={carregando}
      onClick={atualizarClima}
    >
      {carregando ? 'Carregando...' : 'Atualizar clima'}
    </button>
    <p className="fonte-clima">Dados meteorológicos: <a href="https://open-meteo.com/" target="_blank" rel="noreferrer">Open-Meteo</a>. Consulta realizada ao abrir esta página ou atualizar.</p>
    </main>
  );
}
