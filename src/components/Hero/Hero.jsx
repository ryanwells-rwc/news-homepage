import './Hero.scss'
import imgWebMobile from '../../assets/img/image-web-3-mobile.jpg'
import imgWebDesktop from '../../assets/img/image-web-3-desktop.jpg'

const Hero = () => {
  return (
    <section className="hero">
      <picture className="hero__picture">
        <source media="(min-width: 768px)" srcSet={imgWebDesktop}/>
        <img className="hero__image" src={imgWebMobile} alt="Hero image"/>
      </picture>
      <div className="hero__article-container">
        <h1 className="hero__title text-preset-2">The Bright Future of Web 3.0?</h1>
        <div className="hero__teaser">
          <p className="hero__teaser-text text-preset-6">
            We dive into the next evolution of the web that claims to put the power of the platforms back into the hands
            of the people. But is it really fulfilling its promise?
          </p>
          <button className="hero__button text-preset-7"
                  aria-label="Read more about the bright future of Web 3.0">
            READ MORE
          </button>
        </div>
      </div>
    </section>
  )
    ;
};

export default Hero;