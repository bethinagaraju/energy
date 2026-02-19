import React from 'react';
import Header from '../../components/Header';

interface Speaker {
  name: string;
  designation: string;
  location: string;
  image: string;
  link: string;
}

const StrategicAdvisoryCommittee: React.FC = () => {
  const speakers: Speaker[] = [
    {
      name: "Dr. R. K. Tyagi",
      designation: "Chairman and MD",
      location: "Power Grid Corporation of India Limited (POWERGRID)",
      image: "https://www.bharatelectricitysummit.com/media/semjw2yi/shri-r-k-tyagi_-powergrid-photo-web.png?width=230&height=230&v=1dc94d35a779930",
      link: "https://www.bharatelectricitysummit.com/speakers/strategic-advisory-committee/dr-r-k-tyagi/"
    },
    {
      name: "Gurdeep Singh",
      designation: "Chairman and MD",
      location: "NTPC Limited",
      image: "https://www.bharatelectricitysummit.com/media/bofdyjpl/gurdeep-singh_ntpc-web.png?width=230&height=230&v=1dc6ff27f162a00",
      link: "https://www.bharatelectricitysummit.com/speakers/strategic-advisory-committee/gurdeep-singh/"
    },
    {
      name: "Bhupender Gupta",
      designation: "Chairman and MD",
      location: "NHPC Limited",
      image: "https://www.bharatelectricitysummit.com/media/2arojdkl/shri-bhupender-gupta_-cmd_-nhpc-web.png?width=230&height=230&v=1dc6ff2bda750a0",
      link: "https://www.bharatelectricitysummit.com/speakers/strategic-advisory-committee/bhupender-gupta/"
    },
    {
      name: "Parminder Chopra",
      designation: "Chairman and MD",
      location: "Power Finance Corporation Limited (PFC)",
      image: "https://www.bharatelectricitysummit.com/media/mqoooug3/smt-parminder-chopra_pfc-web.png?width=230&height=230&v=1dc6ff2ffbcbc00",
      link: "https://www.bharatelectricitysummit.com/speakers/strategic-advisory-committee/parminder-chopra/"
    },
    {
      name: "Jitendra Srivastava",
      designation: "Chairman and MD",
      location: "Rural Electrification Corporation Limited (REC)",
      image: "https://www.bharatelectricitysummit.com/media/upajtq4j/jitendra-srivastava_rec-web.png?width=230&height=230&v=1dc6ff331168dd0",
      link: "https://www.bharatelectricitysummit.com/speakers/strategic-advisory-committee/jitendra-srivastava/"
    },
    {
      name: "Suvojoy Sengupta",
      designation: "CEO",
      location: "AECOM",
      image: "https://www.bharatelectricitysummit.com/media/0ztjulqa/suvojoy-sengupta_-aecom-photo-web.png?width=230&height=230&v=1dc6ff38f66fe60",
      link: "https://www.bharatelectricitysummit.com/speakers/strategic-advisory-committee/suvojoy-sengupta/"
    },
    {
      name: "Dr. Satish Kumar",
      designation: "President and Executive Director",
      location: "Alliance for an Energy Efficient Economy (AEEE)",
      image: "https://www.bharatelectricitysummit.com/media/5unhnzqf/dr-satish-kumar-alliance-for-an-energy-efficient-economy-aeee-photo-web.png?width=230&height=230&v=1dc6ff3ff7695d0",
      link: "https://www.bharatelectricitysummit.com/speakers/strategic-advisory-committee/dr-satish-kumar/"
    },
    {
      name: "Vineet Mittal",
      designation: "Chairman",
      location: "Avaada Energy",
      image: "https://www.bharatelectricitysummit.com/media/etmpjxgy/vineet-mittal_-avaada-group-photo-web.png?width=230&height=230&v=1dc94d3dad6e900",
      link: "https://www.bharatelectricitysummit.com/speakers/strategic-advisory-committee/vineet-mittal/"
    },
    {
      name: "Abhishek Ranjan",
      designation: "CEO",
      location: "BSES Rajdhani Power Limited (BRPL)",
      image: "https://www.bharatelectricitysummit.com/media/ookfnofp/abhishek-ranjan_-bses-rajdhani-power-ltd-brpl-photo-web.png?width=230&height=230&v=1dc6ff4393bdc80",
      link: "https://www.bharatelectricitysummit.com/speakers/strategic-advisory-committee/abhishek-ranjan/"
    },
    {
      name: "Mehul Pandya",
      designation: "MD and Group CEO",
      location: "CARE Ratings Limited",
      image: "https://www.bharatelectricitysummit.com/media/1ncng154/mehul-pandya-care-ratings-limited-photo-web.png?width=230&height=230&v=1dc73173e261f00",
      link: "https://www.bharatelectricitysummit.com/speakers/strategic-advisory-committee/mehul-pandya/"
    },
    {
      name: "Shailendra Shukla",
      designation: "MD, Mobility Group, India",
      location: "Eaton Industrial Systems",
      image: "https://www.bharatelectricitysummit.com/media/ts5n50j0/shailendra-shukla_-eaton-industrial-systems-photo-web.png?width=230&height=230&v=1dc94d4321e5ae0",
      link: "https://www.bharatelectricitysummit.com/speakers/strategic-advisory-committee/shailendra-shukla/"
    },
    {
      name: "Pankaj Chadha",
      designation: "Chairman",
      location: "EEPC",
      image: "https://www.bharatelectricitysummit.com/media/pztdxr1b/pankaj-chadha-eepc-photo-web.png?width=230&height=230&v=1dc94d407c4fc40",
      link: "https://www.bharatelectricitysummit.com/speakers/strategic-advisory-committee/pankaj-chadha/"
    },
    {
      name: "Rajiv Memani",
      designation: "Chairman and Regional Managing Partner, EY",
      location: "President, Confederation of Indian Industry",
      image: "https://www.bharatelectricitysummit.com/media/fm4d0mwk/rajiv-memani-web.png?width=230&height=230&v=1dc94d5af5fac60",
      link: "https://www.bharatelectricitysummit.com/speakers/strategic-advisory-committee/rajiv-memani/"
    },
    {
      name: "Erik Solheim",
      designation: "Global Ambassador",
      location: "Global Solar Council (GSC)",
      image: "https://www.bharatelectricitysummit.com/media/vy4k4002/erik-solheim_-global-solar-council-gsc-photo-web.png?width=230&height=230&v=1dc6ff508580890",
      link: "https://www.bharatelectricitysummit.com/speakers/strategic-advisory-committee/erik-solheim/"
    },
    {
      name: "Akilur Rahman",
      designation: "CTO (India) and Market Innovation Lead South Asia",
      location: "Hitachi Energy",
      image: "https://www.bharatelectricitysummit.com/media/iiwfzev5/akilur-rahman-hitachi-energy-photo-web.png?width=230&height=230&v=1dc8b9892a24470",
      link: "https://www.bharatelectricitysummit.com/speakers/strategic-advisory-committee/akilur-rahman/"
    },
    {
      name: "Vikram Gandotra",
      designation: "President",
      location: "IEEMA",
      image: "https://www.bharatelectricitysummit.com/media/uq2b3rxw/vikramgandotra-ieema-photo-web.png?width=230&height=230&v=1dc95d7d1394190",
      link: "https://www.bharatelectricitysummit.com/speakers/strategic-advisory-committee/vikram-gandotra/"
    },
    {
      name: "Dr. Sharad Nigam",
      designation: "Group SVP",
      location: "Hitachi APAC, India",
      image: "https://www.bharatelectricitysummit.com/media/nyvipcjc/dr-sharad-nigam_-hitachi-apac-india-photo-web.png?width=230&height=230&v=1dc94d478bcf7e0",
      link: "https://www.bharatelectricitysummit.com/speakers/strategic-advisory-committee/dr-sharad-nigam/"
    },
    {
      name: "Eddie Rich",
      designation: "CEO",
      location: "International Hydropower Association​",
      image: "https://www.bharatelectricitysummit.com/media/n5llo5qs/eddie-rich-international-hydropower-association_-photo-web.png?width=230&height=230&v=1dc8b9c4c4c4c60",
      link: "https://www.bharatelectricitysummit.com/speakers/strategic-advisory-committee/eddie-rich/"
    },
    {
      name: "Harsh Shah",
      designation: "MD",
      location: "IndiGrid Limited",
      image: "https://www.bharatelectricitysummit.com/media/b3tnqmwq/harsh-shah_-indigrid-infrastructure-trust-photo-web.png?width=230&height=230&v=1dc94d458bf1e50",
      link: "https://www.bharatelectricitysummit.com/speakers/strategic-advisory-committee/harsh-shah/"
    },
    {
      name: "Anil Rawal",
      designation: "MD and CEO",
      location: "Intellismart Infrastructure Private Limited",
      image: "https://www.bharatelectricitysummit.com/media/pz0iyfie/anil-rawal_-intellismart-infrastructure-pvt-ltd-photo-web.png?width=230&height=230&v=1dc94d4b3977f20",
      link: "https://www.bharatelectricitysummit.com/speakers/strategic-advisory-committee/anil-rawal/"
    },
    {
      name: "Amit Bhatt",
      designation: "MD, India",
      location: "International Council on Clean Transportation",
      image: "https://www.bharatelectricitysummit.com/media/uoqd1tbz/amit-bhatt_-international-council-on-clean-transportation-photo-web.png?width=230&height=230&v=1dc6ff563e820a0",
      link: "https://www.bharatelectricitysummit.com/speakers/strategic-advisory-committee/amit-bhatt/"
    },
    {
      name: "Ashish Khanna",
      designation: "Director General",
      location: "International Solar Alliance (ISA)",
      image: "https://www.bharatelectricitysummit.com/media/m0pjqzbq/ashish-khanna-international-solar-alliance-isa-photo-web.png?width=230&height=230&v=1dc82dc0643e0c0",
      link: "https://www.bharatelectricitysummit.com/speakers/strategic-advisory-committee/ashish-khanna/"
    },
    {
      name: "Vaibhav Dange",
      designation: "Former Advisor",
      location: "National Highways Authority of India, (MoRTH) and Build India Founder",
      image: "https://www.bharatelectricitysummit.com/media/svlc1vof/vaibhav-dange_-national-highways-authority-of-india_-morth-and-build-india-founder-photo-web-1.png?width=230&height=230&v=1dc94d5054d5010",
      link: "https://www.bharatelectricitysummit.com/speakers/strategic-advisory-committee/vaibhav-dange/"
    },
    {
      name: "Ashim Sharma",
      designation: "Sr. Partner and Business Unit Head, Business Performance Improvement Consulting, (Auto, Engineering and Logistics)",
      location: "Nomura Research Institute (NRI) Consulting and Solutions India Private Limited",
      image: "https://www.bharatelectricitysummit.com/media/5v4denka/ashim-sharma_-nomura-research-institute-nri-consulting-and-solutions-india-pvt-ltd-photo-web.png?width=230&height=230&v=1dc94d53f8e2f60",
      link: "https://www.bharatelectricitysummit.com/speakers/strategic-advisory-committee/ashim-sharma/"
    },
    {
      name: "Dr. Vibha Dhawan",
      designation: "Director General",
      location: "The Energy and Resources Institute (TERI)",
      image: "https://www.bharatelectricitysummit.com/media/5cgd5orp/dr-vibha-dhawan-web.png?width=230&height=230&v=1dc94d5d19b40f0",
      link: "https://www.bharatelectricitysummit.com/speakers/strategic-advisory-committee/dr-vibha-dhawan/"
    },
    {
      name: "Rupa Nandy",
      designation: "Head of India",
      location: "International Association of Public Transport (UITP)",
      image: "https://www.bharatelectricitysummit.com/media/vainm1lr/rupa-nandy_-uitp-international-association-of-public-transport-photo-web.png?width=230&height=230&v=1dc94d583b89810",
      link: "https://www.bharatelectricitysummit.com/speakers/strategic-advisory-committee/rupa-nandy/"
    },
    {
      name: "Madhav Pai",
      designation: "CEO",
      location: "World Resources Institute (WRI) India",
      image: "https://www.bharatelectricitysummit.com/media/nxtfzsaq/madhav-pai_-wri-india-photo-web.png?width=230&height=230&v=1dc94d60952b640",
      link: "https://www.bharatelectricitysummit.com/speakers/strategic-advisory-committee/madhav-pai/"
    }
  ];

  return (
    <div>
      <Header />
      <main>
        <section className="container">
          <div className="two-col-wrapper">
            <div className="two-col-content">
              <h2>Strategic Advisory Committee</h2>
              <div className="btn-wrap">
                <div className="btn-theme-4">
                  <a href="https://www.bharatelectricitysummit.com/forms/express-interest-in-speaking/">Register your interest to speak</a>
                </div>
                <div className="btn-theme-3">
                  <a href="https://www.bharatelectricitysummit.com/forms/delegate-registration/">REGISTER YOUR DELEGATE INTEREST</a>
                </div>
              </div>
            </div>
          </div>
        </section>

        <section className="speaker-slider speaker-list-view hover-effect">
          <div className="container">
            <div className="speaker-slider__wrapper">
              <div className="speaker-grid" style={{display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(250px, 1fr))', gap: '20px'}}>
                {speakers.map((speaker, index) => (
                  <div key={index} className="speaker-slider__item">
                    <a href={speaker.link} target="_self">
                      <div className="speaker-slider__image">
                        <div className="speaker-slider__img">
                          <svg className="plus-sign" x="0px" y="0px" viewBox="0 0 292.377 292.377" xmlSpace="preserve">
                            <path style={{fill: '#fff'}} d="M146.188,0C65.576,0,0,65.582,0,146.188s65.576,146.188,146.188,146.188s146.188-65.582,146.188-146.188S226.801,0,146.188,0z M194.962,152.155h-42.806v42.8c0,3.3-2.667,5.967-5.967,5.967c-3.3,0-5.967-2.667-5.967-5.967v-42.8H97.415c-3.294,0-5.967-2.673-5.967-5.967s2.673-5.967,5.967-5.967h42.806V97.415c0-3.294,2.667-5.967,5.967-5.967c3.3,0,5.967,2.673,5.967,5.967v42.806h42.806c3.3,0,5.967,2.673,5.967,5.967S198.261,152.155,194.962,152.155z"></path>
                          </svg>
                          <img className="lazy" data-src={speaker.image} alt={speaker.name} width="230" height="220" />
                        </div>
                      </div>
                      <div className="speaker-slider__content">
                        <p className="speaker-name">{speaker.name}</p>
                        <p className="speaker-designation">{speaker.designation}</p>
                        <p className="speaker-location">{speaker.location}</p>
                      </div>
                    </a>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>
      </main>
    </div>
  );
};

export default StrategicAdvisoryCommittee;
