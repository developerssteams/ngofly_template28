import { Link } from 'react-router-dom';

export default function Hero() {
  return (
    <section className="hero">
      <div className="hero__card">
        <div className="hero__in">
          <div className="hero__copy">
            <span className="eyebrow">Verified causes · Transparent impact</span>
            <h1>Every person deserves food, shelter and <em>dignity.</em></h1>
            <p className="hero__lead">We reach people in need with food, education and a way back to a stable life. Your donation goes straight to the cause you choose.</p>
            <div className="row"><Link to="/campaigns" className="btn btn--accent">Donate now</Link><a href="#how" className="btn btn--line-light">How it works</a></div>
          </div>
          <div className="hero__art">
            <div className="hero__photo" data-slider="" data-interval="4800">
              <div data-slider-track="">
                <img src="/assets/images/schoolgirls.jpg" alt="Smiling schoolgirls holding their textbooks" className="is-active" style={{ objectPosition: '30% center' }} />
                <img src="/assets/images/outdoor-class.jpg" alt="Teacher with children sitting at an outdoor class" style={{ objectPosition: '30% center' }} />
                <img src="/assets/images/women-group.jpg" alt="Women of a community group sitting together in a circle" style={{ objectPosition: '70% center' }} />
                <img src="/assets/images/tree-plantation.jpg" alt="Children and volunteers planting a tree" style={{ objectPosition: 'center' }} />
              </div>
              <div className="slider__dots" aria-hidden="true"><i className="is-active" /><i /><i /><i /></div>
            </div>
            <img className="hero__mini" src="/assets/images/girls-reading.jpg" alt="Three girls reading a book together" />
            <a href="#monthly" className="hero__chip"><span className="label">Give monthly</span><b>₹500</b><span>a month to start</span></a>
            <Link to="/documents" className="hero__badge"><b>80G</b>tax benefit</Link>
          </div>
        </div>
        <ul className="hero__points">
          <li>80G tax receipt</li>
          <li>Secure payments</li>
          <li>Verified causes</li>
          <li>Regular updates</li>
        </ul>
      </div>
    </section>
  );
}
