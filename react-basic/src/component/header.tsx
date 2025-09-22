const Header = () => {
  return (
    <header
      style={{
        display: "flex",
        justifyContent: "space-between",
        alignItems: "center",
        padding: "16px 24px",
        backgroundColor: "#282c34",
        color: "white",
      }}
    >
      {/* Logo atau Judul */}
      <h2 style={{ margin: 0 }}>MyApp</h2>

      {/* Navigasi */}
      <nav>
        <ul
          style={{
            display: "flex",
            listStyle: "none",
            gap: "20px",
            margin: 0,
            padding: 0,
          }}
        >
          <li>
            <a href="/" style={{ color: "white", textDecoration: "none" }}>
              Home
            </a>
          </li>
          <li>
            <a href="/about" style={{ color: "white", textDecoration: "none" }}>
              About
            </a>
          </li>
          <li>
            <a
              href="/contact"
              style={{ color: "white", textDecoration: "none" }}
            >
              Contact
            </a>
          </li>
        </ul>
      </nav>
    </header>
  );
};

export default Header;