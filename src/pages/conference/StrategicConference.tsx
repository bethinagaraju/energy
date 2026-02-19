import React, { useEffect } from 'react';
import Header from '../../components/Header';
import { Swiper, SwiperSlide } from 'swiper/react';
import { Autoplay, Navigation } from 'swiper/modules';

const StrategicConference: React.FC = () => {
  useEffect(() => {
    // Load Google Maps API
    const loadGoogleMapsAPI = () => {
      return new Promise<void>((resolve, reject) => {
        const script = document.createElement('script');
        script.src = 'https://maps.googleapis.com/maps/api/js?key=AIzaSyBd8DJQdb77Nn63sqpAM0Orj3aIJCUTkQE&callback=initMap';
        script.async = true;
        script.defer = true;
        (window as any).initMap = () => {
          resolve();
        };
        script.onerror = (error) => {
          reject(error);
        };
        document.head.appendChild(script);
      });
    };

    loadGoogleMapsAPI().then(() => {
      // Code that depends on Google Maps API goes here
    }).catch(error => {
      console.error('Failed to load Google Maps API', error);
    });
  }, []);

  return (
    <div className="inner-page">
      <Header />
      <main>
        <div className="umb-block-grid" data-grid-columns="12;" style={{'--umb-block-grid--grid-columns': '12'} as React.CSSProperties}>
          <div className="umb-block-grid__layout-container">
            <div className="umb-block-grid__layout-item" data-content-element-type-alias="umbBlockGridDOneColumnLayoutBlock" data-content-element-type-key="011b20fe-7cc0-4412-b6a4-ce5da887fc98" data-element-udi="umb://element/df344550a7bd48dfbfcab970cd596715" data-col-span="12" data-row-span="1" style={{'--umb-block-grid--item-column-span': '12', '--umb-block-grid--item-row-span': '1'} as React.CSSProperties}>
              <div>
                <div className="umb-block-grid__area-container" style={{'--umb-block-grid--area-grid-columns': '12'} as React.CSSProperties}>
                  <div className="umb-block-grid__area" data-area-col-span="12" data-area-row-span="1" data-area-alias="fullwidth" style={{'--umb-block-grid--grid-columns': '12', '--umb-block-grid--area-column-span': '12', '--umb-block-grid--area-row-span': '1'} as React.CSSProperties}>
                    <div className="umb-block-grid__layout-container">
                      <div className="umb-block-grid__layout-item" data-content-element-type-alias="twoColumnWithContentAndMedia" data-content-element-type-key="0be8d443-36bc-41bf-953c-ff7141506ff3" data-element-udi="umb://element/803c47c9de7046809e7efa066e1d562c" data-col-span="12" data-row-span="1" style={{'--umb-block-grid--item-column-span': '12', '--umb-block-grid--item-row-span': '1'} as React.CSSProperties}>
                        <section className="two-col-block theme-1 blend-with-header">
                          <div className="container">
                            <div className="two-col-wrapper">
                              <div className="two-col-content">
                                <h2 className="theme-3-head">Strategic Conference</h2>
                                <p>As part of India's ambitious journey toward becoming a US$30 trillion economy by 2047, the Bharat Electricity Summit Strategic Conference emerges as an essential catalyst for advancing the energy systems and strategic frameworks that will power the nation's long-term growth and enable a clean future. &nbsp;<br />&nbsp;<br />The Strategic Conference will bring together policymakers, senior executives, global investors and technology innovators for critical dialogue, high-level knowledge exchange and the formation of impactful new cross-sector partnerships. &nbsp;The agenda will align with India's long-term economic and social goals under Vision 2047, with a focus on the delivery of secure, sustainable and digitally enhanced electrification for India. Discussions will explore integrated planning across clean power generation, smart grid expansion, energy storage and regulatory innovation - driving progress toward a future-ready and inclusive energy economy.&nbsp;</p>
                                <div className="btn-wrap">
                                  <div className="btn-theme-4">
                                    <a href="/forms/express-interest-in-speaking">Register your interest to speak</a>
                                  </div>
                                  <div className="btn-theme-3">
                                    <a href="/forms/delegate-registration">Register your delegate interest</a>
                                  </div>
                                </div>
                                <div className="statistics theme-2">
                                  <div className="statistics__col-wrap">
                                    <Swiper
                                      modules={[Autoplay]}
                                      autoplay={{ delay: 3000 }}
                                      spaceBetween={0}
                                      slidesPerView={1}
                                      className="statistics-slider__swiper1"
                                    >
                                      <SwiperSlide>
                                        <div className="statistics__col">
                                          <h4>
                                            <span className="counter" data-target="1000">0</span>
                                            <span>+</span>
                                          </h4>
                                          <p>Conference Delegates</p>
                                        </div>
                                      </SwiperSlide>
                                      <SwiperSlide>
                                        <div className="statistics__col">
                                          <h4>
                                            <span className="counter" data-target="300">0</span>
                                            <span>+</span>
                                          </h4>
                                          <p>Conference Speakers</p>
                                        </div>
                                      </SwiperSlide>
                                      <SwiperSlide>
                                        <div className="statistics__col">
                                          <h4>
                                            <span className="counter" data-target="50">0</span>
                                            <span>+</span>
                                          </h4>
                                          <p>Conference Sessions</p>
                                        </div>
                                      </SwiperSlide>
                                    </Swiper>
                                  </div>
                                </div>
                              </div>
                              <div className="two-col-media" style={{ backgroundImage: 'url(/media/okbfhyik/img_5007.jpg)' }}>
                                <picture>
                                  <img src="/media/okbfhyik/img_5007.jpg" alt="IMG 5007" width="800" height="500" />
                                </picture>
                              </div>
                            </div>
                          </div>
                        </section>
                      </div>
                      <div className="umb-block-grid__layout-item" data-content-element-type-alias="speakerComponent" data-content-element-type-key="0a6ceaf7-32fc-495a-999b-ef430ee82502" data-element-udi="umb://element/64f3eb4d8d4a4976ba89d5227b38d364" data-col-span="12" data-row-span="1" style={{'--umb-block-grid--item-column-span': '12', '--umb-block-grid--item-row-span': '1'} as React.CSSProperties}>
                        <section className="speaker-slider speaker-slide-view 4191">
                          <div className="container">
                            <div className="common-head">
                              <h2 className="theme-3-head">Strategic Advisory Committee</h2>
                            </div>
                            <div className="speaker-slider__wrapper">
                              <Swiper
                                modules={[Navigation]}
                                navigation
                                spaceBetween={20}
                                slidesPerView={1}
                                breakpoints={{
                                  640: { slidesPerView: 2 },
                                  768: { slidesPerView: 3 },
                                  1024: { slidesPerView: 4 }
                                }}
                                className="speaker-slider__swiper"
                              >
                                <SwiperSlide>
                                  <div className="speaker-slider__item">
                                    <a href="/speakers/strategic-advisory-committee/dr-r-k-tyagi">
                                      <div className="speaker-slider__image">
                                        <div className="speaker-slider__img">
                                          <svg className="plus-sign" x="0px" y="0px" viewBox="0 0 292.377 292.377" xmlSpace="preserve">
                                            <path style={{fill: '#fff'}} d="M146.188,0C65.576,0,0,65.582,0,146.188s65.576,146.188,146.188,146.188s146.188-65.582,146.188-146.188S226.801,0,146.188,0z M194.962,152.155h-42.806v42.8c0,3.3-2.667,5.967-5.967,5.967c-3.3,0-5.967-2.667-5.967-5.967v-42.8H97.415c-3.294,0-5.967-2.673-5.967-5.967s2.673-5.967,5.967-5.967h42.806V97.415c0-3.294,2.667-5.967,5.967-5.967c3.3,0,5.967,2.673,5.967,5.967v42.806h42.806c3.3,0,5.967,2.673,5.967,5.967S198.261,152.155,194.962,152.155z"/>
                                          </svg>
                                          <img className="lazy" data-src="/media/semjw2yi/shri-r-k-tyagi_-powergrid-photo-web.png?width=230&height=230&v=1dc94d35a779930" alt="Dr. R. K. Tyagi" width="230" height="220" />
                                        </div>
                                      </div>
                                      <div className="speaker-slider__content">
                                        <p className="speaker-name">Dr. R. K. Tyagi</p>
                                        <p className="speaker-designation">Chairman and MD</p>
                                        <p className="speaker-location">Power Grid Corporation of India Limited (POWERGRID)</p>
                                      </div>
                                    </a>
                                  </div>
                                </SwiperSlide>
                                <SwiperSlide>
                                  <div className="speaker-slider__item">
                                    <a href="/speakers/strategic-advisory-committee/gurdeep-singh">
                                      <div className="speaker-slider__image">
                                        <div className="speaker-slider__img">
                                          <svg className="plus-sign" x="0px" y="0px" viewBox="0 0 292.377 292.377" xmlSpace="preserve">
                                            <path style={{fill: '#fff'}} d="M146.188,0C65.576,0,0,65.582,0,146.188s65.576,146.188,146.188,146.188s146.188-65.582,146.188-146.188S226.801,0,146.188,0z M194.962,152.155h-42.806v42.8c0,3.3-2.667,5.967-5.967,5.967c-3.3,0-5.967-2.667-5.967-5.967v-42.8H97.415c-3.294,0-5.967-2.673-5.967-5.967s2.673-5.967,5.967-5.967h42.806V97.415c0-3.294,2.667-5.967,5.967-5.967c3.3,0,5.967,2.673,5.967,5.967v42.806h42.806c3.3,0,5.967,2.673,5.967,5.967S198.261,152.155,194.962,152.155z"/>
                                          </svg>
                                          <img className="lazy" data-src="/media/bofdyjpl/gurdeep-singh_ntpc-web.png?width=230&height=230&v=1dc6ff27f162a00" alt="Gurdeep Singh" width="230" height="220" />
                                        </div>
                                      </div>
                                      <div className="speaker-slider__content">
                                        <p className="speaker-name">Gurdeep Singh</p>
                                        <p className="speaker-designation">Chairman and MD</p>
                                        <p className="speaker-location">NTPC Limited</p>
                                      </div>
                                    </a>
                                  </div>
                                </SwiperSlide>
                                <SwiperSlide>
                                  <div className="speaker-slider__item">
                                    <a href="/speakers/strategic-advisory-committee/bhupender-gupta">
                                      <div className="speaker-slider__image">
                                        <div className="speaker-slider__img">
                                          <svg className="plus-sign" x="0px" y="0px" viewBox="0 0 292.377 292.377" xmlSpace="preserve">
                                            <path style={{fill: '#fff'}} d="M146.188,0C65.576,0,0,65.582,0,146.188s65.576,146.188,146.188,146.188s146.188-65.582,146.188-146.188S226.801,0,146.188,0z M194.962,152.155h-42.806v42.8c0,3.3-2.667,5.967-5.967,5.967c-3.3,0-5.967-2.667-5.967-5.967v-42.8H97.415c-3.294,0-5.967-2.673-5.967-5.967s2.673-5.967,5.967-5.967h42.806V97.415c0-3.294,2.667-5.967,5.967-5.967c3.3,0,5.967,2.673,5.967,5.967v42.806h42.806c3.3,0,5.967,2.673,5.967,5.967S198.261,152.155,194.962,152.155z"/>
                                          </svg>
                                          <img className="lazy" data-src="/media/2arojdkl/shri-bhupender-gupta_-cmd_-nhpc-web.png?width=230&height=230&v=1dc6ff2bda750a0" alt="Bhupender Gupta" width="230" height="220" />
                                        </div>
                                      </div>
                                      <div className="speaker-slider__content">
                                        <p className="speaker-name">Bhupender Gupta</p>
                                        <p className="speaker-designation">Chairman and MD</p>
                                        <p className="speaker-location">NHPC Limited</p>
                                      </div>
                                    </a>
                                  </div>
                                </SwiperSlide>
                              </Swiper>
                            </div>
                          </div>
                        </section>
                      </div>
                      <div className="umb-block-grid__layout-item" data-content-element-type-alias="tileBlocksImagePanel" data-content-element-type-key="39a8e37a-f871-42e6-92b2-bb0be8d74de2" data-element-udi="umb://element/0a896ed2394b4ce48898557e90b47fb6" data-col-span="12" data-row-span="1" style={{'--umb-block-grid--item-column-span': '12', '--umb-block-grid--item-row-span': '1'} as React.CSSProperties}>
                        <section className="call-for-paper">
                          <div className="container">
                            <div className="common-head">
                              <h2 className="theme-3-head">STRATEGIC THEMES IN FOCUS</h2>
                              <p>The <strong>Bharat Electricity Summit 2026</strong> Strategic Conference will focus on<span>&nbsp;</span>nine<span> core themes</span>, each representing a central strategic pillar of the electrification and&nbsp;digitalisation&nbsp;of future power systems. These themes reflect the&nbsp;most advanced and&nbsp;innovative strategic pathways from across the globe and will provide a comprehensive, tailored framework to guide policymakers and industry leaders in delivering smart, resilient and inclusive electricity grids at&nbsp;scale for India.&nbsp;</p>
                            </div>
                          </div>
                          <div className="grid-item-section-fill">
                            <div className="container">
                              <div className="grid-col-wrapper">
                                <div className="grid-col-block three-col-image-card">
                                  <div className="grid-block-item">
                                    <div className="content-box">
                                      <div className="content-info">
                                        <img src="/media/t4qob5l1/heading0a91.png?width=487&height=324&v=1dc652dc1b80ab0" alt="Heading" width="487" height="324" />
                                        <h3>POWERING AN INTERCONNECTED WORLD</h3>
                                        <p>International cooperation on electrification, from shared infrastructure, harmonised standards and joint investments, to technology transfer and coordinated initiatives to overcome grid interconnection challenges, is crucial for accelerating progress in transformative clean energy power supply - building flexible national and cross-border networks, inter-continental power connections and High Voltage Direct Current (HVDC) links, fostering collaborative partnerships to further the world's progress towards clean, secure and inclusive electricity for all.</p>
                                      </div>
                                    </div>
                                  </div>
                                  <div className="grid-block-item">
                                    <div className="content-box">
                                      <div className="content-info">
                                        <img src="/media/t4qob5l1/heading0a91.png?width=487&height=324&v=1dc652dc1b80ab0" alt="Heading" width="487" height="324" />
                                        <h3>POWERING INDIA'S ENERGY LEADERSHIP</h3>
                                        <p>From world-leading achievements in the expansion of resilient and clean installed electricity capacity, to scaling the commercial development of low carbon alternatives and emerging as an exporting powerhouse within global electricity supply chains, India has positioned itself at the forefront of international energy security and sustainable transformation – highlighting India's growing role in driving global progress for electrification initiatives and markets, and its leadership in facilitating global cooperation on sustainable, affordable and accessible future power supply.</p>
                                      </div>
                                    </div>
                                  </div>
                                  <div className="grid-block-item">
                                    <div className="content-box">
                                      <div className="content-info">
                                        <img src="/media/t4qob5l1/heading0a91.png?width=487&height=324&v=1dc652dc1b80ab0" alt="Heading" width="487" height="324" />
                                        <h3>POWERING ELECTRIFICATION'S SUPPLY CHAIN EVOLUTION</h3>
                                        <p>To ensure seamless, stable, and synchronised power flow and close supply-demand gaps, manage risk, and eliminate project delays, all elements of the electrification supply chain must evolve and collaborate – driving electricity infrastructure, supply and consumption growth, from diversifying commodities and raw material procurement sources, through to facilitating the design, manufacturing, distribution, installation, and maintenance of critical technologies and equipment.</p>
                                      </div>
                                    </div>
                                  </div>
                                </div>
                                <div className="grid-col-block three-col-image-card">
                                  <div className="grid-block-item">
                                    <div className="content-box">
                                      <div className="content-info">
                                        <img src="/media/t4qob5l1/heading0a91.png?width=487&height=324&v=1dc652dc1b80ab0" alt="Heading" width="487" height="324" />
                                        <h3>POWERING FINANCE AND INVESTMENT</h3>
                                        <p>The next transformative decade of India's power sector alone represents a potential trillion-dollar investment landscape of opportunity, with an estimated USD 500 billion required for power transmission grid expansion by 2050 - channeling government financing and PSU capital expenditure, attracting and de-risking Foreign Direct Investment, and building strategic partnerships to facilitate and capitalise on a revolutionary and inclusive new era of expansive electricity capacity, generation and consumption.</p>
                                      </div>
                                    </div>
                                  </div>
                                  <div className="grid-block-item">
                                    <div className="content-box">
                                      <div className="content-info">
                                        <img src="/media/t4qob5l1/heading0a91.png?width=487&height=324&v=1dc652dc1b80ab0" alt="Heading" width="487" height="324" />
                                        <h3>POWERING A CLEAN AND ABUNDANT ENERGY FUTURE</h3>
                                        <p>At a time of rapid urbanisation, industrialisation and rising electricity demand across India and the Global South, and during an era of geopolitical and supply chain instability, achieving a secure supply of resilient, affordable and accessible power must be balanced with the ongoing shared imperative of delivering on sustainability– forging pragmatic new strategic pathways for diversifying and scaling the clean energy mix, including renewables, green hydrogen and nuclear power, and investing in advanced technology innovations and storage capacity solutions.</p>
                                      </div>
                                    </div>
                                  </div>
                                  <div className="grid-block-item">
                                    <div className="content-box">
                                      <div className="content-info">
                                        <img src="/media/t4qob5l1/heading0a91.png?width=487&height=324&v=1dc652dc1b80ab0" alt="Heading" width="487" height="324" />
                                        <h3>POWERING ADVANCED TECHNOLOGY INNOVATION</h3>
                                        <p>The development, scaling and integration of clean energy, AI and digital transformation, advanced hardware and software technology innovation and next generation storage solutions is an essential lever for creating future-ready smart grid infrastructures and low-carbon pathways for robust and affordable electricity - enabling smart, modern and scalable electrification, and driving Make in India's increasing global leadership in R&amp;D excellence, technology innovation and building thriving startup ecosystems.</p>
                                      </div>
                                    </div>
                                  </div>
                                </div>
                                <div className="grid-col-block three-col-image-card">
                                  <div className="grid-block-item">
                                    <div className="content-box">
                                      <div className="content-info">
                                        <img src="/media/t4qob5l1/heading0a91.png?width=487&height=324&v=1dc652dc1b80ab0" alt="Heading" width="487" height="324" />
                                        <h3>POWERING EASE OF DOING BUSINESS</h3>
                                        <p>To encourage investment, enhance market competition and attract international partners, governments and policymakers must facilitate the ease of doing business - developing transparent policy frameworks, supportive new regulations and clear incentives to engage public and private stakeholders, regional administrations and international partners in cooperation on clean energy development, coordinated supply chain security and infrastructure growth initiatives.</p>
                                      </div>
                                    </div>
                                  </div>
                                  <div className="grid-block-item">
                                    <div className="content-box">
                                      <div className="content-info">
                                        <img src="/media/t4qob5l1/heading0a91.png?width=487&height=324&v=1dc652dc1b80ab0" alt="Heading" width="487" height="324" />
                                        <h3>POWERING INCLUSIVE ENERGY ACCESS</h3>
                                        <p>Closing the energy access gap across the developing world must be ranked alongside sustainability as a central objective for global energy transformation, and electrification has the transformative potential to ensure that affordability, accessibility and inclusivity are driving factors in a consumer-centred energy future – electrifying progress, unlocking economic potential and improving the quality of life for millions across growing urban demand centres and remote rural consumption hubs, through the supply of clean, adaptable and decentralised power.</p>
                                      </div>
                                    </div>
                                  </div>
                                  <div className="grid-block-item">
                                    <div className="content-box">
                                      <div className="content-info">
                                        <img src="/media/t4qob5l1/heading0a91.png?width=487&height=324&v=1dc652dc1b80ab0" alt="Heading" width="487" height="324" />
                                        <h3>POWERING ELECTRICITY'S FUTURE WORKFORCE</h3>
                                        <p>To support the transformation, digital enhancement and massive growth of power grids and supply chains will require a new type of workforce with the diverse multidisciplinary technical knowledge, soft skills and digital expertise needed for designing, implementing and operating complex new infrastructures, while navigating a new era of AI, mechanisation and robotics - meeting the rapidly increasing demand for a future-ready, re-skilled and up-skilled energy workforce, from power engineers and technicians to operators, data analysts, project managers and contractors.</p>
                                      </div>
                                    </div>
                                  </div>
                                </div>
                              </div>
                            </div>
                          </div>
                        </section>
                      </div>
                      <div className="umb-block-grid__layout-item" data-content-element-type-alias="freeTextContentPanel" data-content-element-type-key="3318f86a-cbd0-4289-aca4-a92a73c78f3d" data-element-udi="umb://element/7a186e94b1b042608e79a15c0d35434c" data-col-span="12" data-row-span="1" style={{'--umb-block-grid--item-column-span': '12', '--umb-block-grid--item-row-span': '1'} as React.CSSProperties}>
                        <section className="floor__plan">
                          <div className="container">
                            <div className="btn-wrap">
                              <div className="btn-theme-4">
                                <a href="/forms/express-interest-in-speaking">Register your interest to speak</a>
                              </div>
                              <div className="btn-theme-3">
                                <a href="/forms/delegate-registration">Register your delegate interest</a>
                              </div>
                            </div>
                          </div>
                        </section>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </main>
      <footer className="footer">
        <div className="container">
          <div className="footer-logo">
            <div className="footer-partner">
              <h6>Coordinating Agency</h6>
              <div className="footer-partner-slider swiper">
                <div className="swiper-wrapper">
                  <div className="swiper-slide">
                    <a href="https://www.eepcindia.org/" className="no-link" target="_blank" rel="noopener noreferrer" aria-label="eepc">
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
                    <a href="https://www.dmgevents.com/" className="no-link" target="_blank" rel="noopener noreferrer" aria-label="dmgevents">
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
                  <svg version="1.1" x="0px" y="0px" viewBox="0 0 512 512" xmlSpace="preserve">
                    <path d="M256,0C161.896,0,85.333,76.563,85.333,170.667c0,28.25,7.063,56.26,20.49,81.104L246.667,506.5c1.875,3.396,5.448,5.5,9.333,5.5s7.458-2.104,9.333-5.5l140.896-254.813c13.375-24.76,20.438-52.771,20.438-81.021C426.667,76.563,350.104,0,256,0z M256,256c-47.052,0-85.333-38.281-85.333-85.333S208.948,85.333,256,85.333S341.333,123.615,341.333,170.667S303.052,256,256,256z" />
                  </svg>
                  LOCATION
                </h5>
                <div className="footer-content">
                  <p>Yashobhoomi, New Delhi, India</p>
                  <div className="btn-white">
                    <a href="https://www.google.com/maps?ll=28.553796,77.04614&z=16&t=m&hl=en&gl=IN&mapclient=embed&cid=14193576848581185892" target="_blank" rel="noopener noreferrer" aria-label="Get directions to the venue">Google map directions</a>
                  </div>
                </div>
              </div>
            </div>
            <div className="footer-block-2">
              <h5 className="footer-heading">
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="feather feather-at-sign">
                  <circle cx="12" cy="12" r="4"></circle>
                  <path d="M16 8v5a3 3 0 0 0 6 0v-1a10 10 0 1 0-3.92 7.94"></path>
                </svg>
                QUICK LINKS
              </h5>
              <div className="footer_list">
                <ul>
                  <li><a href="/exhibition/why-exhibit">Why Exhibit</a></li>
                  <li><a href="/conference/conference-overview">Conferences</a></li>
                  <li><a href="/sponsorship/sponsorship-opportunities">Sponsorship Opportunities</a></li>
                  <li><a href="/forms/book-your-stand">Book Your Stand</a></li>
                  <li><a href="/forms/download-event-brochure">Download Event Brochure</a></li>
                </ul>
              </div>
              <div className="footer-socialmedia">
                <h5 className="footer-heading">
                  <svg xmlns="http://www.w3.org/2000/svg" id="Layer_2" data-name="Layer 2" viewBox="0 0 13.15 12.79">
                    <g id="Layer_1-2" data-name="Layer 1">
                      <g>
                        <path className="cls-1" d="m11.4,10.8c.35-.17.88-.41,1.02-.81.14-.39-.1-.8-.17-1.19.38-.1.81-.36.88-.93.08-.62-.37-.89-.84-1.16.1-.09.17-.16.25-.21.38-.28.58-.66.4-1.12-.17-.45-.53-.65-1.02-.64-1.33.03-2.66,0-3.99,0,.23-1.53.69-3.13-.58-4.37-.38-.37-1.08-.61-1.18.04-.14.85.38,1.86,0,2.7-.4.88-.88,1.53-1.37,2.37-.24.42-.58.79-.85,1.19-.08.12-.14.29-.14.44-.01,1.44-.01,2.87,0,4.31,0,.13.04.32.13.39.46.35.94.63,1.57.62,1.54-.02,3.08.01,4.62,0,.96,0,1.96-.56,1.28-1.64"></path>
                        <path className="cls-1" d="m2.5,12.79H.62c-.34,0-.62-.28-.62-.62v-5.45c0-.34.28-.62.62-.62h1.88c.34,0,.62.28.62.62v5.45c0,.34-.28.62-.62.62"></path>
                      </g>
                    </g>
                  </svg>
                  FOLLOW US
                </h5>
                <ul>
                  <li>
                    <a href="https://www.linkedin.com/company/bharatelectricitysummit" target="_blank" rel="noopener noreferrer" aria-label="Follow us on LinkedIn">
                      <svg version="1.1" x="0px" y="0px" viewBox="0 0 310 310" xmlSpace="preserve">
                        <g>
                          <path d="M72.16,99.73H9.927c-2.762,0-5,2.239-5,5v199.928c0,2.762,2.238,5,5,5H72.16c2.762,0,5-2.238,5-5V104.73C77.16,101.969,74.922,99.73,72.16,99.73z" />
                          <path d="M41.066,0.341C18.422,0.341,0,18.743,0,41.362C0,63.991,18.422,82.4,41.066,82.4c22.626,0,41.033-18.41,41.033-41.038C82.1,18.743,63.692,0.341,41.066,0.341z" />
                          <path d="M230.454,94.761c-24.995,0-43.472,10.745-54.679,22.954V104.73c0-2.761-2.238-5-5-5h-59.599c-2.762,0-5,2.239-5,5v199.928c0,2.762,2.238,5,5,5h62.097c2.762,0,5-2.238,5-5v-98.918c0-33.333,9.054-46.319,32.29-46.319c25.306,0,27.317,20.818,27.317,48.034v97.204c0,2.762,2.238,5,5,5H305c2.762,0,5-2.238,5-5V194.995C310,145.43,300.549,94.761,230.454,94.761z" />
                        </g>
                      </svg>
                    </a>
                  </li>
                  <li>
                    <a href="https://www.facebook.com/bharatelectricitysummit" target="_blank" rel="noopener noreferrer" aria-label="Follow us on Facebook">
                      <svg version="1.1" x="0px" y="0px" viewBox="0 0 310 310" xmlSpace="preserve">
                        <g>
                          <path d="M81.703,165.106h33.981V305c0,2.762,2.238,5,5,5h57.616c2.762,0,5-2.238,5-5V165.765h39.064c2.54,0,4.677-1.906,4.967-4.429l5.933-51.502c0.163-1.417-0.286-2.836-1.234-3.899c-0.949-1.064-2.307-1.673-3.732-1.673h-44.996V71.978c0-9.732,5.24-14.667,15.576-14.667c1.473,0,29.42,0,29.42,0c2.762,0,5-2.239,5-5V5.037c0-2.762-2.238-5-5-5h-40.545C187.467,0.023,186.832,0,185.896,0c-7.035,0-31.488,1.381-50.804,19.151c-21.402,19.692-18.427,43.27-17.716,47.358v37.752H81.703c-2.762,0-5,2.238-5,5v50.844C76.703,162.867,78.941,165.106,81.703,165.106z" />
                        </g>
                      </svg>
                    </a>
                  </li>
                  <li>
                    <a href="https://x.com/BharatESummit" target="_blank" rel="noopener noreferrer" aria-label="Follow us on Twitter">
                      <svg xmlns="http://www.w3.org/2000/svg" xmlnsXlink="http://www.w3.org/1999/xlink" version="1.1" id="Layer_1" width="24px" height="24px" viewBox="0 0 24 24" xmlSpace="preserve">
                        <path d="M14.095479,10.316482L22.286354,1h-1.940718l-7.115352,8.087682L7.551414,1H1l8.589488,12.231093L1,23h1.940717l7.509372-8.542861L16.448587,23H23L14.095479,10.316482z M11.436522,13.338465l-0.871624-1.218704l-6.924311-9.68815h2.981339l5.58978,7.82155l0.867949,1.218704l7.26506,10.166271h-2.981339L11.436522,13.338465z"></path>
                      </svg>
                    </a>
                  </li>
                  <li>
                    <a href="https://www.instagram.com/bharat_electricity_summit/" target="_blank" rel="noopener noreferrer" aria-label="Follow us on Instagram">
                      <svg version="1.1" x="0px" y="0px" viewBox="0 0 300 300" xmlSpace="preserve">
                        <g>
                          <path d="M38.52,0.012h222.978C282.682,0.012,300,17.336,300,38.52v222.978c0,21.178-17.318,38.49-38.502,38.49H38.52c-21.184,0-38.52-17.313-38.52-38.49V38.52C0,17.336,17.336,0.012,38.52,0.012z M218.546,33.329c-7.438,0-13.505,6.091-13.505,13.525v32.314c0,7.437,6.067,13.514,13.505,13.514h33.903c7.426,0,13.506-6.077,13.506-13.514V46.854c0-7.434-6.08-13.525-13.506-13.525H218.546z M266.084,126.868h-26.396c2.503,8.175,3.86,16.796,3.86,25.759c0,49.882-41.766,90.34-93.266,90.34c-51.487,0-93.254-40.458-93.254-90.34c0-8.963,1.37-17.584,3.861-25.759H33.35v126.732c0,6.563,5.359,11.902,11.916,11.902h208.907c6.563,0,11.911-5.339,11.911-11.902V126.868z M150.283,90.978c-33.26,0-60.24,26.128-60.24,58.388c0,32.227,26.98,58.375,60.24,58.375c33.278,0,60.259-26.148,60.259-58.375C210.542,117.105,183.561,90.978,150.283,90.978z" />
                        </g>
                      </svg>
                    </a>
                  </li>
                  <li>
                    <a href="https://www.youtube.com/@BharatElectricitySummit" target="_blank" rel="noopener noreferrer" aria-label="Follow us on YouTube">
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
                <svg className="feather feather-at-sign" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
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

export default StrategicConference;
