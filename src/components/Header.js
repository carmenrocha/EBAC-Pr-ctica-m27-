import React, { Component } from 'react';

class Header extends Component {
  render() {
    return (
      <header className="header">
        <div className="logo">
          <span className="logo-icon">♫</span>
          <span>ROCK<span className="pink">STATION</span></span>
        </div>

        <nav>
          <span>Inicio</span>
          <span>Mi biblioteca</span>
          <span>Playlists</span>
        </nav>

        <div className="edition">
          ROCK AL PARQUE 2026
        </div>
      </header>
    );
  }
}

export default Header;
