import React from 'react';
import { Link } from 'react-router-dom';
import Header from '../components/Header';
import './Home.css';
import Mixcomponents from '../components/Mixcomponents';

const Home: React.FC = () => {
  return (
    <div>
      <Header />
      <main>


        <section className="banner-new-bg banner-video banner-second dynamic-banner_spacing">
          <div className="banner-slider">
            <div className="swiper-wrapper">
              <div className="swiper-slide">
                <div className="banner-video-wrapp">
                  <picture>
                    <img src="/media/kvujlqod/banner2.jpg"
                         alt="Banner2"
                         width="1903"
                         height="536" />
                  </picture>
                </div>

                <div className="container">
                  <div className="banner-wrap">
                    <h1 style={{fontFamily:'roboto, sans-serif'}}>ELECTRIFYING GROWTH.<br />EMPOWERING SUSTAINABILITY.<br />CONNECTING GLOBALLY.</h1>
                    <div className="btn-wrap">
                      <div className="btn-theme-1">
                        <a href="/forms/book-your-stand" className="button__primary">Book your stand</a>
                      </div>
                      <div className="btn-theme-3">
                        <a href="/media/gsoozvy5/bharat-electricity-summit-2026-event-brochure.pdf" className="button__primary">Download Event Brochure</a>
                      </div>
                    </div>
                  </div>
                </div>


              </div>
              <div className="swiper-slide">
                <div className="banner-video-wrapp">
                  <picture>

                    <img src="banner2.jpg"
                         alt="Banner1"
                         width="1903"
                         height="536" />

                  </picture>
                </div>
                <div className="container">
                  <div className="banner-wrap">
                    <h1>POWERING PROGRESS THROUGH KNOWLEDGE AND COLLABORATION</h1>
                    <div className="btn-wrap">
                      <div className="btn-theme-1">
                        <a href="/forms/express-interest-in-speaking" className="button__primary">REGISTER YOUR INTEREST TO SPEAK</a>
                      </div>
                      <div className="btn-theme-3">
                        <a href="/forms/delegate-registration" className="button__primary">REGISTER YOUR DELEGATE INTEREST</a>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
              <div className="swiper-slide">
                <div className="banner-video-wrapp">
                  <picture>
                    <img src="/media/0lsh2zak/banner6.jpg"
                         alt="Banner6"
                         width="1903"
                         height="536" />
                  </picture>
                </div>
                <div className="container">
                  <div className="banner-wrap">
                    <h1>CONNECTING GLOBAL ELECTRICITY LEADERS.</h1>
                    <div className="btn-wrap">
                      <div className="btn-theme-1">
                        <a href="/forms/book-your-stand" className="button__primary">BOOK YOUR STAND</a>
                      </div>
                      <div className="btn-theme-3">
                        <a href="/media/gsoozvy5/bharat-electricity-summit-2026-event-brochure.pdf" className="button__primary">DOWNLOAD EVENT BROCHURE</a>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        <section className="statistics statistics-fullwidth without-icon color-51">
          <div className="container">
            <div className="stats-row">
              <div className="stats-col">
                <div className="stats-wrapp">
                  <h3 className="color-1-head">
                    <span className="counter percent" data-target="25000">0</span>
                    <span>+</span>
                  </h3>
                  <h4>Exhibition<br />Attendees</h4>
                </div>
              </div>
              <div className="stats-col">
                <div className="stats-wrapp">
                  <h3 className="color-1-head">
                    <span className="counter percent" data-target="500">0</span>
                    <span>+</span>
                  </h3>
                  <h4>Exhibiting<br />Companies</h4>
                </div>
              </div>
              <div className="stats-col">
                <div className="stats-wrapp">
                  <h3 className="color-1-head">
                    <span className="counter percent" data-target="1000">0</span>
                    <span>+</span>
                  </h3>
                  <h4>Conference<br />Delegates</h4>
                </div>
              </div>
              <div className="stats-col">
                <div className="stats-wrapp">
                  <h3 className="color-1-head">
                    <span className="counter percent" data-target="300">0</span>
                    <span>+</span>
                  </h3>
                  <h4>Conference<br />Speakers</h4>
                </div>
              </div>
              <div className="stats-col">
                <div className="stats-wrapp">
                  <h3 className="color-1-head">
                    <span className="counter percent" data-target="50">0</span>
                    <span>+</span>
                  </h3>
                  <h4>Conference<br />Sessions</h4>
                </div>
              </div>
            </div>
          </div>
        </section>



        <section className="two-col-block two-col-block-height">
            
            <div className="container">
            <div className="two-col-wrapper">
              <div className="two-col-content">
                <h2 className="theme-1-head">ABOUT BHARAT ELECTRICITY SUMMIT</h2>
                <p>Bharat Electricity Summit 2026 is India's premier platform for the power and electricity sector. Held under the patronage of the <strong>Ministry of Power, Government of India</strong>, the event is scheduled to take place from <strong>19-22 March 2026</strong> at Yashobhoomi, Dwarka, New Delhi.</p>
                <p>Convening global policymakers, CEOs, government leaders, electricity experts, investors, regulators, innovators, suppliers and solution providers — all committed to driving progress across the entire electricity value chain, from generation and transmission to distribution, storage and smart consumption.</p>
                <p>Showcasing India's leadership, scale and innovation in renewables, storage and power infrastructure, the event underscores the nation's growing role in delivering solutions with global impact.</p>
                <p>Bharat Electricity Summit 2026 is where local capabilities connect with global vision to shape a secure, sustainable and resilient electricity future.</p>
                <div className="btn-wrap">
                  <div className="btn-theme-4">
                    <a href="/forms/book-your-stand">BOOK YOUR STAND</a>
                  </div>
                  <div className="btn-theme-3">
                    <a href="/media/gsoozvy5/bharat-electricity-summit-2026-event-brochure.pdf" target="_blank">DOWNLOAD THE EVENT BROCHURE</a>
                  </div>
                </div>
              </div>


              <div className="two-col-media">
                <iframe
                  width="100%"
                  src="https://www.youtube.com/embed/vv6LlBrSRV8"
                  title="YouTube video player"
                  frameBorder="0"
                  allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                  allowFullScreen
                ></iframe>
              </div>

            </div>
          </div>
        </section>

        <section className="company-slider__wrapper">
          <div className="container">
            <div className="common-head theme-1-head">
              <h2 className="theme-1-head text-3xl">Collaborate with India's Strategic Power Companies</h2>
            </div>
          </div>
          <div className="company-img-slider--inner">
            <div className="container">
              <div className="company-swiper__wrapper">
                <div className="swiper-container">
                  <div className="swiper-wrapper">
                    <div className="swiper-slide">
                      <div className="img__wrapper">
                        <a href="https://www.powergrid.in/en/" target="_blank">
                          <img src="/media/2egnss4h/powergrid_sized.png" width="130" height="60" alt="Logo" />
                        </a>
                      </div>
                    </div>
                    <div className="swiper-slide">
                      <div className="img__wrapper">
                        <a href="https://ntpc.co.in/" target="_blank">
                          <img src="/media/ufjfo5rr/ntpc-logo.jpg" width="130" height="60" alt="Logo" />
                        </a>
                      </div>
                    </div>
                    <div className="swiper-slide">
                      <div className="img__wrapper">
                        <a href="https://www.pfcindia.co.in/" target="_blank">
                          <img src="/media/1dyjcj0i/pfc_logo_maharatna.jpg" width="130" height="60" alt="Logo" />
                        </a>
                      </div>
                    </div>
                    <div className="swiper-slide">
                      <div className="img__wrapper">
                        <a href="https://recindia.nic.in/" target="_blank">
                          <img src="/media/t3odv2ep/rec-maharatna-logo.jpg" width="130" height="60" alt="Logo" />
                        </a>
                      </div>
                    </div>
                    <div className="swiper-slide">
                      <div className="img__wrapper">
                        <a href="https://www.nhpcindia.com/" target="_blank">
                          <img src="/media/d5rdjuqh/nhpc-logo.jpg" width="130" height="60" alt="Logo" />
                        </a>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        <section>

          <Mixcomponents/>

        </section>

        <section className="block-module">
          <div className="container">
            <div className="events">
              <div className="common-head">
                <h2 className="theme-1-head text-3xl">JOIN US AT BHARAT ELECTRICITY SUMMIT</h2>
              </div>
              <div className="our-events--row">
                <div className="our-events--row-left">
                  <p>Bharat Electricity Summit 2026 serves as a premier platform for companies across the entire power and electricity sector to showcase their latest innovations, technologies and solutions directly to global energy leaders, policymakers and investors.</p>
                </div>
                <div className="our-events--row-right">
                  <div className="btn-theme-4">
                    <a href="/forms/book-your-stand">
                      BOOK YOUR STAND
                      <i className="icon">
                        <svg xmlns="http://www.w3.org/2000/svg" width="22" height="22" viewBox="0 0 22 22" fill="none">
                          <path d="M1.8335 1.83325H20.1668M20.1668 1.83325V20.1666M20.1668 1.83325L1.8335 20.1666" stroke="white" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" />
                        </svg>
                      </i>
                    </a>
                  </div>
                  <div className="btn-theme-3">
                    <a href="/forms/visitor-registration">
                      REGISTER AS A VISITOR
                      <i className="icon">
                        <svg xmlns="http://www.w3.org/2000/svg" width="22" height="22" viewBox="0 0 22 22" fill="none">
                          <path d="M1.8335 1.83325H20.1668M20.1668 1.83325V20.1666M20.1668 1.83325L1.8335 20.1666" stroke="white" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" />
                        </svg>
                      </i>
                    </a>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        <section className="image-text-card-block theme-3 three-col-image-card layout-2">
          <div className="container">
            <div className="image-text-card-wrapper">


              <Link to="/exhibition" className="image-text-card">
                {/* <img className="lazy" data-src="/media/zgfn00nu/_j070005.jpg?width=500&amp;height=500&amp;v=1dc5e93b0d08010" alt="J070005" width="500" height="500" /> */}
                  <img
    src="_j070005.jpg"
    alt="J070005"
    width="500"
    height="500"
  />
                <div className="overlay">
                  <h3>Exhibition</h3>
                  <p>Showcasing global innovations, technologies and solutions shaping the future of electricity across the entire power value chain.</p>
                </div>
              </Link>


              {/* <Link to="/conference" className="image-text-card">
                <img className="lazy" data-src="/media/dqfn4wmd/img_7816.jpg?width=500&amp;height=500&amp;v=1dc57a03bd6f7c0" alt="IMG 7816" width="500" height="500" />
                <div className="overlay">
                  <h3>Strategic Conference</h3>
                  <p>Uniting ministers, CEOs and policymakers to shape a secure, sustainable power agenda.</p>
                </div>
              </Link> */}

              <Link to="/conference" className="image-text-card">
  <img
    src="img_7816.jpg"
    alt="IMG 7816"
    width="500"
    height="500"
    loading="lazy"
  />
  <div className="overlay">
    <h3>Strategic Conference</h3>
    <p>
      Uniting ministers, CEOs and policymakers to shape a secure,
      sustainable power agenda.
    </p>
  </div>
</Link>



              <Link to="/conference" className="image-text-card">
                {/* <img className="lazy" data-src="/media/okbfhyik/img_5007.jpg?width=500&amp;height=500&amp;v=1dc57a04e426430" alt="IMG 5007" width="500" height="500" /> */}
                  <img
    src="img_5007.jpg"
    alt="IMG 5007"
    width="500"
    height="500"
    loading="lazy"
  />
                <div className="overlay">
                  <h3>Technical Conference</h3>
                  <p>Bringing together technical experts to share innovations across power infrastructure and operations.</p>
                </div>
              </Link>

              {/* <a href="javascript:void(0)" className="image-text-card">
                <img
    src="buyer-seller-meet.jpg"
    alt="Buyer Seller Meet"
    width="500"
    height="500"
    loading="lazy"
  />
                <div className="overlay">
                  <h3>Buyer-Seller Meet</h3>
                  <p>Pre-arranged meetings connect key buyers with solution providers to unlock business opportunities.</p>
                </div>
              </a> */}

                            <Link to="/conference" className="image-text-card">
  <img
    src="img_7816.jpg"
    alt="IMG 7816"
    width="500"
    height="500"
    loading="lazy"
  />
  <div className="overlay">
    <h3>Strategic Conference</h3>
    <p>
      Uniting ministers, CEOs and policymakers to shape a secure,
      sustainable power agenda.
    </p>
  </div>
</Link>
              {/* <a href="javascript:void(0)" className="image-text-card">
                <img className="lazy" data-src="/media/exwf1fow/dsc_5351-copy.jpg?width=500&amp;height=500&amp;v=1dc5e93e4bdf510" alt="DSC 5351 Copy" width="500" height="500" />
                <div className="overlay">
                  <h3>Leadership Roundtables</h3>
                  <p>Invite-only sessions convening leaders for high-impact, closed-door strategic dialogue.</p>
                </div>
              </a> */}

              <Link to="/conference" className="image-text-card">
  <img
    src="img_7816.jpg"
    alt="IMG 7816"
    width="500"
    height="500"
    loading="lazy"
  />
  <div className="overlay">
    <h3>Strategic Conference</h3>
    <p>
      Uniting ministers, CEOs and policymakers to shape a secure,
      sustainable power agenda.
    </p>
  </div>
</Link>
              {/* <a href="javascript:void(0)" className="image-text-card">
                <img className="lazy" data-src="/media/exna4ukl/vip.jpg?width=500&amp;height=500&amp;v=1dc4fa8f2f450b0" alt="VIP" width="500" height="500" />
                <div className="overlay">
                  <h3>Special Features</h3>
                  <p>Showcasing innovations from startups, next-gen technologies and women leaders shaping electricity's future.</p>
                </div>
              </a> */}

              <Link to="/exhibition" className="image-text-card">
                {/* <img className="lazy" data-src="/media/zgfn00nu/_j070005.jpg?width=500&amp;height=500&amp;v=1dc5e93b0d08010" alt="J070005" width="500" height="500" /> */}
                  <img
    src="_j070005.jpg"
    alt="J070005"
    width="500"
    height="500"
  />
                <div className="overlay">
                  <h3>Exhibition</h3>
                  <p>Showcasing global innovations, technologies and solutions shaping the future of electricity across the entire power value chain.</p>
                </div>
              </Link>
            </div>
          </div>
        </section>

        <section className="box__border-module theme-2">
          <div className="container">
            <div className="common-head">
              <h2 className="theme-1-head text-3xl">WHY BHARAT ELECTRICITY SUMMIT</h2>
              <p>Position your brand at the forefront of global electricity transformation. Here's why industry leaders from around the world choose to exhibit at Bharat Electricity Summit 2026.</p>
            </div>
            <div className="box__border-row box__border-five">
              <div className="box__border-col">
                <h4>Access Decision-Makers</h4>
                <p>Engage with global policymakers, procurement heads and public and private sector buyers driving electricity strategies across India and international markets.</p>
              </div>
              <div className="box__border-col">
                <h4>Showcase Innovation</h4>
                <p>Position your products and services as critical enablers of secure, sustainable and scalable electricity systems.</p>
              </div>
              <div className="box__border-col">
                <h4>Generate Business Leads</h4>
                <p>Connect with over 25,000 high-value attendees actively seeking partnerships, procurement and project solutions across the full electricity value chain.</p>
              </div>
              <div className="box__border-col">
                <h4>Unlock Investment</h4>
                <p>Tap into India's vast public and private sector investment pipeline to accelerate your business growth.</p>
              </div>
              <div className="box__border-col">
                <h4>Demonstrate Leadership</h4>
                <p>Strengthen your brand's global presence as a trusted provider of solutions spanning conventional power, renewables, storage, digital grids and next-generation electricity systems.</p>
              </div>
            </div>
          </div>
        </section>

        <section className="call-for-paper">
          <div className="container">
            <div className="common-head">
              <h2 className="theme-1-head text-3xl">WHO SHOULD EXHIBIT</h2>
              <p>Bharat Electricity Summit brings together global companies driving innovation, infrastructure and investment across generation, transmission, distribution, storage, smart technologies and other critical areas shaping tomorrow's electricity systems.</p>
            </div>
          </div>
          <div className="grid-item-section-fill">
            <div className="container">
              <div className="grid-col-wrapper">
                <div className="grid-col-block four-col-image-card">
                  <div className="grid-block-item">
                    <div className="content-box">
                      <div className="content-info">
                        {/* <img src="/media/t5lf2lwf/power-generation-366x243af35.jpg?width=487&amp;height=324&amp;v=1dc5dec3143e370" alt="Power Generation 366X243" width="487" height="324" /> */}
                       
                        <img
  src="/media/t5lf2lwf/power-generation-366x243af35.jpg"
  alt="Power Generation 366X243"
  width="487"
  height="324"
  loading="lazy"
/>
                        <h3>Power Generation Technology</h3>
                        <p>Manufacturers and solution providers of existing and emerging technologies across turbines, generators, boilers and balance of plant (BoP), solar panels, wind, hydro, nuclear, biomass, hydrogen and other low-carbon energy systems.</p>
                      </div>
                    </div>
                  </div>
                  <div className="grid-block-item">
                    <div className="content-box">
                      <div className="content-info">
                        <img src="/media/s4zhs5r3/power-transmission-systems4632.jpg?width=487&amp;height=324&amp;v=1dc578fd659ee30" alt="POWER TRANSMISSION SYSTEMS" width="487" height="324" />
                        <h3>Power Transmission Systems</h3>
                        <p>Suppliers of conductors, transmission towers, substation equipment, circuit breakers, insulators, transformers and panel boards essential to high-voltage transmission and grid reliability.</p>
                      </div>
                    </div>
                  </div>
                  <div className="grid-block-item">
                    <div className="content-box">
                      <div className="content-info">
                        {/* <img src="/media/p5lpowvv/power-distribution090a.jpg?width=487&amp;height=324&amp;v=1dc5dec31995670" alt="Power Distribution" width="487" height="324" /> */}
                        <img
  src="power-distribution.jpg"
  alt="Power Distribution"
  width="487"
  height="324"
  loading="lazy"
/>
                        <h3>Power Distribution &amp; Control</h3>
                        <p>Suppliers, EPC contractors and solution providers delivering overhead and underground distribution systems, switchgear, earthing, protection and control systems for efficient, reliable and safe power delivery — and more.</p>
                      </div>
                    </div>
                  </div>
                  <div className="grid-block-item">
                    <div className="content-box">
                      <div className="content-info">
                        <img src="/media/rrfo1xpl/energy-storagedd8a.jpg?width=487&amp;height=324&amp;v=1dc5dec31e8aef0" alt="Energy Storage" width="487" height="324" />
                        <h3>Energy Storage &amp; Battery Tech</h3>
                        <p>Companies offering battery modules, energy management systems (EMS), power conversion systems (PCS), charging infrastructure and emerging EV ecosystem solutions — supporting grid resilience, backup power and integrated storage applications.</p>
                      </div>
                    </div>
                  </div>
                </div>
                <div className="grid-col-block four-col-image-card">
                  <div className="grid-block-item">
                    <div className="content-box">
                      <div className="content-info">
                        <img src="/media/mdkj0px1/energy-effieciencyc90b.jpg?width=487&amp;height=324&amp;v=1dc5dec31b43170" alt="Energy Effieciency" width="487" height="324" />
                        <h3>Energy Efficiency Solutions</h3>
                        <p>Manufacturers and solution providers offering advanced technologies, AI-driven platforms, efficient smart home systems and interconnected appliances that optimise electricity use and enable a smarter, more connected power ecosystem.</p>
                      </div>
                    </div>
                  </div>
                  <div className="grid-block-item">
                    <div className="content-box">
                      <div className="content-info">
                        <img src="/media/xeolmvjp/smar-gridf166.jpg?width=487&amp;height=324&amp;v=1dc5dec32042630" alt="Smar Grid" width="487" height="324" />
                        <h3>Digital Solutions</h3>
                        <p>Innovators delivering smart meters, digital twins, IoT platforms, SCADA systems, AI and machine learning-based forecasting tools, data analytics, cybersecurity and other advanced digital solutions powering a smarter, connected and resilient electricity ecosystem.</p>
                      </div>
                    </div>
                  </div>
                  <div className="grid-block-item">
                    <div className="content-box">
                      <div className="content-info">
                        <img src="/media/czra4cam/renewable-clean73a7.jpg?width=487&amp;height=324&amp;v=1dc5dec31cb14d0" alt="Renewable Clean" width="487" height="324" />
                        <h3>Renewable &amp; Clean Energy</h3>
                        <p>Firms advancing the clean power transition through solar technologies including PV, thermal and CSP, wind components, bioenergy systems, green hydrogen, green chemicals, green mobility and other low-carbon solutions enabling scalable, resilient electricity generation.</p>
                      </div>
                    </div>
                  </div>
                  <div className="grid-block-item">
                    <div className="content-box">
                      <div className="content-info">
                        <img src="/media/fv2fov4k/power-startup718e.jpg?width=487&amp;height=324&amp;v=1dc5dec323a0340" alt="Power Startup" width="487" height="324" />
                        <h3>Power Startups &amp; Innovation</h3>
                        <p>Startups, R&amp;D centres, digital platforms and enablers introducing breakthrough technologies, bold ideas and next-generation electricity solutions shaping the future of power — and beyond.</p>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        <section className="two__col-bg-slider theme-1">
          <div className="container">
            <div className="two__col-slider">
              <div className="two__col-slider-left">
                <div className="common-head">
                  <h2 className="theme-3-head text-3xl mb-4">International Buyers Registration</h2>
                  <p>The International Buyer–Seller Meet at Bharat Electricity Summit 2026 is a curated B2B programme exclusively for international buyers, offering pre-scheduled one-to-one meetings with leading solution providers from across India's power and electricity sector. The programme is designed to support efficient sourcing, informed procurement decisions and strategic partnership development.</p>
                  <p>Apply to participate in curated Buyer–Seller meetings spanning the full electricity value chain.</p>
                  <div className="btn-wrap">
                    <div className="btn-theme-4">
                      <a href="/visit/international-buyers" aria-label="" className="button__primary">Apply now</a>
                    </div>
                  </div>
                </div>
              </div>
              <div className="two__col-slider-right">
                <div className="swiper single__swiper">
                  <div className="swiper-wrapper">
                    <div className="swiper-slide">
                      <picture>
                        <img src="/media/farg0uyf/buyer-seller-meet.jpg" alt="Buyer Seller Meet (1)" width="850" height="567" />
                      </picture>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        <section className="floor__plan">
          <div className="container">
            <div className="common-head">
              <p><img src="/media/punhhwdr/bes-website-sponsers_cf030226_page-00017aca.jpg?rmode=max&amp;width=3507&amp;height=1017" alt="" width="3507" height="1017" /></p>
            </div>
          </div>
        </section>
      </main>

      <footer className="footer">
        <div className="container">
          <div className="footer-logo">
            <div className="footer-partner">
              <h6>Coordinating Agency</h6>
              <div className="footer-partner-slider swiper">
                <div className="swiper-wrapper">
                  <div className="swiper-slide">
                    <a href="https://www.eepcindia.org/" className="no-link" target="_self" aria-label="iew">
                      <img src="/media/xivb2ejl/eepc.webp" alt="EEPC" />
                    </a>
                  </div>
                </div>
              </div>
            </div>
            <div className="footer-partner">
              <h6>Event Partner</h6>
              <div className="footer-partner-slider swiper">
                <div className="swiper-wrapper">
                  <div className="swiper-slide">
                    <a href="https://www.dmgevents.com/" className="no-link" target="_self" aria-label="iew">
                      <img src="/media/pyrfbyz2/dmgevents-1.png" alt="Dmgevents (1)" />
                    </a>
                  </div>
                </div>
              </div>
            </div>
          </div>
          <div className="footer-block">
            <div className="footer-block-1">
              <div className="footer-timings">
                <h5 className="footer-heading">
                  <svg version="1.1" x="0px" y="0px" viewBox="0 0 24 24" xmlSpace="preserve">
                    <path d="M19,4h-1V2h-2v2H8V2H6v2H5C3.89,4,3.01,4.9,3.01,6L3,20c0,1.1,0.89,2,2,2h14c1.1,0,2-0.9,2-2V6C21,4.9,20.1,4,19,4z M19,20H5V10h14V20z M19,8H5V6h14V8z M9,14H7v-2h2V14z M13,14h-2v-2h2V14z M17,14h-2v-2h2V14z M9,18H7v-2h2V18z M13,18h-2v-2h2V18z M17,18h-2v-2h2V18z" />
                  </svg>
                  OPENING TIMES
                </h5>
                <div className="footer-content">
                  <p>Thursday, 19 March 2026<span>&nbsp;| 10:00 - 18:00</span></p>
                  <p>Friday, 20 March 2026 | 10:00 - 18:00</p>
                  <p>Saturday, 21 March 2026 | 10:00 - 18:00</p>
                  <p>Sunday, 22 March 2026 | 10:00 - 17:00</p>
                </div>
              </div>
              <div className="footer-venue">
                <h5 className="footer-heading">
                  <svg version="1.1" x="0px" y="0px" viewBox="0 0 512 512"xmlSpace="preserve">
                    <path d="M256,0C161.896,0,85.333,76.563,85.333,170.667c0,28.25,7.063,56.26,20.49,81.104L246.667,506.5c1.875,3.396,5.448,5.5,9.333,5.5s7.458-2.104,9.333-5.5l140.896-254.813c13.375-24.76,20.438-52.771,20.438-81.021C426.667,76.563,350.104,0,256,0z M256,256c-47.052,0-85.333-38.281-85.333-85.333S208.948,85.333,256,85.333S341.333,123.615,341.333,170.667S303.052,256,256,256z" />
                  </svg>
                  LOCATION
                </h5>
                <div className="footer-content">
                  <p>Yashobhoomi, New Delhi, India</p>
                  <div className="btn-white">
                    <a href="https://www.google.com/maps?ll=28.553796,77.04614&amp;z=16&amp;t=m&amp;hl=en&amp;gl=IN&amp;mapclient=embed&amp;cid=14193576848581185892" target="_blank" className="">Google map directions</a>
                  </div>
                </div>
              </div>
            </div>
            <div className="footer-block-2">
              <h5 className="footer-heading">
                <svg version="1.1" x="0px" y="0px" viewBox="0 0 162.656 162.656"xmlSpace="preserve">
                  <g>
                    <path d="M151.764,10.894c-14.522-14.522-38.152-14.525-52.676-0.008l0.003,0.003L76.112,33.872l10.607,10.605l22.983-22.988 l-0.002-0.002c8.678-8.663,22.785-8.658,31.457,0.014c8.673,8.672,8.672,22.786,0,31.461l-34.486,34.484c-4.201,4.202-9.787,6.516-15.729,6.516c-5.942,0-11.529-2.314-15.73-6.516L64.605,98.052c7.035,7.035,16.389,10.91,26.338,10.91c9.949,0,19.303-3.875,26.335-10.91l34.487-34.484C166.284,49.043,166.284,25.413,151.764,10.894z" />
                    <path d="M52.96,141.162L52.96,141.162c-8.675,8.67-22.788,8.668-31.461-0.005c-8.673-8.675-8.673-22.791-0.001-31.465L55.98,75.21c8.675-8.674,22.789-8.674,31.462,0L98.05,64.604c-14.524-14.523-38.154-14.524-52.676,0L10.89,99.086c-14.519,14.523-14.519,38.154,0.001,52.678c7.263,7.262,16.801,10.893,26.341,10.892c9.536,0,19.074-3.629,26.333-10.887l0.002-0.001l22.984-22.99l-10.608-10.606L52.96,141.162z" />
                  </g>
                </svg>
                QUICK LINKS
              </h5>
              <div className="footer_list">
                <ul>
                  <li><Link to="/exhibition">Exhibition Overview</Link></li>
                  <li><Link to="/conference">Conferences</Link></li>
                  <li><Link to="/sponsorship">Sponsorship Opportunities</Link></li>
                  <li><a href="/forms/book-your-stand">Book Your Stand</a></li>
                  <li><a href="/forms/download-event-brochure">Download Event Brochure</a></li>
                </ul>
              </div>
              <div className="footer-socialmedia">
                <h5 className="footer-heading">
                  <svg className="fill-none feather feather-at-sign" viewBox="0 0 13.15 12.79" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                    <circle cx="12" cy="12" r="4"></circle>
                    <path d="M16 8v5a3 3 0 0 0 6 0v-1a10 10 0 1 0-3.92 7.94"></path>
                  </svg>
                  FOLLOW US
                </h5>
                <ul>
                  <li>
                    <a href="https://www.linkedin.com/company/bharatelectricitysummit" target="_blank" aria-label="Follow us on LinkedIn">
                      <svg version="1.1" x="0px" y="0px" viewBox="0 0 310 310"xmlSpace="preserve">
                        <g>
                          <path d="M72.16,99.73H9.927c-2.762,0-5,2.239-5,5v199.928c0,2.762,2.238,5,5,5H72.16c2.762,0,5-2.238,5-5V104.73 C77.16,101.969,74.922,99.73,72.16,99.73z" />
                          <path d="M41.066,0.341C18.422,0.341,0,18.743,0,41.362C0,63.991,18.422,82.4,41.066,82.4 c22.626,0,41.033-18.41,41.033-41.038C82.1,18.743,63.692,0.341,41.066,0.341z" />
                          <path d="M230.454,94.761c-24.995,0-43.472,10.745-54.679,22.954V104.73c0-2.761-2.238-5-5-5h-59.599 c-2.762,0-5,2.239-5,5v199.928c0,2.762,2.238,5,5,5H305c2.762,0,5-2.238,5-5V194.995C310,145.43,300.549,94.761,230.454,94.761z" />
                        </g>
                      </svg>
                    </a>
                  </li>
                  <li>
                    <a href="https://www.facebook.com/bharatelectricitysummit" target="_blank" aria-label="Follow us on Facebook">
                      <svg version="1.1" x="0px" y="0px" viewBox="0 0 310 310"xmlSpace="preserve">
                        <g>
                          <path d="M81.703,165.106h33.981V305c0,2.762,2.238,5,5,5h57.616c2.762,0,5-2.238,5-5V165.765h39.064 c2.54,0,4.677-1.906,4.967-4.429l5.933-51.502c0.163-1.417-0.286-2.836-1.234-3.899c-0.949-1.064-2.307-1.673-3.732-1.673h-44.996 V71.978c0-9.732,5.24-14.667,15.576-14.667c1.473,0,29.42,0,29.42,0c2.762,0,5-2.239,5-5V5.037c0-2.762-2.238-5-5-5h-40.545 C187.467,0.023,186.832,0,185.896,0c-7.035,0-31.488,1.381-50.804,19.151c-21.402,19.692-18.427,43.27-17.716,47.358v37.752H81.703 c-2.762,0-5,2.238-5,5v50.844C76.703,162.867,78.941,165.106,81.703,165.106z" />
                        </g>
                      </svg>
                    </a>
                  </li>
                  <li>
                    <a href="https://x.com/BharatESummit" target="_blank" aria-label="Follow us on Twitter">
                      <svg xmlns="http://www.w3.org/2000/svg" xmlnsXlink="http://www.w3.org/1999/xlink" version="1.1" id="Layer_1" width="24px" height="24px" viewBox="0 0 24 24"xmlSpace="preserve">
                        <path d="M14.095479,10.316482L22.286354,1h-1.940718l-7.115352,8.087682L7.551414,1H1l8.589488,12.231093L1,23h1.940717  l7.509372-8.542861L16.448587,23H23L14.095479,10.316482z M11.436522,13.338465l-0.871624-1.218704l-6.924311-9.68815h2.981339  l5.58978,7.82155l0.867949,1.218704l7.26506,10.166271h-2.981339L11.436522,13.338465z"></path>
                      </svg>
                    </a>
                  </li>
                  <li>
                    <a href="https://www.instagram.com/bharat_electricity_summit/" target="_blank" aria-label="Follow us on Instagram">
                      <svg version="1.1" x="0px" y="0px" viewBox="0 0 300 300"xmlSpace="preserve">
                        <g>
                          <path d="M38.52,0.012h222.978C282.682,0.012,300,17.336,300,38.52v222.978c0,21.178-17.318,38.49-38.502,38.49 H38.52c-21.184,0-38.52-17.313-38.52-38.49V38.52C0,17.336,17.336,0.012,38.52,0.012z M218.546,33.329 c-7.438,0-13.505,6.091-13.505,13.525v32.314c0,7.437,6.067,13.514,13.505,13.514h33.903c7.426,0,13.506-6.077,13.506-13.514 V46.854c0-7.434-6.08-13.525-13.506-13.525H218.546z M266.084,126.868h-26.396c2.503,8.175,3.86,16.796,3.86,25.759 c0,49.882-41.766,90.34-93.266,90.34c-51.487,0-93.254-40.458-93.254-90.34c0-8.963,1.37-17.584,3.861-25.759H33.35v126.732 c0,6.563,5.359,11.902,11.916,11.902h208.907c6.563,0,11.911-5.339,11.911-11.902V126.868z M150.283,90.978 c-33.26,0-60.24,26.128-60.24,58.388c0,32.227,26.98,58.375,60.24,58.375c33.278,0,60.259-26.148,60.259-58.375 C210.542,117.105,183.561,90.978,150.283,90.978z" />
                        </g>
                      </svg>
                    </a>
                  </li>
                  <li>
                    <a href="https://www.youtube.com/@BharatElectricitySummit" target="_blank" aria-label="Follow us on YouTube">
                      <svg viewBox="0 0 17 17" version="1.1">
                        <g></g>
                        <path d="M8.301 6.422c0.437 0 0.769-0.161 1.006-0.484 0.181-0.237 0.265-0.617 0.265-1.12v-1.66c0-0.503-0.084-0.873-0.265-1.11-0.238-0.321-0.57-0.483-1.006-0.483-0.428 0-0.76 0.161-0.995 0.483-0.181 0.238-0.266 0.608-0.266 1.111v1.66c0 0.503 0.085 0.873 0.266 1.12 0.235 0.322 0.567 0.483 0.995 0.483zM7.893 2.988c0-0.436 0.133-0.654 0.408-0.654 0.285 0 0.408 0.218 0.408 0.654v1.992c0 0.437-0.123 0.664-0.408 0.664-0.275 0-0.408-0.228-0.408-0.664v-1.992zM10.35 6.071c-0.048-0.143-0.075-0.37-0.075-0.711v-3.738h0.863v3.481c0 0.2 0 0.313 0.010 0.333 0.019 0.133 0.085 0.208 0.199 0.208 0.17 0 0.35-0.133 0.54-0.408v-3.614h0.863v4.734h-0.863v-0.522c-0.341 0.398-0.663 0.588-0.978 0.588-0.275 0-0.474-0.113-0.559-0.351zM13.633 11.811v0.436h-0.854v-0.436c0-0.427 0.143-0.646 0.427-0.646 0.284 0.001 0.427 0.219 0.427 0.646zM4.354 1.774c-0.208-0.588-0.416-1.186-0.617-1.774h1.007l0.673 2.495 0.645-2.495h0.968l-1.148 3.785v2.571h-0.948v-2.571c-0.086-0.465-0.276-1.129-0.58-2.011zM15.283 8.785c-0.171-0.75-0.788-1.3-1.518-1.385-1.746-0.19-3.511-0.19-5.266-0.19s-3.52 0-5.256 0.19c-0.738 0.085-1.346 0.635-1.526 1.385-0.237 1.062-0.247 2.22-0.247 3.32 0 1.091 0 2.257 0.247 3.32 0.171 0.75 0.788 1.3 1.518 1.376 1.745 0.199 3.51 0.199 5.265 0.199s3.52 0 5.266-0.199c0.729-0.076 1.337-0.626 1.518-1.376 0.237-1.062 0.247-2.229 0.247-3.32-0.001-1.1-0.001-2.258-0.248-3.32zM5.483 9.743h-1.014v5.398h-0.949v-5.398h-0.997v-0.892h2.96v0.892zM8.045 15.141h-0.845v-0.512c-0.342 0.389-0.664 0.579-0.968 0.579-0.274 0-0.474-0.114-0.55-0.351-0.048-0.142-0.076-0.361-0.076-0.692v-3.709h0.845v3.453c0 0.2 0 0.304 0.009 0.333 0.020 0.132 0.086 0.199 0.199 0.199 0.172 0 0.352-0.132 0.541-0.398v-3.586h0.845v4.684zM11.271 13.737c0 0.437-0.020 0.749-0.086 0.948-0.104 0.342-0.342 0.522-0.674 0.522-0.303 0-0.598-0.171-0.883-0.522v0.456h-0.843v-6.29h0.843v2.059c0.275-0.342 0.57-0.512 0.883-0.512 0.332 0 0.57 0.18 0.674 0.531 0.066 0.19 0.086 0.502 0.086 0.939v1.869zM14.477 12.959h-1.698v0.825c0 0.437 0.143 0.654 0.437 0.654 0.209 0 0.332-0.113 0.38-0.341 0.009-0.047 0.019-0.237 0.019-0.579h0.863v0.124c0 0.275 0 0.465-0.019 0.55-0.020 0.189-0.096 0.36-0.199 0.512-0.229 0.332-0.579 0.503-1.024 0.503-0.446 0-0.779-0.161-1.025-0.484-0.18-0.228-0.275-0.598-0.275-1.101v-1.641c0-0.503 0.086-0.863 0.266-1.101 0.247-0.323 0.579-0.484 1.016-0.484 0.428 0 0.759 0.161 1.005 0.484 0.172 0.237 0.257 0.597 0.257 1.101v0.978zM10.426 11.801v2.002c0 0.427-0.124 0.635-0.37 0.635-0.143 0-0.285-0.066-0.428-0.208v-2.855c0.143-0.143 0.285-0.209 0.428-0.209 0.246 0 0.37 0.218 0.37 0.635z" />
                      </svg>
                    </a>
                  </li>
                </ul>
              </div>
            </div>
            <div className="footer-block-3">
              <h5 className="footer-heading">
                <svg className="fill-none feather feather-at-sign" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <circle cx="12" cy="12" r="4"></circle>
                  <path d="M16 8v5a3 3 0 0 0 6 0v-1a10 10 0 1 0-3.92 7.94"></path>
                </svg>
                CONTACT US
              </h5>
              <div className="footer-content-row">
                <div className="footer-content-text">
                  <p>Exhibition Enquiries</p>
                  <a href="mailto:sales@bharatelectricitysummit.com">sales@bharatelectricitysummit.com</a>
                </div>
                <div className="footer-content-text">
                  <p>Conference Enquiries</p>
                  <a href="mailto:conference@bharatelectricitysummit.com">conference@bharatelectricitysummit.com</a>
                </div>
                <div className="footer-content-text">
                  <p>Sponsorship enquiries</p>
                  <a href="mailto:sponsorship@bharatelectricitysummit.com">sponsorship@bharatelectricitysummit.com</a>
                </div>
                <div className="footer-content-text">
                  <p>Marketing and PR</p>
                  <a href="mailto:marketing@bharatelectricitysummit.com">marketing@bharatelectricitysummit.com</a>
                </div>
                <div className="footer-content-text">
                  <p>Delegates enquiries</p>
                  <a href="mailto:delegates@bharatelectricitysummit.com">delegates@bharatelectricitysummit.com</a>
                </div>
                <div className="footer-content-text">
                  <p>Operations and logistics</p>
                  <a href="mailto:operations@bharatelectricitysummit.com">operations@bharatelectricitysummit.com</a>
                </div>
              </div>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
};

export default Home;