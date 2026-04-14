import footerImg from '../../assets/footer-gif.gif';
import './styles.css';

export const Footer = () => {
  return (
    <footer className="footer-container">
      <img src={footerImg} alt="Footer" />
    </footer>
  );
};