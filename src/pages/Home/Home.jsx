import { Link } from 'react-router-dom';
import './Home.css';

const Home = () => {
  return (
    <div className="home-container">
      <h1>¡Bienvenido a ComicStore! 💥</h1>
      <p>El mejor lugar para encontrar tus historietas favoritas.</p>
      <Link to="/productos">
        <button className="home-btn">Ver Catálogo</button>
      </Link>
    </div>
  );
};
export default Home;