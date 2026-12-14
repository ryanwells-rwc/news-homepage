import './App.scss'
import Header from "./components/Header/Header.jsx";
import Hero from "./components/Hero/Hero.jsx";
import NewArticles from "./components/NewArticles/NewArticles.jsx";
import Trending from "./components/Trending/Trending.jsx";

const App = () => {
  return (
    <>
      <a className="skip-link" href="#main-content">Skip to main content</a>
      <Header />
      <main id="main-content" tabIndex="-1">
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
