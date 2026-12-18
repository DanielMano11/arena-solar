import { useEffect, useState } from 'react';
import axios from 'axios';
import { localArena } from '../config/clima';
import './Clima.css';

export function Clima() {
  const [clima, setClima] = useState(null);
  const [carregando, setCarregando] = useState(true);
  const [erro, setErro] = useState('');

  useEffect(() => {
    async function carregarClima() {
      try {
        const resposta = await axios.get('https://api.open-meteo.com/v1/forecast', {
          params: {
            latitude: localArena.latitude,
            longitude: localArena.longitude,
            current: 'temperature_2m,wind_speed_10m,precipitation',
            wind_speed_unit: 'kmh'
          }
        });

        setClima(resposta.data.current);
      } catch {
        setErro('Não foi possível carregar os dados do clima.');
      } finally {
        setCarregando(false);
      }
    }

    carregarClima();
  }, []);

  function recomendarPartida() {
    if (clima.precipitation > 0) {
      return 'Há chuva no momento. Confira com a arena se as quadras estão disponíveis.';
    }
    if (clima.wind_speed_10m >= 25) {
      return 'Vento forte: pode interferir na trajetória da bola.';
    }
    if (clima.temperature_2m >= 32) {
      return 'Calor elevado: hidrate-se bem e prefira horários mais frescos.';
    }
    return 'Condições favoráveis para a prática esportiva na areia!';
  }

  return (
    <main className="pagina-clima">
      <header className="cabecalho-clima">
        <small>PLANEJE SUA PARTIDA</small>
        <h1>Clima <span>para jogar</span></h1>
        <p>Condições atuais em {localArena.nome}</p>
      </header>

      {carregando && <p className="estado-clima">Carregando clima...</p>}
      {erro && <p className="erro-clima">{erro}</p>}

      {clima && (
        <>
          <div className="dados-clima">
            <article>
              <h2>Temperatura</h2>
              <strong>{clima.temperature_2m} °C</strong>
            </article>
            <article>
              <h2>Vento</h2>
              <strong>{clima.wind_speed_10m} km/h</strong>
            </article>
            <article>
              <h2>Precipitação</h2>
              <strong>{clima.precipitation} mm</strong>
            </article>
          </div>

          <section className="recomendacao-clima">
            <h2>Recomendação para o jogo</h2>
            <p>{recomendarPartida()}</p>
          </section>
        </>
      )}
    </main>
  );
}
