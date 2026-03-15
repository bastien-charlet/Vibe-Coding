import React from 'react';
import './UIOverlay.css';

// 1. Update the arguments here to match what App.jsx is sending
const UIOverlay = ({ currentOutfit, setOutfit, setAction }) => {
  return (
    <div className="ui-container">
      <div className="top-left-info">
        <p className="category-label">Informations personnage</p>
        <h1 className="character-title">Lycoris Recoil<p className="separator">/</p>Chisato</h1>
      </div>

      <nav className="main-nav">
        <div className="nav-item active">
          <img src="/assets/chisato2.jpg" alt="Chisato" className="char-img" />
        </div>
        <div className="nav-item disabled">
          <img src="/assets/takina2.jpg" alt="Takina" className="char-img" />
        </div>
        <div className="nav-item disabled">
          <img src="/assets/mizuki2.jpg" alt="Mizuki" className="char-img" />
        </div>
        <div className="nav-item disabled">
          <img src="/assets/kurumi2.jpg" alt="Kurumi" className="char-img" />
        </div>
      </nav>

      <aside className="left-menu">
        <h3>OUTFITS</h3>
        <section className="menu-section">
          <button className={currentOutfit === 'Uniform' ? 'active' : ''} onClick={() => setOutfit('Uniform')}>
            <img src="/assets/uniform.png" alt="Uniform" />
            <span>Uniforme</span>
          </button>
          <button className={currentOutfit === 'Chic' ? 'active' : ''} onClick={() => setOutfit('Chic')}>
            <img src="/assets/chic.png" alt="Chic" />
            <span>Chic</span>
          </button>
          <button className={currentOutfit === 'Casual' ? 'active' : ''} onClick={() => setOutfit('Casual')}>
            <img src="/assets/casual.png" alt="Casual" />
            <span>Décontracté</span>
          </button>
        </section>

        <h3>ANIMATIONS</h3>
        <section className="menu-section">
          <button onClick={() => setAction('Pose')}><span>Pose</span></button>
          <button onClick={() => setAction('Dancing')}><span>Dancing</span></button>
          <button onClick={() => setAction('Waving')}><span>Waving</span></button>
        </section>
      </aside>

      <aside className="right-panel">
         <div className="info-box">
          <h2>Chisato Nishikigi</h2>
          <hr />
          <div className="stats-list">
            <div className="stat"><span>Japonais:</span> <span>錦木 千束</span></div>
            <div className="stat"><span>Romaji:</span> <span>Nishikigi Chisato</span></div>
            <div className="stat"><span>Anniversaire:</span> <span>23/09</span></div>
            <div className="stat"><span>Age:</span> <span>18</span></div>
            <div className="stat"><span>Taille:</span> <span>162cm (5'3)</span></div>
            <div className="stat"><span>Groupe sanguin:</span> <span>AB</span></div>
            <div className="stat"><span>Nom de code:</span> <span>LC2808</span></div>
            <div className="stat"><span>Voice:</span> <span>Chika Anzai</span></div>
          </div>
        </div>
      </aside>
    </div>
  );
};

export default UIOverlay;