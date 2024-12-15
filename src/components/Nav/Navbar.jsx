import Search from "./Search";
import NumResults from "../Numresults";

function Navbar() {
  return (
    <nav className="nav-bar">
      <div className="logo">
        <span role="img">🍿</span>
        <h1>usePopcorn</h1>
      </div>
      <Search />
      <NumResults />
    </nav>
  );
}

export default Navbar;
