import NavBar from '../NavBar/NavBar';
import './Header.css';

const Header = () => {
  return (
    <header className="header-container">
      <div className="logo">
        <h1>🦸‍♂️ ComicStore</h1>
      </div>
      <NavBar />
    </header>
  );
};

export default Header;