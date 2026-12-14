import './App.scss'
import Header from "./components/Header/Header.jsx";
import Hero from "./components/Hero/Hero.jsx";
import NewArticles from "./components/NewArticles/NewArticles.jsx";
import Trending from "./components/Trending/Trending.jsx";
import {useState} from "react";

const App = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  return (
    <>
      <a className="skip-link" href="#main-content" inert={isMenuOpen}>Skip to main content</a>
      <Header isMenuOpen={isMenuOpen} setIsMenuOpen={setIsMenuOpen}/>
      <main id="main-content" tabIndex="-1" inert={isMenuOpen}>
        <div className="hero-articles-container">
          <Hero/>
          <NewArticles/>
        </div>
        <Trending />
      </main>
    </>
  )
}

export default App
