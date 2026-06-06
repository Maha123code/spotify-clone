import {
  FaHome,
  FaSearch,
  FaBook,
  FaHeart,
} from "react-icons/fa";

function Sidebar() {
  return (
    <div className="sidebar">
      <h1>Spotify</h1>

      <ul>
        <li>
          <FaHome /> Home
        </li>

        <li>
          <FaSearch /> Search
        </li>

        <li>
          <FaBook /> Library
        </li>

        <li>
          <FaHeart /> Liked Songs
        </li>
      </ul>
    </div>
  );
}

export default Sidebar;