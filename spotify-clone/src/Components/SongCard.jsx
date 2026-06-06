// // // function SongCard() {
// // //   return <div>Song Card</div>;
// // // }

// // // export default SongCard;
// // function SongCard({ song }) {
// //   return (
// //     <div className="song-card">
// //       <img
// //         src={song.image}
// //         alt={song.title}
// //       />

// //       <h4>{song.title}</h4>

// //       <p>{song.artist}</p>
// //     </div>
// //   );
// // }

// // export default SongCard;
// function SongCard({
//   song,
//   setCurrentSong,
//   toggleLike,
//   likedSongs,
//   return (
//     <div
//       className="song-card"
//       onClick={() => setCurrentSong(song)}
//     >
//       <img
//         src={song.image}
//         alt={song.title}
//       />

//       <h4>{song.title}</h4>

//       <p>{song.artist}</p>
//     </div>
//   );
// }

// export default SongCard;
function SongCard({
  song,
  setCurrentSong,
  toggleLike,
  likedSongs = [],
}) {
  return (
    <div
      className="song-card"
      onClick={() => setCurrentSong(song)}
    >
      <img
        src={song.image}
        alt={song.title}
      />

      <h4>{song.title}</h4>

      <p>{song.artist}</p>

      <button
        onClick={(e) => {
          e.stopPropagation();
          toggleLike(song);
        }}
      >
        {likedSongs.some(
          (item) => item.id === song.id
        )
          ? "❤️"
          : "🤍"}
      </button>
    </div>
  );
}

export default SongCard;