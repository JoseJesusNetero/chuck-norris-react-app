import logo from '../../assets/logo.png';
import './styles.css';

export const Header = () => {
  return (
    <header className="header-container">
      <img src={logo} alt="Logo" />
    </header>
  );
};