import './Trending.scss'
import imgRetroPCs from '../../assets/img/image-retro-pcs.jpg'

const Trending = () => {
  return (
    <aside className="trending">
      <article className="trending__article">
        <img src={imgRetroPCs} alt=""/>
        <div className="trending__text-container">
          <h3 className="trending__rank">01</h3>
          <h4 className="trending__title">Reviving Retro PCs</h4>
          <p className="trending__text">
            What happens when old PCs are given modern upgrades?
          </p>
        </div>
      </article>
    </aside>
  )
}

export default Trending