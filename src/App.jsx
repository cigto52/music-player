import React, { useState } from "react";
import MusicPlayer from "./components/Music-Player";
import AllSongs from "./components/AllSongs";
import Playlist from "./components/Playlist";
import "./index.css";

const songsData = [
  { title: "Keep You Away", artist: "EchoBR", duration: "4:32" },
  { title: "Breaching", artist: "EchoBR", duration: "3:45" },
  { title: "Forgotten Memories", artist: "EchoBR", duration: "3:12" },
];

const playlistsData = [
  { name: "Favorites" },
  { name: "Chill" },
  { name: "Workout" },
];

function App() {
  const [currentSong, setCurrentSong] = useState(songsData[0]);
  const [isPlaying, setIsPlaying] = useState(false);

  const togglePlay = () => setIsPlaying(!isPlaying);

  return (
    <div className="app-container">
      <h1 className="app-title">Music Player</h1>

      <div className="main-content">
        <MusicPlayer
          song={currentSong}
          isPlaying={isPlaying}
          onPlayPause={togglePlay}
          onPrev={() => {}}
          onNext={() => {}}
        />

        <AllSongs
          songs={songsData}
          currentSong={currentSong}
          onSelect={setCurrentSong}
        />

        <Playlist playlists={playlistsData} />
      </div>
    </div>
  );
}

export default App;
