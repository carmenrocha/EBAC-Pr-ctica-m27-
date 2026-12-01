
import React, { Component } from 'react';

class Song extends Component {
  render() {
    return (
      <div className="song">

        <span className="song-number">
          {this.props.number}
        </span>

        <div className="song-cover">
          ♫
        </div>

        <div className="song-info">
          <h3>{this.props.title}</h3>
          <p>{this.props.artist}</p>
        </div>

        <span className="song-album">
          {this.props.album}
        </span>

        <span className="duration">
          {this.props.duration}
        </span>

        <span className="heart">♡</span>

      </div>
    );
  }
}

export default Song;
