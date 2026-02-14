import React from "react";

const Playlist = ({ playlists }) => {
  return (
    <div className="playlist">
      <h2>Playlists</h2>
      <ul>
        {playlists.map((pl, idx) => (
          <li key={idx} className="playlist-item">
            {pl.name}
          </li>
        ))}
      </ul>
    </div>
  );
};

export default Playlist;
