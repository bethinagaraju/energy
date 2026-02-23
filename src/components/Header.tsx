import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';

const Header: React.FC = () => {
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    if (menuOpen) {
      document.body.classList.add('menu_active');
    } else {
      document.body.classList.remove('menu_active');
    }
    return () => {
      document.body.classList.remove('menu_active');
    };
  }, [menuOpen]);

  return (
    <header className={`header main_header ${menuOpen ? 'menu_active' : ''}`}>
      <div className="header__container">
        <div className="header__top-logo">
          <Link to="/" aria-label="Home">
            <img src="/media/znyauinz/bes-show-logo.webp" alt="BES Show Logo" />
          </Link>
        </div>
        <div className="support__logos-block">
          <div className="support__logos">
            <div className="support__logos--head">
              <h6>Principal Partners</h6>
            </div>
            <div className="support__logos--row slider">
              <div className="swiper co-host-slider" data-slider-id="co-host-slider">
                <div className="swiper-wrapper">
                  <div className="swiper-slide">
                    <div className="support__logos--img">
                      <a href="https://www.powergrid.in/en/" target="_blank" aria-label="iew">
                        <img src="/media/enzd3jjl/powergrid.jpg" alt="Powergrid" />
                      </a>
                    </div>
                  </div>
                  <div className="swiper-slide">
                    <div className="support__logos--img">
                      <a href="https://ntpc.co.in/" target="_blank" aria-label="iew">
                        <img src="/media/ufjfo5rr/ntpc-logo.jpg" alt="NTPC Logo" />
                      </a>
                    </div>
                  </div>
                  <div className="swiper-slide">
                    <div className="support__logos--img">
                      <a href="https://www.pfcindia.co.in/" target="_blank" aria-label="iew">
                        <img src="/media/1dyjcj0i/pfc_logo_maharatna.jpg" alt="PFC Logo Maharatna" />
                      </a>
                    </div>
                  </div>
                  <div className="swiper-slide">
                    <div className="support__logos--img">
                      <a href="https://recindia.nic.in/" target="_blank" aria-label="iew">
                        <img src="/media/t3odv2ep/rec-maharatna-logo.jpg" alt="REC MAHARATNA LOGO" />
                      </a>
                    </div>
                  </div>
                  <div className="swiper-slide">
                    <div className="support__logos--img">
                      <a href="https://www.nhpcindia.com/" target="_blank" aria-label="iew">
                        <img src="/media/d5rdjuqh/nhpc-logo.jpg" alt="NHPC Logo" />
                      </a>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
        <div className="header__top-date">
          <h6>19-22 March 2026<br />Yashobhoomi, New Delhi, India</h6>
        </div>
        <div className={`header__menu ${menuOpen ? 'menu_active is-open' : ''}`}>
          <ul className="header__menu-list" role="menu">
            <li className="first-level">
              <span className="bg__after"></span>
              <Link to="/exhibition" aria-label="Exhibition"><span>CALLS</span></Link>
              <div className="megamenu-wrapper">
                <div className="megamenu">
                  <div className="megamenu__header">
                    <div className="megamenu__header-title">
                      <h4>CALLS</h4>
                      <p>Showcasing global innovations, technologies and solutions shaping the future of power and electricity.</p>
                      <div className="nav-head-btn-wrap">
                        <div className="btn-wrap">

                          <div className="btn-theme-4">
                            <Link to="/call-for-abstract">Call for Abstracts</Link>
                          </div>

                          <div className="btn-theme-3">
                            {/* <a href="/media/gsoozvy5/bharat-electricity-summit-2026-event-brochure.pdf" target="_blank">Call for Papers</a> */}
                            <Link to="/call-for-papers">Call for Papers</Link>
                          </div>

                           <div className="btn-theme-2">
                            <Link to="/call-for-posters">Call for Posters</Link>
                          </div>
                          
                          <div className="btn-theme-1">
                            <Link to="/call-for-speakers">Call for Speakers</Link>
                          </div>

                          <div className="btn-theme-3">
                            <Link to="/call-for-reviewers">Call for Reviewers</Link>
                          </div>

                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
              <span className="arrow">
                <img src="/images/icons/down-arrow.svg" alt="" />
              </span>
            </li>



            <li className="first-level">
              <span className="bg__after"></span>
              <Link to="/conference" aria-label="Conference"><span>Conference</span></Link>
              <div className="megamenu-wrapper">
                <div className="megamenu">
                  <div className="megamenu__header">
                    <div className="megamenu__header-title">
                      <h4>Conference</h4>
                      <p>Bharat Electricity Summit will drive multilateral collaborations to accelerate the scaling of resilient, inclusive and sustainable power supply chains and smart grid infrastructures and showcase India's growing leadership in shaping the global electricity transformation.</p>
                      <div className="nav-head-btn-wrap">
                        <div className="btn-wrap">
                          <div className="btn-theme-4">
                            <Link to="/forms/express-interest-in-speaking">About Conference</Link>
                          </div>
                          <div className="btn-theme-3">
                            <Link to="/committee">Committe</Link>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                  <div className="megamenu__menu-list">
                    <div className="col-wrap">
                      <div className="col">
                        <div className="main__menu">
                          <div className="main__menu-list">
                            <ul>
                              <li>
                                <Link className="thirdlevel" to="/conference/strategic-advisory-committee">Strategic Advisory Committee</Link>
                              </li>
                              <li>
                                <Link className="thirdlevel" to="/conference/strategic-conference">Strategic Conference</Link>
                              </li>
                              <li>
                                <Link className="thirdlevel" to="/conference/strategic-conference-agenda">Strategic Conference Agenda</Link>
                              </li>
                            </ul>
                          </div>
                        </div>
                      </div>
                      <div className="col">
                        <div className="main__menu">
                          <div className="main__menu-list">
                            <ul>
                              <li>
                                <Link className="thirdlevel" to="/conference/technical-committee">Technical Committee Members</Link>
                              </li>
                              <li>
                                <Link className="thirdlevel" to="/conference/technical-conference">Technical Conference</Link>
                              </li>
                            </ul>
                          </div>
                        </div>

                        
                      </div>
                      <div className="col">
                        <div className="main__menu">
                          <div className="main__menu-list">
                            <ul>
                              <li>
                                <Link className="thirdlevel" to="/conference/women-in-electricity">Women in Electricity</Link>
                              </li>
                              <li>
                                <Link className="thirdlevel" to="/conference/ceo-roundtables">CEO Roundtables</Link>
                              </li>
                            </ul>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
              <span className="arrow">
                <img src="/images/icons/down-arrow.svg" alt="" />
              </span>
            </li>

<li className="first-level">
          <Link className="thirdlevel" to="/sessions">Sessions</Link>

</li>


<li className="first-level">
          <Link className="thirdlevel" to="/conference/women-in-electricity">Speakers</Link>
</li>

            <li className="first-level">
              <span className="bg__after"></span>
              <Link to="/sponsorship" aria-label="Sponsorship"><span>Sponsorship</span></Link>
              <div className="megamenu-wrapper">
                <div className="megamenu">
                  <div className="megamenu__header">
                    <div className="megamenu__header-title">
                      <h4>Sponsorship</h4>
                      <p>Bharat Electricity Summit 2026 offers sponsors an unparalleled platform to build global market influence, engage senior decision-makers and unlock commercial opportunity across the rapidly evolving power and electricity sector.</p>
                      <div className="nav-head-btn-wrap">
                        <div className="btn-wrap">
                          <div className="btn-theme-4">
                            <Link to="/sponsorship/sponsorship-opportunities">Sponsorship Opportunities</Link>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                  <div className="megamenu__menu-list">
                    <div className="col-wrap">
                      <div className="col">
                        <div className="main__menu">
                          <div className="main__menu-list">
                            <ul>
                              <li>
                                <Link className="thirdlevel" to="/sponsorship/2026-sponsors-and-partners">2026 Sponsors and Partners</Link>
                              </li>
                            </ul>
                          </div>
                        </div>
                      </div>
                      <div className="col">
                        <div className="main__menu">
                          <div className="main__menu-list">
                            <ul>
                              <li>
                                <Link className="thirdlevel" to="/sponsorship/sponsorship-opportunities">Sponsorship Opportunities</Link>
                              </li>
                            </ul>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
              <span className="arrow">
                <img src="/images/icons/down-arrow.svg" alt="" />
              </span>
            </li>



            <li className="first-level">
              <span className="bg__after"></span>
              <Link to="/visit" aria-label="Visit"><span>Program</span></Link>
              <div className="megamenu-wrapper">
                <div className="megamenu">
                  <div className="megamenu__header">
                    <div className="megamenu__header-title">
                      <h4>Program</h4>
                      <p>Explore the latest technologies, products and services from 500+ global exhibitors — companies driving innovation, infrastructure and investment across generation, transmission, distribution, storage, smart technologies and other critical areas shaping tomorrow's electricity systems.</p>
                      <div className="nav-head-btn-wrap">


                        <div className="btn-wrap">
                          <div className="btn-theme-4">
                            <Link to="/schedule">Programe Schedule</Link>
                          </div>

                          <div className="btn-theme-3">
                            <Link to="/venue">Venue</Link>
                          </div>

                          <div className="btn-theme-1">
                            <Link to="/important-dates">Important Dates</Link>
                          </div>

                          <div className="btn-theme-2">
                            <Link to="/guidelines">Guidelines</Link>
                          </div>

                          <div className="btn-theme-3">
                            <Link to="/faq">FAQ</Link>
                          </div>

                        </div>


                      </div>
                    </div>
                  </div>
                  <div className="megamenu__menu-list">
                    <div className="col-wrap">
                      <div className="col">
                        <div className="main__menu">
                          <div className="main__menu-list">
                            <ul>
                              <li>
                                <Link className="thirdlevel" to="/exhibition/exhibitor-list">Exhibitor List</Link>
                              </li>
                              <li>
                                <Link className="thirdlevel" to="/visit/why-visit">Why Visit</Link>
                              </li>
                              <li>
                                <Link className="thirdlevel" to="/exhibition/venue-map">Venue Map</Link>
                              </li>
                            </ul>
                          </div>
                        </div>
                      </div>
                      <div className="col">
                        <div className="main__menu">
                          <div className="main__menu-list">
                            <ul>
                              <li>
                                <Link className="thirdlevel" to="/buyer-seller-meet">Buyer-Seller Meet</Link>
                              </li>
                              <li>
                                <a className="thirdlevel" href="https://www.bharatelectricitysummit.net/" target="_blank">Overseas Buyers Registration</a>
                              </li>
                            </ul>
                          </div>
                        </div>
                      </div>
                      <div className="col">
                        <div className="main__menu">
                          <div className="main__menu-list">
                            <ul>
                              <li>
                                <Link className="thirdlevel" to="/visit/vendor-development-programme">Vendor Development Programme</Link>
                              </li>
                            </ul>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
              <span className="arrow">
                <img src="/images/icons/down-arrow.svg" alt="" />
              </span>
            </li>



            <li className="first-level">
              <span className="bg__after"></span>
              <Link to="/travel" aria-label="Travel"><span>Register</span></Link>
            </li>


                        <li className="first-level">
              <span className="bg__after"></span>
              <Link to="/travel" aria-label="Travel"><span>Contact</span></Link>
            </li>



          </ul>
        </div>
        <button
          className={`hamburger-icon ${menuOpen ? 'menu_active is-active' : ''}`}
          aria-label={menuOpen ? 'Close menu' : 'Open menu'}
          aria-expanded={menuOpen}
          onClick={() => setMenuOpen(prev => !prev)}
        >
          <span aria-hidden="true"></span>
          <span aria-hidden="true"></span>
          <span aria-hidden="true"></span>
        </button>
      </div>
    </header>
  );
};

export default Header;
