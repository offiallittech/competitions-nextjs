import React, { useRef, useState } from "react";
import AudioPlayer from "react-audio-player";
import { PlayIcon, PauseIcon } from "../../utility/iconsLibrary"; // Adjust icon import path

const AppAudioPlayer = ({ url }) => {
  const audioRef = useRef();
  const [isPlaying, setIsPlaying] = useState(false);

  const handlePlayPause = () => {
    setIsPlaying(!isPlaying);
    if (isPlaying) {
      audioRef.current.audioEl.pause();
    } else {
      audioRef.current.audioEl.play();
    }
  };

  return (
    <div className="audioPlayerContainer">
      <AudioPlayer
        ref={audioRef}
        src={url}
        // onPlay={() => setIsPlaying(true)}
        // onPause={() => setIsPlaying(false)}
        // onEnded={() => setIsPlaying(false)}
        controls
      />
      {/* <button className="playPauseButton" onClick={handlePlayPause}>
        {isPlaying ? <PauseIcon /> : <PlayIcon />}
      </button> */}
    </div>
  );
};

export default AppAudioPlayer;
