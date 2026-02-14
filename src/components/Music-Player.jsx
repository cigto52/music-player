import React from "react";

const MusicPlayer = ({ song, isPlaying, onPlayPause, onPrev, onNext }) => {
  return (
    <div className="music-player">
      <h2>{song.title}</h2>
      <p>{song.artist}</p>

      <div className="flex">
        <span>0:00</span>
        <input type="range" min="0" max={song.duration} />
        <span>{song.duration}</span>
      </div>

      <div className="controls">
        <button onClick={onPrev} className="button">
          ⏮
        </button>
        <button onClick={onPlayPause} className="button button-play">
          {isPlaying ? "⏸" : "▶"}
        </button>
        <button onClick={onNext} className="button">
          ⏭
        </button>
      </div>
    </div>
  );
};

export default MusicPlayer;
