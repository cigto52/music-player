import React from "react";

const AllSongs = ({ songs, currentSong, onSelect }) => {
  return (
    <div className="all-songs">
      <h2>All Songs ({songs.length})</h2>
      <ul>
        {songs.map((song, index) => (
          <li
            key={index}
            className={`song-item ${
              currentSong.title === song.title ? "active" : ""
            }`}
            onClick={() => onSelect(song)}
          >
            <div className="song-info">
              <p>{song.title}</p>
              <p className="artist">{song.artist}</p>
            </div>
            <span className="duration">{song.duration}</span>
          </li>
        ))}
      </ul>
    </div>
  );
};

export default AllSongs;
