import "../styles/navbar.css";

export default function Navbar() {
  return (
    <header className="navbar">

      <div className="navbar-left">
        <h2>Dashboard</h2>
      </div>

      <div className="navbar-right">

        <input
          type="text"
          placeholder="Search..."
          className="search-box"
        />

        <button className="icon-btn"></button>

        <div className="profile">
          <div className="avatar">
            N
          </div>

          <div>
            <h4>Naziya</h4>
            <p>Student</p>
          </div>
        </div>

      </div>

    </header>
  );
}