import './Header.scss'
import iconLogo from '../../assets/icons/logo.svg'
import iconMenu from '../../assets/icons/icon-menu.svg'
import iconMenuClose from '../../assets/icons/icon-menu-close.svg'
import {useEffect, useRef} from "react";

const Header = ({isMenuOpen, setIsMenuOpen}) => {
  const menuButtonRef = useRef(null);

  useEffect(() => {
    const handleKeyDown = (event) => {
      if (event.key === 'Escape') {
        setIsMenuOpen(false);
        menuButtonRef.current?.focus();
      }
    }

    if (!isMenuOpen)
      return;

    window.addEventListener('keydown', handleKeyDown);

    return (() => {
      window.removeEventListener('keydown', handleKeyDown);
    })
  }, [isMenuOpen])

  return (<header className="header">
    <a href="/" className="header__logo">
      <img src={iconLogo} alt="W. News Homepage"/>
    </a>
    <nav className="header__nav" id="primary-navigation" aria-label="Primary navigation">
      <button ref={menuButtonRef} className="header__nav-button" type="button" onClick={() => setIsMenuOpen(!isMenuOpen)}
              aria-expanded={isMenuOpen}
              aria-label={isMenuOpen ? "Close menu" : "Open menu"}
              aria-controls="primary-navigation">
        <img src={isMenuOpen ? iconMenuClose : iconMenu} alt=""/>
      </button>
      <ul className={`header__nav-list ${isMenuOpen ? 'is-open' : ''}`}>
        <li><a className="text-preset-5" href="#">Home</a></li>
        <li><a className="text-preset-5" href="#">New</a></li>
        <li><a className="text-preset-5" href="#">Popular</a></li>
        <li><a className="text-preset-5" href="#">Trending</a></li>
        <li><a className="text-preset-5" href="#">Categories</a></li>
      </ul>
    </nav>
    <div className={`header__overlay ${isMenuOpen ? 'is-visible' : ''}`}
         onClick={() => setIsMenuOpen(false)}></div>
  </header>)
}

export default Header