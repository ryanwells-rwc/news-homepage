import './NewArticles.scss'

const NewArticles = () => {
  return (
    <aside className="new-articles" aria-labelledby="new-articles-title">
      <h2 className="new-articles__title text-preset-3" id="new-articles-title">New</h2>
      <article className="new-articles__article">
        <h3 className="new-articles__subtitle text-preset-4">Hydrogen VS Electric Cars</h3>
        <p className="new-articles__text text-preset-6">Will hydrogen-fueled cars ever catch up to EVs?</p>
      </article>
      <article className="new-articles__article">
        <h3 className="new-articles__subtitle text-preset-4">The Downsides of AI Artistry</h3>
        <p className="new-articles__text text-preset-6">What are the possible adverse effects of on-demand AI image
          generation?</p>
      </article>
      <article className="new-articles__article">
        <h3 className="new-articles__subtitle text-preset-4">Is VC Funding Drying Up?</h3>
        <p className="new-articles__text text-preset-6">Private funding by VC firms is down 50% YOY. We take a look at
          what that means.</p>
      </article>
    </aside>
  )
}

export default NewArticles