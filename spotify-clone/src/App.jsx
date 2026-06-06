// // import { useState } from 'react'
// // import reactLogo from './assets/react.svg'
// // import viteLogo from './assets/vite.svg'
// // import heroImg from './assets/hero.png'
// // import './App.css'

// // function App() {
// //   const [count, setCount] = useState(0)

// //   return (
// //     <>
// //       <section id="center">
// //         <div className="hero">
// //           <img src={heroImg} className="base" width="170" height="179" alt="" />
// //           <img src={reactLogo} className="framework" alt="React logo" />
// //           <img src={viteLogo} className="vite" alt="Vite logo" />
// //         </div>
// //         <div>
// //           <h1>Get started</h1>
// //           <p>
// //             Edit <code>src/App.jsx</code> and save to test <code>HMR</code>
// //           </p>
// //         </div>
// //         <button
// //           type="button"
// //           className="counter"
// //           onClick={() => setCount((count) => count + 1)}
// //         >
// //           Count is {count}
// //         </button>
// //       </section>

// //       <div className="ticks"></div>

// //       <section id="next-steps">
// //         <div id="docs">
// //           <svg className="icon" role="presentation" aria-hidden="true">
// //             <use href="/icons.svg#documentation-icon"></use>
// //           </svg>
// //           <h2>Documentation</h2>
// //           <p>Your questions, answered</p>
// //           <ul>
// //             <li>
// //               <a href="https://vite.dev/" target="_blank">
// //                 <img className="logo" src={viteLogo} alt="" />
// //                 Explore Vite
// //               </a>
// //             </li>
// //             <li>
// //               <a href="https://react.dev/" target="_blank">
// //                 <img className="button-icon" src={reactLogo} alt="" />
// //                 Learn more
// //               </a>
// //             </li>
// //           </ul>
// //         </div>
// //         <div id="social">
// //           <svg className="icon" role="presentation" aria-hidden="true">
// //             <use href="/icons.svg#social-icon"></use>
// //           </svg>
// //           <h2>Connect with us</h2>
// //           <p>Join the Vite community</p>
// //           <ul>
// //             <li>
// //               <a href="https://github.com/vitejs/vite" target="_blank">
// //                 <svg
// //                   className="button-icon"
// //                   role="presentation"
// //                   aria-hidden="true"
// //                 >
// //                   <use href="/icons.svg#github-icon"></use>
// //                 </svg>
// //                 GitHub
// //               </a>
// //             </li>
// //             <li>
// //               <a href="https://chat.vite.dev/" target="_blank">
// //                 <svg
// //                   className="button-icon"
// //                   role="presentation"
// //                   aria-hidden="true"
// //                 >
// //                   <use href="/icons.svg#discord-icon"></use>
// //                 </svg>
// //                 Discord
// //               </a>
// //             </li>
// //             <li>
// //               <a href="https://x.com/vite_js" target="_blank">
// //                 <svg
// //                   className="button-icon"
// //                   role="presentation"
// //                   aria-hidden="true"
// //                 >
// //                   <use href="/icons.svg#x-icon"></use>
// //                 </svg>
// //                 X.com
// //               </a>
// //             </li>
// //             <li>
// //               <a href="https://bsky.app/profile/vite.dev" target="_blank">
// //                 <svg
// //                   className="button-icon"
// //                   role="presentation"
// //                   aria-hidden="true"
// //                 >
// //                   <use href="/icons.svg#bluesky-icon"></use>
// //                 </svg>
// //                 Bluesky
// //               </a>
// //             </li>
// //           </ul>
// //         </div>
// //       </section>

// //       <div className="ticks"></div>
// //       <section id="spacer"></section>
// //     </>
// //   )
// // }

// // export default App
// import Sidebar from "./components/Sidebar";
// import Navbar from "./components/Navbar";
// import SongCard from "./Components/SongCard";

// import { songs } from "./data/songs";
// import "./App.css";

// function App() {
//   return (
//     <>
//       <Sidebar />
//        <div className="main">
//         <Navbar />

//         <h2>Trending Songs</h2>
//          <div className="songs">
//           {songs.map((song) => (
//             <SongCard
//               key={song.id}
//               song={song}
//             />
//       </div>
//     </>
//   );
// }

// export default App;
// import { useState } from "react";
// import Sidebar from "./Components/Sidebar";
// import Navbar from "./Components/Navbar";
// import SongCard from "./Components/SongCard";
// import Player from "./Components/Player";
// import { songs } from "./data/songs";

// import "./App.css";

// function App() {
//   const [currentSong, setCurrentSong] = useState(null);
//   const [isPlaying, setIsPlaying] = useState(false);
//   const [searchTerm, setSearchTerm] = useState("");
//   const [likedSongs, setLikedSongs] = useState([]);
//   const [playlistName, setPlaylistName] = useState("");
// const [playlists, setPlaylists] = useState([]);
//   const filteredSongs = songs.filter((song) =>
//   song.title.toLowerCase().includes(searchTerm.toLowerCase())
  
// );
// const toggleLike = (song) => {
//   const exists = likedSongs.find(
//     (item) => item.id === song.id
//   );
// const createPlaylist = () => {
//   if (playlistName.trim() === "") return;

//   setPlaylists([
//     ...playlists,
//     {
//       id: Date.now(),
//       name: playlistName,
//     },
//   ]);

//   setPlaylistName("");
// };
//   if (exists) {
//     setLikedSongs(
//       likedSongs.filter(
//         (item) => item.id !== song.id
//       )
//     );
//   } else {
//     setLikedSongs([...likedSongs, song]);
//   }
// };
//   return (
//     <>
//       <Sidebar />

//       <div className="main">
//         <Navbar 
//         searchTerm={searchTerm}
//   setSearchTerm={setSearchTerm}/>
//         <Player currentSong={currentSong} isPlaying={isPlaying}
//   setIsPlaying={setIsPlaying}/>
// <h2>Recently Played</h2>

// <div className="recently-played">

//   <div className="recent-card">
//     🎵 Daily Mix 1
//   </div>

//   <div className="recent-card">
//     🎧 Top Hits
//   </div>

//   <div className="recent-card">
//     🔥 Trending Now
//   </div>

//   <div className="recent-card">
//     ❤️ Liked Songs
//   </div>

// </div>
// <h2>🎵 Create Playlist</h2>

// <div className="playlist-form">
//   <input
//     type="text"
//     placeholder="Enter Playlist Name"
//     value={playlistName}
//     onChange={(e) =>
//       setPlaylistName(e.target.value)
//     }
//   />

//   <button onClick={createPlaylist}>
//     Create
//   </button>
// </div>

// <h2>Your Playlists</h2>

// <div className="playlist-container">
//   {playlists.map((playlist) => (
//     <div
//       key={playlist.id}
//       className="playlist-card"
//     >
//       🎵 {playlist.name}
//     </div>
//   ))}
// </div>
//         <h2>Trending Songs</h2>

//         <div className="songs">
//           {filteredSongs.map((song) => (
//             <SongCard
//               key={song.id}
//               song={song}
//               setCurrentSong={setCurrentSong}
//               toggleLike={toggleLike}
//   likedSongs={likedSongs}
//             />
//           ))}
//         </div>
//       </div>
//     </>
//   );
// }

// export default App;
import { useState } from "react";
import Sidebar from "./Components/Sidebar";
import Navbar from "./Components/Navbar";
import SongCard from "./Components/SongCard";
import Player from "./Components/Player";
import { songs } from "./data/songs";

import "./App.css";

function App() {
  const [currentSong, setCurrentSong] = useState(null);
  const [isPlaying, setIsPlaying] = useState(false);
  const [searchTerm, setSearchTerm] = useState("");
  const [likedSongs, setLikedSongs] = useState([]);
  const [playlistName, setPlaylistName] = useState("");
  const [playlists, setPlaylists] = useState([]);

  const filteredSongs = songs.filter((song) =>
    song.title.toLowerCase().includes(searchTerm.toLowerCase())
  );

  const toggleLike = (song) => {
    const exists = likedSongs.find(
      (item) => item.id === song.id
    );

    if (exists) {
      setLikedSongs(
        likedSongs.filter(
          (item) => item.id !== song.id
        )
      );
    } else {
      setLikedSongs([...likedSongs, song]);
    }
  };

  const createPlaylist = () => {
    if (playlistName.trim() === "") return;

    setPlaylists([
      ...playlists,
      {
        id: Date.now(),
        name: playlistName,
      },
    ]);

    setPlaylistName("");
  };

  return (
    <>
      <Sidebar />

      <div className="main">
        <Navbar
          searchTerm={searchTerm}
          setSearchTerm={setSearchTerm}
        />

        <h2>Recently Played</h2>

        <div className="recently-played">
          <div className="recent-card">🎵 Daily Mix 1</div>
          <div className="recent-card">🎧 Top Hits</div>
          <div className="recent-card">🔥 Trending Now</div>
          <div className="recent-card">❤️ Liked Songs</div>
        </div>

        <h2>❤️ Liked Songs</h2>

        <div className="songs">
          {likedSongs.length === 0 ? (
            <p>No liked songs yet</p>
          ) : (
            likedSongs.map((song) => (
              <SongCard
                key={song.id}
                song={song}
                setCurrentSong={setCurrentSong}
                toggleLike={toggleLike}
                likedSongs={likedSongs}
              />
            ))
          )}
        </div>

        <h2>🎵 Create Playlist</h2>

        <div className="playlist-form">
          <input
            type="text"
            placeholder="Enter Playlist Name"
            value={playlistName}
            onChange={(e) =>
              setPlaylistName(e.target.value)
            }
          />

          <button onClick={createPlaylist}>
            Create
          </button>
        </div>

        <h2>Your Playlists</h2>

        <div className="playlist-container">
          {playlists.map((playlist) => (
            <div
              key={playlist.id}
              className="playlist-card"
            >
              🎵 {playlist.name}
            </div>
          ))}
        </div>

        <h2>Trending Songs</h2>

        <div className="songs">
          {filteredSongs.map((song) => (
            <SongCard
              key={song.id}
              song={song}
              setCurrentSong={setCurrentSong}
              toggleLike={toggleLike}
              likedSongs={likedSongs}
            />
          ))}
        </div>
      </div>

      <Player
        currentSong={currentSong}
        isPlaying={isPlaying}
        setIsPlaying={setIsPlaying}
      />
    </>
  );
}

export default App;