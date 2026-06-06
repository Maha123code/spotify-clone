// // function Navbar() {
// //   return <div>Navbar</div>;
// // }

// // export default Navbar;
// function Navbar() {
//   return (
//     <div className="navbar">
//       <input
//         type="text"
//         placeholder="Search Songs..."
//       />
//     </div>
//   );
// }

// export default Navbar;
function Navbar({ searchTerm, setSearchTerm }) {
  return (
    <div className="navbar">
      <input
        type="text"
        placeholder="Search Songs..."
        value={searchTerm}
        onChange={(e) =>
          setSearchTerm(e.target.value)
        }
      />
    </div>
  );
}

export default Navbar;