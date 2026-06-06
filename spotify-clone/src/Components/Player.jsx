// // function Player() {
// //   return (
// //     <div className="player">

// //       <div className="player-left">
// //         <h4>Shape of You</h4>
// //         <p>Ed Sheeran</p>
// //       </div>

// //       <div className="player-center">
// //         <button>⏮</button>
// //         <button>▶</button>
// //         <button>⏭</button>
// //       </div>

// //       <div className="player-right">
// //         🔊
// //       </div>

// //     </div>
// //   );
// // }

// // export default Player;
// function Player({ currentSong }) {
//   return (
//     <div className="player">

//       <div className="player-left">

//         <h4>
//           {currentSong
//             ? currentSong.title
//             : "Select a Song"}
//         </h4>

//         <p>
//           {currentSong
//             ? currentSong.artist
//             : "No Artist"}
//         </p>

//       </div>

//       <div className="player-center">
//         <button>⏮</button>
//         <button>▶</button>
//         <button>⏭</button>
//       </div>

//       <div className="player-right">
//         🔊
//       </div>

//     </div>
//   );
// }

// export default Player;
import { useEffect, useRef, useState } from "react";

function Player({
  currentSong,
  isPlaying,
  setIsPlaying,
}) {
  const audioRef = useRef(null);

  const [currentTime, setCurrentTime] = useState(0);
  const [duration, setDuration] = useState(0);
  const [volume, setVolume] = useState(1);

  const formatTime = (time) => {
    const mins = Math.floor(time / 60);
    const secs = Math.floor(time % 60);

    return `${mins}:${secs < 10 ? "0" + secs : secs}`;
  };

  const handleVolumeChange = (e) => {
    const value = Number(e.target.value);

    setVolume(value);

    if (audioRef.current) {
      audioRef.current.volume = value;
    }
  };

  const muteAudio = () => {
    if (audioRef.current) {
      audioRef.current.volume = 0;
      setVolume(0);
    }
  };

  useEffect(() => {
    if (currentSong && audioRef.current) {
      audioRef.current.load();
      setCurrentTime(0);
    }
  }, [currentSong]);

  useEffect(() => {
    const audio = audioRef.current;

    if (!audio) return;

    const updateTime = () => {
      setCurrentTime(audio.currentTime);
      setDuration(audio.duration || 0);
    };

    audio.addEventListener(
      "timeupdate",
      updateTime
    );

    return () => {
      audio.removeEventListener(
        "timeupdate",
        updateTime
      );
    };
  }, [currentSong]);

  const handlePlayPause = () => {
    if (!currentSong) return;

    if (isPlaying) {
      audioRef.current.pause();
    } else {
      audioRef.current.play();
    }

    setIsPlaying(!isPlaying);
  };

  return (
    <div className="player">
      <div className="player-left">
        <h4>
          {currentSong
            ? currentSong.title
            : "Select a Song"}
        </h4>

        <p>
          {currentSong
            ? currentSong.artist
            : "No Artist"}
        </p>
      </div>

      <div className="player-center">
        <button>⏮</button>

        <button onClick={handlePlayPause}>
          {isPlaying ? "⏸" : "▶"}
        </button>

        <button>⏭</button>

        <div className="progress-container">
          <span>{formatTime(currentTime)}</span>

          <input
            type="range"
            min="0"
            max={duration || 0}
            value={currentTime}
            onChange={(e) => {
              audioRef.current.currentTime =
                e.target.value;

              setCurrentTime(
                Number(e.target.value)
              );
            }}
          />

          <span>{formatTime(duration)}</span>
        </div>
      </div>

      <div className="player-right">
        <button onClick={muteAudio}>
          🔇
        </button>

        <input
          type="range"
          min="0"
          max="1"
          step="0.1"
          value={volume}
          onChange={handleVolumeChange}
        />
      </div>

      {currentSong && (
        <audio ref={audioRef}>
          <source
            src={currentSong.audio}
            type="audio/mpeg"
          />
        </audio>
      )}
    </div>
  );
}

export default Player;