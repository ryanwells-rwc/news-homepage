import './Trending.scss'
import imgRetroPCs from '../../assets/img/image-retro-pcs.jpg'
import imgTopLaptops from '../../assets/img/image-top-laptops.jpg'
import imgGamingGrowth from '../../assets/img/image-gaming-growth.jpg'

const Trending = () => {
  return (
    <section aria-label="Trending articles" className="trending">
      <article className="trending__article">
        <img className="trending__img" src={imgRetroPCs} alt=""/>
        <div className="trending__text-container">
          <span className="trending__rank text-preset-3">01</span>
          <h3 className="trending__title text-preset-5">Reviving Retro PCs</h3>
          <p className="trending__text text-preset-6">
            What happens when old PCs are given modern upgrades?
          </p>
        </div>
      </article>
      <article className="trending__article">
        <img className="trending__img" src={imgTopLaptops} alt=""/>
        <div className="trending__text-container">
          <span className="trending__rank text-preset-3">02</span>
          <h3 className="trending__title text-preset-5">Top 10 Laptops of 2022</h3>
          <p className="trending__text text-preset-6">
            Our best picks for various needs and budgets.
          </p>
        </div>
      </article>
      <article className="trending__article">
        <img className="trending__img" src={imgGamingGrowth} alt=""/>
        <div className="trending__text-container">
          <span className="trending__rank text-preset-3">03</span>
          <h3 className="trending__title text-preset-5">The Growth of Gaming</h3>
          <p className="trending__text text-preset-6">
            How the pandemic has sparked fresh opportunities.
          </p>
        </div>
      </article>
    </section>
  )
}

export default Trending