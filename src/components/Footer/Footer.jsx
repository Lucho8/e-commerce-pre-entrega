import React from 'react';
import './Footer.css';

const Footer = () => {
  return (
    <footer className="footer-container">
      <div className="company-info">
        <h3>ComicStore S.A.</h3>
        <p>Tu tienda de confianza para las mejores historietas y mangas.</p>
        <p>📍 Calle Falsa 123, Ciudad de los Héroes</p>
      </div>

      <div className="team-cards">
        <h4>Conoce a nuestro equipo:</h4>
        <div className="cards-container">
          <div className="team-card">
            <h5>Clark K.</h5>
            <p>Especialista en DC</p>
          </div>
          <div className="team-card">
            <h5>Peter P.</h5>
            <p>Experto en Marvel</p>
          </div>
          <div className="team-card">
            <h5>Bruce W.</h5>
            <p>Gerente de Finanzas</p>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;