import { Header } from './components/Header';
import { Home } from './pages/Home';
import { Footer } from './components/Footer';
import './App.css';

function App() {
  return (
    <div className="app-wrapper">
      <Header />
      <Home />
      <Footer />
    </div>
  );
}

export default App;