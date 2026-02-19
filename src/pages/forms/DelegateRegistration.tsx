import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import Header from '../../components/Header';

const DelegateRegistration: React.FC = () => {
  const [formData, setFormData] = useState({
    firstName: '',
    lastName: '',
    email: '',
    jobTitle: '',
    companyName: '',
    country: '',
    phoneNumber: '',
    mobileNumber: '',
    conferenceInterest: ''
  });

  const [errors, setErrors] = useState<Record<string, string>>({});

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
    // Clear error when user starts typing
    if (errors[name]) {
      setErrors(prev => ({
        ...prev,
        [name]: ''
      }));
    }
  };

  const validateForm = () => {
    const newErrors: Record<string, string> = {};

    if (!formData.firstName.trim()) newErrors.firstName = 'Please provide a value for First Name';
    if (!formData.lastName.trim()) newErrors.lastName = 'Please provide a value for Last Name';
    if (!formData.email.trim()) newErrors.email = 'Please provide a value for Email Address';
    else if (!/^[a-zA-Z0-9_.+-]+@[a-zA-Z0-9-]+.[a-zA-Z0-9-.]+$/.test(formData.email)) {
      newErrors.email = 'Please provide a valid value for Email Address';
    }
    if (!formData.jobTitle.trim()) newErrors.jobTitle = 'Please provide a value for Job Title';
    if (!formData.companyName.trim()) newErrors.companyName = 'Please provide a value for Company Name';
    if (!formData.country) newErrors.country = 'Please provide a value for Country';
    if (!formData.phoneNumber.trim()) newErrors.phoneNumber = 'Please provide a value for Phone Number';
    if (!formData.mobileNumber.trim()) newErrors.mobileNumber = 'Please provide a value for Mobile Number';
    if (!formData.conferenceInterest) newErrors.conferenceInterest = 'Please provide a value for Select the conferences of interest';

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (validateForm()) {
      // Handle form submission here
      console.log('Form submitted:', formData);
      alert('Form submitted successfully!');
    }
  };

  const countries = [
    "Afghanistan", "Albania", "Algeria", "Andorra", "Angola", "Antigua and Barbuda", "Argentina", "Armenia", "Aruba", "Australia",
    "Austria", "Azerbaijan", "Bahrain", "Bangladesh", "Barbados", "Belarus", "Belgium", "Belize", "Benin", "Bhutan",
    "Bolivia", "Bosnia and Herzegovina", "Botswana", "Brazil", "Brunei", "Bulgaria", "Burkina Faso", "Burma", "Burundi", "Cambodia",
    "Cameroon", "Canada", "Cabo Verde", "Central African Republic", "Chad", "Chile", "China", "Colombia", "Comoros", "Costa Rica",
    "Cote d'Ivoire", "Croatia", "Cuba", "Curacao", "Cyprus", "Czechia", "Democratic Republic of the Congo", "Denmark", "Djibouti", "Dominica",
    "Dominican Republic", "East Timor (see Timor-Leste)", "Ecuador", "Egypt", "El Salvador", "Equatorial Guinea", "Eritrea", "Estonia", "Ethiopia", "Fiji",
    "Finland", "France", "Gabon", "Georgia", "Germany", "Ghana", "Greece", "Grenada", "Guatemala", "Guinea",
    "Guinea-Bissau", "Guyana", "Haiti", "Holy See", "Honduras", "Hong Kong (SAR of China)", "Hungary", "Iceland", "India", "Indonesia",
    "Iran", "Iraq", "Ireland", "Israel", "Italy", "Jamaica", "Japan", "Jordan", "Kazakhstan", "Kenya",
    "Kiribati", "Kosovo", "Kuwait", "Kyrgyzstan", "Laos", "Latvia", "Lebanon", "Lesotho", "Liberia", "Libya",
    "Liechtenstein", "Lithuania", "Luxembourg", "Macao (SAR of China)", "Macedonia", "Madagascar", "Malawi", "Malaysia", "Maldives", "Mali",
    "Malta", "Marshall Islands", "Mauritania", "Mauritius", "Mexico", "Micronesia", "Moldova", "Monaco", "Mongolia", "Montenegro",
    "Morocco", "Mozambique", "Namibia", "Nauru", "Nepal", "Netherlands", "New Zealand", "Nicaragua", "Niger", "Nigeria",
    "North Korea", "Norway", "Oman", "Pakistan", "Palau", "Palestinian Territories", "Panama", "Papua New Guinea", "Paraguay", "Peru",
    "Philippines", "Poland", "Portugal", "Qatar", "Republic of the Congo", "Romania", "Russia", "Rwanda", "Saint Kitts and Nevis", "Saint Lucia",
    "Saint Vincent and the Grenadines", "Samoa", "San Marino", "Sao Tome and Principe", "Saudi Arabia", "Senegal", "Serbia", "Seychelles", "Sierra Leone",
    "Singapore", "Sint Maarten", "Slovakia", "Slovenia", "Solomon Islands", "Somalia", "South Africa", "South Korea", "South Sudan", "Spain",
    "Sri Lanka", "Sudan", "Suriname", "Swaziland", "Sweden", "Switzerland", "Syria", "Taiwan, a province of China", "Tajikistan", "Tanzania",
    "Thailand", "The Bahamas", "The Gambia", "Timor-Leste", "Togo", "Tonga", "Trinidad and Tobago", "Tunisia", "Türkiye", "Turkmenistan",
    "Tuvalu", "Uganda", "Ukraine", "United Arab Emirates", "United Kingdom", "United States of America", "Uruguay", "Uzbekistan", "Vanuatu", "Venezuela",
    "Vietnam", "Yemen", "Zambia", "Zimbabwe"
  ];

  return (
    <div className="page-wrapper">
      <Header />

      <main>
        <section className="section">
          <div className="container">
            <div className="row-fluid">
              <div className="col-md-12">
                <div className="breadcrumb">
                  <ul>
                    <li><Link to="/">Home</Link></li>
                    <li><span>Delegate Registration</span></li>
                  </ul>
                </div>
              </div>
            </div>

            <div className="row-fluid">
              <div className="col-md-12">
                <h1 className="page-title">Delegate Registration</h1>
              </div>
            </div>

            <div className="row-fluid">
              <div className="col-md-6">
                <div className="content-block">
                  <h2>Register Your Interest</h2>
                  <p>Join us at the Bharat Electricity Summit 2026, where industry leaders, policymakers, and innovators converge to shape the future of India's power sector.</p>

                  <h3>Why Attend?</h3>
                  <ul>
                    <li>Network with key decision-makers and industry experts</li>
                    <li>Gain insights into the latest trends and technologies</li>
                    <li>Explore business opportunities in the growing Indian power market</li>
                    <li>Participate in interactive sessions and workshops</li>
                  </ul>

                  <h3>Event Highlights</h3>
                  <ul>
                    <li>Technical Conference: Deep-dive into technological innovations</li>
                    <li>Strategic Conference: Policy discussions and strategic insights</li>
                    <li>Exhibition: Showcase of cutting-edge products and solutions</li>
                    <li>Networking Opportunities: Connect with industry peers</li>
                  </ul>

                  <p>Don't miss this opportunity to be part of India's premier electricity summit. Register now to secure your place!</p>
                </div>
              </div>

              <div className="col-md-6">
                <div className="form-container">
                  <form onSubmit={handleSubmit} className="umbraco-forms-form">
                    <fieldset className="umbraco-forms-fieldset">
                      <div className="row-fluid">
                        <div className="umbraco-forms-container col-md-12">
                          <div className="form-field">
                            <label htmlFor="firstName" className="umbraco-forms-label">
                              First Name <span className="umbraco-forms-indicator">*</span>
                            </label>
                            <div className="umbraco-forms-field-wrapper">
                              <input
                                type="text"
                                name="firstName"
                                id="firstName"
                                className="text"
                                value={formData.firstName}
                                onChange={handleInputChange}
                                maxLength={255}
                                required
                                aria-required="true"
                              />
                              {errors.firstName && <span className="field-validation-error">{errors.firstName}</span>}
                            </div>
                          </div>

                          <div className="form-field alternating">
                            <label htmlFor="lastName" className="umbraco-forms-label">
                              Last Name <span className="umbraco-forms-indicator">*</span>
                            </label>
                            <div className="umbraco-forms-field-wrapper">
                              <input
                                type="text"
                                name="lastName"
                                id="lastName"
                                className="text"
                                value={formData.lastName}
                                onChange={handleInputChange}
                                maxLength={255}
                                required
                                aria-required="true"
                              />
                              {errors.lastName && <span className="field-validation-error">{errors.lastName}</span>}
                            </div>
                          </div>

                          <div className="form-field">
                            <label htmlFor="email" className="umbraco-forms-label">
                              Email Address <span className="umbraco-forms-indicator">*</span>
                            </label>
                            <div className="umbraco-forms-field-wrapper">
                              <input
                                type="email"
                                name="email"
                                id="email"
                                className="text"
                                value={formData.email}
                                onChange={handleInputChange}
                                maxLength={255}
                                required
                                aria-required="true"
                              />
                              {errors.email && <span className="field-validation-error">{errors.email}</span>}
                            </div>
                          </div>

                          <div className="form-field alternating">
                            <label htmlFor="jobTitle" className="umbraco-forms-label">
                              Job Title <span className="umbraco-forms-indicator">*</span>
                            </label>
                            <div className="umbraco-forms-field-wrapper">
                              <input
                                type="text"
                                name="jobTitle"
                                id="jobTitle"
                                className="text"
                                value={formData.jobTitle}
                                onChange={handleInputChange}
                                maxLength={255}
                                required
                                aria-required="true"
                              />
                              {errors.jobTitle && <span className="field-validation-error">{errors.jobTitle}</span>}
                            </div>
                          </div>

                          <div className="form-field">
                            <label htmlFor="companyName" className="umbraco-forms-label">
                              Company Name <span className="umbraco-forms-indicator">*</span>
                            </label>
                            <div className="umbraco-forms-field-wrapper">
                              <input
                                type="text"
                                name="companyName"
                                id="companyName"
                                className="text"
                                value={formData.companyName}
                                onChange={handleInputChange}
                                maxLength={255}
                                required
                                aria-required="true"
                              />
                              {errors.companyName && <span className="field-validation-error">{errors.companyName}</span>}
                            </div>
                          </div>

                          <div className="form-field alternating">
                            <label htmlFor="country" className="umbraco-forms-label">
                              Country <span className="umbraco-forms-indicator">*</span>
                            </label>
                            <div className="umbraco-forms-field-wrapper">
                              <select
                                name="country"
                                id="country"
                                value={formData.country}
                                onChange={handleInputChange}
                                required
                                aria-required="true"
                              >
                                <option value="">Select Country</option>
                                {countries.map(country => (
                                  <option key={country} value={country}>{country}</option>
                                ))}
                              </select>
                              {errors.country && <span className="field-validation-error">{errors.country}</span>}
                            </div>
                          </div>

                          <div className="form-field">
                            <label htmlFor="phoneNumber" className="umbraco-forms-label">
                              Phone Number <span className="umbraco-forms-indicator">*</span>
                            </label>
                            <div className="umbraco-forms-field-wrapper">
                              <input
                                type="tel"
                                name="phoneNumber"
                                id="phoneNumber"
                                className="text"
                                value={formData.phoneNumber}
                                onChange={handleInputChange}
                                maxLength={255}
                                required
                                aria-required="true"
                              />
                              {errors.phoneNumber && <span className="field-validation-error">{errors.phoneNumber}</span>}
                            </div>
                          </div>

                          <div className="form-field alternating">
                            <label htmlFor="mobileNumber" className="umbraco-forms-label">
                              Mobile Number <span className="umbraco-forms-indicator">*</span>
                            </label>
                            <div className="umbraco-forms-field-wrapper">
                              <input
                                type="tel"
                                name="mobileNumber"
                                id="mobileNumber"
                                className="text"
                                value={formData.mobileNumber}
                                onChange={handleInputChange}
                                maxLength={255}
                                required
                                aria-required="true"
                              />
                              {errors.mobileNumber && <span className="field-validation-error">{errors.mobileNumber}</span>}
                            </div>
                          </div>

                          <div className="form-field">
                            <label htmlFor="conferenceInterest" className="umbraco-forms-label">
                              Select the conferences of interest <span className="umbraco-forms-indicator">*</span>
                            </label>
                            <div className="umbraco-forms-field-wrapper">
                              <select
                                name="conferenceInterest"
                                id="conferenceInterest"
                                value={formData.conferenceInterest}
                                onChange={handleInputChange}
                                required
                                aria-required="true"
                              >
                                <option value="">Select Conference</option>
                                <option value="Technical Conference">Technical Conference</option>
                                <option value="Strategic Conference">Strategic Conference</option>
                              </select>
                              {errors.conferenceInterest && <span className="field-validation-error">{errors.conferenceInterest}</span>}
                            </div>
                          </div>

                          <div className="form-field alternating">
                            <div className="privacy-text">
                              <p>By pressing submit, you agree to the processing of your personal data by dmg events as described in the <a href="https://www.dmgevents.com/privacy-policy" target="_blank" rel="noopener noreferrer">Privacy Statement</a></p>
                            </div>
                          </div>
                        </div>
                      </div>
                    </fieldset>

                    <div className="umbraco-forms-navigation row-fluid">
                      <div className="col-md-12">
                        <button type="submit" className="btn primary">
                          Submit
                        </button>
                      </div>
                    </div>
                  </form>
                </div>
              </div>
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
                    <a href="https://www.eepcindia.org/" className="no-link" target="_self" aria-label="eepc">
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
                    <a href="https://www.dmgevents.com/" className="no-link" target="_self" aria-label="dmgevents">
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
                  {/* <svg version="1.1" x="0px" y="0px" viewBox="0 0 24 24" style={{enableBackground: 'new 0 0 24 24'}} xmlSpace="preserve">
                    <path d="M19,4h-1V2h-2v2H8V2H6v2H5C3.89,4,3.01,4.9,3.01,6L3,20c0,1.1,0.89,2,2,2h14c1.1,0,2-0.9,2-2V6C21,4.9,20.1,4,19,4z M19,20H5V10h14V20z M19,8H5V6h14V8z M9,14H7v-2h2V14z M13,14h-2v-2h2V14z M17,14h-2v-2h2V14z M9,18H7v-2h2V18z M13,18h-2v-2h2V18z M17,18h-2v-2h2V18z" />
                  </svg> */}
                  <svg
  version="1.1"
  x="0px"
  y="0px"
  viewBox="0 0 24 24"
  xmlSpace="preserve"
>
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
                  {/* <svg version="1.1" x="0px" y="0px" viewBox="0 0 512 512" style={{enableBackground: 'new 0 0 512 512'}} xmlSpace="preserve">
                    <path d="M256,0C161.896,0,85.333,76.563,85.333,170.667c0,28.25,7.063,56.26,20.49,81.104L246.667,506.5c1.875,3.396,5.448,5.5,9.333,5.5s7.458-2.104,9.333-5.5l140.896-254.813c13.375-24.76,20.438-52.771,20.438-81.021C426.667,76.563,350.104,0,256,0z M256,256c-47.052,0-85.333-38.281-85.333-85.333S208.948,85.333,256,85.333S341.333,123.615,341.333,170.667S303.052,256,256,256z" />
                  </svg> */}
                  <svg
  version="1.1"
  x="0px"
  y="0px"
  viewBox="0 0 512 512"
  xmlSpace="preserve"
>
  <path d="M256,0C161.896,0,85.333,76.563,85.333,170.667c0,28.25,7.063,56.26,20.49,81.104L246.667,506.5c1.875,3.396,5.448,5.5,9.333,5.5s7.458-2.104,9.333-5.5l140.896-254.813c13.375-24.76,20.438-52.771,20.438-81.021C426.667,76.563,350.104,0,256,0z M256,256c-47.052,0-85.333-38.281-85.333-85.333S208.948,85.333,256,85.333S341.333,123.615,341.333,170.667S303.052,256,256,256z" />
</svg>

                  LOCATION
                </h5>
                <div className="footer-content">
                  <p>Yashobhoomi, New Delhi, India</p>
                  <div className="btn-white">
                    <a href="https://www.google.com/maps?ll=28.553796,77.04614&amp;z=16&amp;t=m&amp;hl=en&amp;gl=IN&amp;mapclient=embed&amp;cid=14193576848581185892" target="_blank" rel="noopener noreferrer">Google map directions</a>
                  </div>
                </div>
              </div>
            </div>

            <div className="footer-block-2">
              <h5 className="footer-heading">
                
                {/* <svg version="1.1" x="0px" y="0px" viewBox="0 0 162.656 162.656" style={{enableBackground: 'new 0 0 162.656 162.656'}} xmlSpace="preserve">
                  <g>
                    <path d="M151.764,10.894c-14.522-14.522-38.152-14.525-52.676-0.008l0.003,0.003L76.112,33.872l10.607,10.605l22.983-22.988 l-0.002-0.002c8.678-8.663,22.785-8.658,31.457,0.014c8.673,8.672,8.672,22.786,0,31.461l-34.486,34.484c-4.201,4.202-9.787,6.516-15.729,6.516c-5.942,0-11.529-2.314-15.73-6.516L64.605,98.052c7.035,7.035,16.389,10.91,26.338,10.91c9.949,0,19.303-3.875,26.335-10.91l34.487-34.484C166.284,49.043,166.284,25.413,151.764,10.894z" />
                    <path d="M52.96,141.162L52.96,141.162c-8.675,8.67-22.788,8.668-31.461-0.005c-8.673-8.675-8.673-22.791-0.001-31.465L55.98,75.21c8.675-8.674,22.789-8.674,31.462,0L98.05,64.604c-14.524-14.523-38.154-14.524-52.676,0L10.89,99.086c-14.519,14.523-14.519,38.154,0.001,52.678c7.263,7.262,16.801,10.893,26.341,10.892c9.536,0,19.074-3.629,26.333-10.887l0.002-0.001l22.984-22.99l-10.608-10.606L52.96,141.162z" />
                  </g>
                </svg> */}

                <svg
  version="1.1"
  x="0px"
  y="0px"
  viewBox="0 0 162.656 162.656"
  xmlSpace="preserve"
>
  <g>
    <path d="M151.764,10.894c-14.522-14.522-38.152-14.525-52.676-0.008l0.003,0.003L76.112,33.872l10.607,10.605l22.983-22.988l-0.002-0.002c8.678-8.663,22.785-8.658,31.457,0.014c8.673,8.672,8.672,22.786,0,31.461l-34.486,34.484c-4.201,4.202-9.787,6.516-15.729,6.516c-5.942,0-11.529-2.314-15.73-6.516L64.605,98.052c7.035,7.035,16.389,10.91,26.338,10.91c9.949,0,19.303-3.875,26.335-10.91l34.487-34.484C166.284,49.043,166.284,25.413,151.764,10.894z" />
    <path d="M52.96,141.162L52.96,141.162c-8.675,8.67-22.788,8.668-31.461-0.005c-8.673-8.675-8.673-22.791-0.001-31.465L55.98,75.21c8.675-8.674,22.789-8.674,31.462,0L98.05,64.604c-14.524-14.523-38.154-14.524-52.676,0L10.89,99.086c-14.519,14.523-14.519,38.154,0.001,52.678c7.263,7.262,16.801,10.893,26.341,10.892c9.536,0,19.074-3.629,26.333-10.887l0.002-0.001l22.984-22.99l-10.608-10.606L52.96,141.162z" />
  </g>
</svg>


                QUICK LINKS
              </h5>
              <div className="footer_list">
                <ul>
                  <li><Link to="/exhibition/why-exhibit">Exhibition Overview</Link></li>
                  <li><Link to="/conference/conference-overview">Conferences</Link></li>
                  <li><Link to="/sponsorship/sponsorship-opportunities">Sponsorship Opportunities</Link></li>
                  <li><Link to="/forms/book-your-stand">Book Your Stand</Link></li>
                  <li><Link to="/forms/download-event-brochure">Download Event Brochure</Link></li>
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
                      {/* <svg version="1.1" x="0px" y="0px" viewBox="0 0 310 310" style={{enableBackground: 'new 0 0 310 310'}} xmlSpace="preserve">
                        <g>
                          <path d="M72.16,99.73H9.927c-2.762,0-5,2.239-5,5v199.928c0,2.762,2.238,5,5,5H72.16c2.762,0,5-2.238,5-5V104.73 C77.16,101.969,74.922,99.73,72.16,99.73z" />
                          <path d="M41.066,0.341C18.422,0.341,0,18.743,0,41.362C0,63.991,18.422,82.4,41.066,82.4 c22.626,0,41.033-18.41,41.033-41.038C82.1,18.743,63.692,0.341,41.066,0.341z" />
                          <path d="M230.454,94.761c-24.995,0-43.472,10.745-54.679,22.954V104.73c0-2.761-2.238-5-5-5h-59.599 c-2.762,0-5,2.239-5,5v199.928c0,2.762,2.238,5,5,5H305c2.762,0,5-2.238,5-5V194.995 C310,145.43,300.549,94.761,230.454,94.761z" />
                        </g>
                      </svg> */}

                      <svg
  version="1.1"
  x="0px"
  y="0px"
  viewBox="0 0 310 310"
  xmlSpace="preserve"
>
  <g>
    <path d="M72.16,99.73H9.927c-2.762,0-5,2.239-5,5v199.928c0,2.762,2.238,5,5,5H72.16c2.762,0,5-2.238,5-5V104.73C77.16,101.969,74.922,99.73,72.16,99.73z" />
    <path d="M41.066,0.341C18.422,0.341,0,18.743,0,41.362C0,63.991,18.422,82.4,41.066,82.4c22.626,0,41.033-18.41,41.033-41.038C82.1,18.743,63.692,0.341,41.066,0.341z" />
    <path d="M230.454,94.761c-24.995,0-43.472,10.745-54.679,22.954V104.73c0-2.761-2.238-5-5-5h-59.599c-2.762,0-5,2.239-5,5v199.928c0,2.762,2.238,5,5,5H305c2.762,0,5-2.238,5-5V194.995C310,145.43,300.549,94.761,230.454,94.761z" />
  </g>
</svg>


                    </a>
                  </li>
                  <li>
                    <a href="https://www.facebook.com/bharatelectricitysummit" target="_blank" rel="noopener noreferrer" aria-label="Follow us on Facebook">


                      {/* <svg version="1.1" x="0px" y="0px" viewBox="0 0 310 310" style={{enableBackground: 'new 0 0 310 310'}} xmlSpace="preserve">
                        <g>
                          <path d="M81.703,165.106h33.981V305c0,2.762,2.238,5,5,5h57.616c2.762,0,5-2.238,5-5V165.765h39.064 c2.54,0,4.677-1.906,4.967-4.429l5.933-51.502c0.163-1.417-0.286-2.836-1.234-3.899c-0.949-1.064-2.307-1.673-3.732-1.673h-44.996 V71.978c0-9.732,5.24-14.667,15.576-14.667c1.473,0,29.42,0,29.42,0c2.762,0,5-2.239,5-5V5.037c0-2.762-2.238-5-5-5h-40.545 C187.467,0.023,186.832,0,185.896,0c-7.035,0-31.488,1.381-50.804,19.151c-21.402,19.692-18.427,43.27-17.716,47.358v37.752H81.703 c-2.762,0-5,2.238-5,5v50.844C76.703,162.867,78.941,165.106,81.703,165.106z" />
                        </g>
                      </svg> */}


                      <svg
  version="1.1"
  x="0px"
  y="0px"
  viewBox="0 0 310 310"
  xmlSpace="preserve"
>
  <g>
    <path d="M81.703,165.106h33.981V305c0,2.762,2.238,5,5,5h57.616c2.762,0,5-2.238,5-5V165.765h39.064c2.54,0,4.677-1.906,4.967-4.429l5.933-51.502c0.163-1.417-0.286-2.836-1.234-3.899c-0.949-1.064-2.307-1.673-3.732-1.673h-44.996V71.978c0-9.732,5.24-14.667,15.576-14.667c1.473,0,29.42,0,29.42,0c2.762,0,5-2.239,5-5V5.037c0-2.762-2.238-5-5-5h-40.545C187.467,0.023,186.832,0,185.896,0c-7.035,0-31.488,1.381-50.804,19.151c-21.402,19.692-18.427,43.27-17.716,47.358v37.752H81.703c-2.762,0-5,2.238-5,5v50.844C76.703,162.867,78.941,165.106,81.703,165.106z" />
  </g>
</svg>



                    </a>
                  </li>
                  <li>
                    <a href="https://x.com/BharatESummit" target="_blank" rel="noopener noreferrer" aria-label="Follow us on Twitter">
                      {/* <svg xmlns="http://www.w3.org/2000/svg" xmlnsXlink="http://www.w3.org/1999/xlink" version="1.1" id="Layer_1" width="24px" height="24px" viewBox="0 0 24 24" style={{enableBackground: 'new 0 0 24 24'}} xmlSpace="preserve">
                        <path d="M14.095479,10.316482L22.286354,1h-1.940718l-7.115352,8.087682L7.551414,1H1l8.589488,12.231093L1,23h1.940717  l7.509372-8.542861L16.448587,23H23L14.095479,10.316482z M11.436522,13.338465l-0.871624-1.218704l-6.924311-9.68815h2.981339  l5.58978,7.82155l0.867949,1.218704l7.26506,10.166271h-2.981339L11.436522,13.338465z"></path>
                      </svg> */}

                        <svg
  xmlns="http://www.w3.org/2000/svg"
  version="1.1"
  id="Layer_1"
  width="24"
  height="24"
  viewBox="0 0 24 24"
  xmlSpace="preserve"
>
  <path d="M14.095479,10.316482L22.286354,1h-1.940718l-7.115352,8.087682L7.551414,1H1l8.589488,12.231093L1,23h1.940717l7.509372-8.542861L16.448587,23H23L14.095479,10.316482z M11.436522,13.338465l-0.871624-1.218704l-6.924311-9.68815h2.981339l5.58978,7.82155l0.867949,1.218704l7.26506,10.166271h-2.981339L11.436522,13.338465z" />
</svg>


                    </a>
                  </li>
                  <li>
                    <a href="https://www.instagram.com/bharat_electricity_summit/" target="_blank" rel="noopener noreferrer" aria-label="Follow us on Instagram">
                      {/* <svg version="1.1" x="0px" y="0px" viewBox="0 0 300 300" style={{enableBackground: 'new 0 0 300 300'}} xmlSpace="preserve">
                        <g>
                          <path d="M38.52,0.012h222.978C282.682,0.012,300,17.336,300,38.52v222.978c0,21.178-17.318,38.49-38.502,38.49 H38.52c-21.184,0-38.52-17.313-38.52-38.49V38.52C0,17.336,17.336,0.012,38.52,0.012z M218.546,33.329 c-7.438,0-13.505,6.091-13.505,13.525v32.314c0,7.437,6.067,13.514,13.505,13.514h33.903c7.426,0,13.506-6.077,13.506-13.514 V46.854c0-7.434-6.08-13.525-13.506-13.525H218.546z M266.084,126.868h-26.396c2.503,8.175,3.86,16.796,3.86,25.759 c0,49.882-41.766,90.34-93.266,90.34c-51.487,0-93.254-40.458-93.254-90.34c0-8.963,1.37-17.584,3.861-25.759H33.35v126.732 c0,6.563,5.359,11.902,11.916,11.902h208.907c6.563,0,11.911-5.339,11.911-11.902V126.868z M150.283,90.978 c-33.26,0-60.24,26.128-60.24,58.388c0,32.227,26.98,58.375,60.24,58.375c33.278,0,60.259-26.148,60.259-58.375 C210.542,117.105,183.561,90.978,150.283,90.978z" />
                        </g>
                      </svg> */}

                      <svg
  version="1.1"
  x="0px"
  y="0px"
  viewBox="0 0 300 300"
  xmlSpace="preserve"
>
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
                {/* <svg className="fill-none" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="feather feather-at-sign">
                  <circle cx="12" cy="12" r="4"></circle>
                  <path d="M16 8v5a3 3 0 0 0 6 0v-1a10 10 0 1 0-3.92 7.94"></path>
                </svg> */}

                <svg
  className="fill-none feather feather-at-sign"
  viewBox="0 0 24 24"
  fill="none"
  stroke="currentColor"
  strokeWidth="2"
  strokeLinecap="round"
  strokeLinejoin="round"
>
  <circle cx="12" cy="12" r="4" />
  <path d="M16 8v5a3 3 0 0 0 6 0v-1a10 10 0 1 0-3.92 7.94" />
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

export default DelegateRegistration;