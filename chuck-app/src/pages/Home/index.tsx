import { useState } from 'react';
import chuckImg from '../../assets/chuck-norris.png';
import boobiesGif from '../../assets/boobies.gif';
import './styles.css';

export const Home = () => {
  const [currentImg, setCurrentImg] = useState(chuckImg);
  const [joke, setJoke] = useState('');

  const handleJoke = async () => {
    try {
      const response = await fetch('https://api.chucknorris.io/jokes/random');
      const data = await response.json();
      setJoke(data.value);
      setCurrentImg(boobiesGif); // Muda para o gif após o clique
    } catch (error) {
      console.error("Erro na API");
    }
  };

  return (
    <main className="home-container">
      <div className="home-content">
        <img src={currentImg} alt="Chuck" className="main-image" />
        
        <button onClick={handleJoke} className="btn-joke">
          Clique para ver uma piada
        </button>

        {joke && <p className="joke-text">{joke}</p>}
      </div>
    </main>
  );
};