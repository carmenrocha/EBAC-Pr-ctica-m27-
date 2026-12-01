
import React, { Component } from 'react';
import Header from './components/Header';
import Song from './components/Song';
import './App.css';

class App extends Component {

  componentDidMount() {
    console.log('¡RockStation cargado correctamente!');
  }

  render() {
    return (
      <div className="App">

        <Header />

        <main className="main-container">

          <section className="hero">

            <div className="hero-content">

              <span className="tag">
                ★ EDICIÓN 30 AÑOS
              </span>

              <p className="subtitle">
                BOGOTÁ • COLOMBIA • 2026
              </p>

              <h1>
                ROCK AL
                <span> PARQUE</span>
              </h1>

              <p className="description">
                Tres décadas de música, energía y libertad.
                Una selección musical para vivir el rock.
              </p>

              <div className="hero-buttons">
                <a href="#playlist" className="play-button">
                  ▶ Escuchar playlist
                </a>

                <a href="#playlist" className="more-button">
                  Explorar canciones
                </a>
              </div>

            </div>

            <div className="hero-decoration">
              <span>♫</span>
              <p>FEEL THE ROCK</p>
            </div>

          </section>

          <section className="featured">

            <div>
              <p className="section-label">
                TU MÚSICA FAVORITA
              </p>

              <h2>El sonido del festival</h2>

              <p className="section-description">
                Grandes artistas y canciones que hacen
                historia en el rock.
              </p>
            </div>

            <div className="stats">
              <div>
                <strong>30</strong>
                <span>AÑOS</span>
              </div>

              <div>
                <strong>08</strong>
                <span>CANCIONES</span>
              </div>

              <div>
                <strong>03</strong>
                <span>DÍAS</span>
              </div>
            </div>

          </section>

          <section className="playlist" id="playlist">

            <div className="playlist-heading">

              <div>
                <span className="section-label">
                  ROCK AL PARQUE 2026
                </span>

                <h2>Mi playlist</h2>
              </div>

              <span className="playlist-count">
                08 canciones
              </span>

            </div>

            <div className="song-header">
              <span>#</span>
              <span>CANCIÓN</span>
              <span>ÁLBUM</span>
              <span>TIEMPO</span>
              <span></span>
            </div>

            <div className="song-list">

              <Song
                number="01"
                title="Tu falta de querer"
                artist="Mon Laferte"
                album="Mon Laferte Vol.1"
                duration="4:38"
              />

              <Song
                number="02"
                title="Nothing Else Matters"
                artist="Apocalyptica"
                album="Plays Metallica by Four Cellos"
                duration="4:45"
              />

              <Song
                number="03"
                title="Mujer amante"
                artist="Rata Blanca"
                album="Magos, Espadas y Rosas"
                duration="6:03"
              />

              <Song
                number="04"
                title="Llueve sobre la ciudad"
                artist="Los Bunkers"
                album="Vida de perros"
                duration="4:12"
              />

              <Song
                number="05"
                title="Hunting High and Low"
                artist="Stratovarius"
                album="Infinite"
                duration="4:49"
              />

              <Song
                number="06"
                title="Papillon"
                artist="Editors"
                album="In This Light and on This Evening"
                duration="5:24"
              />

              <Song
                number="07"
                title="Sentimiento Original"
                artist="Gondwana"
                album="Alabanza"
                duration="4:05"
              />

              <Song
                number="08"
                title="Vámonos de viaje"
                artist="Bandalos Chinos"
                album="BACH"
                duration="3:50"
              />

            </div>

          </section>

          <footer className="footer">
            <p>♫ ROCKSTATION</p>
            <span>La música nos une. El rock nos identifica.</span>
            <span>Proyecto académico React I - 2026</span>
          </footer>

        </main>

      </div>
    );
  }
}

export default App;
