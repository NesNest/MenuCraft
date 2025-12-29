const Header = () => {
  return (
    <>
      <nav
        className="header-nav"
        style={{
          boxShadow: "0px 4px 6px rgba(0,0,0,0.2)",
          textAlign: "center", // sombra solo abajo
        }}
      >
        <div className="header-container">
          <h1 className="header-title">MenuCraft</h1>
        </div>
      </nav>
    </>
  );
};
export { Header };
