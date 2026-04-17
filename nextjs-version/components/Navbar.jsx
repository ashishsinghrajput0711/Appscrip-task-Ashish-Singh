export default function Navbar({ setSearchTerm }) {
  return (
    <>
      <div className="topbar">Free Shipping on all orders</div>

      <header className="navbar">
        <div className="logo">LOGO</div>

        <nav className="menu">
          <a>Shop</a>
          <a>Skills</a>
          <a>Stories</a>
        </nav>

        {/* 🔍 SEARCH BAR */}
        <div className="search-box">
          <input
            type="text"
            placeholder="Search..."
            onChange={(e) => setSearchTerm(e.target.value)}
          />
        </div>

        <div className="icons">❤️ 🛒 👤</div>
      </header>
    </>
  );
}