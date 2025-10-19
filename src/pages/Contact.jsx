/* eslint-disable no-unused-vars */
import React, { useState } from 'react';
import { useLanguage } from '../context/LanguageContext';

const Contact = () => {
  const { t, language } = useLanguage();
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    message: ''
  });
  const [submitted, setSubmitted] = useState(false);

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    console.log('Form submitted:', formData);
    setSubmitted(true);
    setTimeout(() => {
      setSubmitted(false);
      setFormData({ name: '', email: '', phone: '', message: '' });
    }, 3000);
  };

  const contactInfo = [
    {
      icon: '📍',
      titleAr: 'العنوان',
      titleEn: 'Address',
      contentAr: 'القاهرة، مصر - شارع التحرير',
      contentEn: 'Cairo, Egypt - Tahrir Street',
      link: 'https://maps.google.com'
    },
    {
      icon: '📞',
      titleAr: 'رقم الهاتف',
      titleEn: 'Phone',
      contentAr: '+20 111 222 333',
      contentEn: '+20 111 222 333',
      link: 'tel:+20111222333'
    },
    {
      icon: '✉️',
      titleAr: 'البريد الإلكتروني',
      titleEn: 'Email',
      contentAr: 'info@asala-cafe.com',
      contentEn: 'info@asala-cafe.com',
      link: 'mailto:info@asala-cafe.com'
    }
  ];

  return (
    <>
      <section className="contact-page-section py-5" id="contact">
        <div className="container">
          <h2 className="text-center mb-5 contact-title">
            {language === 'ar' ? 'تواصل معنا' : 'Contact Us'}
          </h2>

          {/* Contact Info */}
          <div className="row mb-5">
            {contactInfo.map((info, index) => (
              <div className="col-md-4 text-center mb-4" key={index}>
                <div className="contact-info-card p-4 h-100">
                  <div className="contact-info-icon">{info.icon}</div>
                  <h5 className="mt-3 contact-info-title">
                    {language === 'ar' ? info.titleAr : info.titleEn}
                  </h5>
                  <a
                    href={info.link}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="contact-info-link"
                  >
                    {language === 'ar' ? info.contentAr : info.contentEn}
                  </a>
                </div>
              </div>
            ))}
          </div>

          {/* Contact Form */}
          <div className="row justify-content-center">
            <div className="col-md-8">
              <form onSubmit={handleSubmit} className="contact-form p-4">
                <div className="mb-3">
                  <label htmlFor="name" className="form-label">
                    {language === 'ar' ? 'الاسم' : 'Name'}
                  </label>
                  <input
                    type="text"
                    className="form-control"
                    id="name"
                    name="name"
                    value={formData.name}
                    onChange={handleChange}
                    required
                  />
                </div>

                <div className="mb-3">
                  <label htmlFor="email" className="form-label">
                    {language === 'ar' ? 'البريد الإلكتروني' : 'Email'}
                  </label>
                  <input
                    type="email"
                    className="form-control"
                    id="email"
                    name="email"
                    value={formData.email}
                    onChange={handleChange}
                    required
                  />
                </div>

                <div className="mb-3">
                  <label htmlFor="phone" className="form-label">
                    {language === 'ar' ? 'رقم الهاتف' : 'Phone'}
                  </label>
                  <input
                    type="tel"
                    className="form-control"
                    id="phone"
                    name="phone"
                    value={formData.phone}
                    onChange={handleChange}
                  />
                </div>

                <div className="mb-3">
                  <label htmlFor="message" className="form-label">
                    {language === 'ar' ? 'الرسالة' : 'Message'}
                  </label>
                  <textarea
                    className="form-control"
                    id="message"
                    name="message"
                    rows="4"
                    value={formData.message}
                    onChange={handleChange}
                    required
                  ></textarea>
                </div>

                <button type="submit" className="btn contact-btn w-100">
                  {language === 'ar' ? 'إرسال' : 'Send'}
                </button>
              </form>

              {submitted && (
                <div className="alert alert-success mt-3 text-center" role="alert">
                  {language === 'ar'
                    ? 'تم إرسال رسالتك بنجاح!'
                    : 'Your message has been sent successfully!'}
                </div>
              )}
            </div>
          </div>
        </div>
      </section>

      {/* ✅ Contact Page Styles */}
      <style>{`
        .contact-page-section {
          background-color: #fdf8f4;
        }

        .contact-title {
          font-weight: 700;
          color: #4b2e0f;
        }

        .contact-info-card {
          background: white;
          border-radius: 12px;
          box-shadow: 0 4px 10px rgba(0,0,0,0.1);
          transition: transform 0.3s ease, box-shadow 0.3s ease;
        }

        .contact-info-card:hover {
          transform: translateY(-5px);
          box-shadow: 0 8px 20px rgba(0,0,0,0.15);
        }

        .contact-info-icon {
          font-size: 2rem;
        }

        .contact-info-title {
          font-weight: 600;
          margin-top: 10px;
          color: #4b2e0f;
        }

        .contact-info-link {
          color: #8B4513;
          text-decoration: none;
          display: inline-block;
          margin-top: 5px;
        }

        .contact-info-link:hover {
          text-decoration: underline;
        }

        .contact-form {
          background: #fff;
          border-radius: 12px;
          box-shadow: 0 4px 15px rgba(0,0,0,0.1);
        }

        .contact-btn {
          background-color: #8B4513;
          color: #fff;
          font-weight: 600;
        }

        .contact-btn:hover {
          background-color: #70380f;
        }
      `}</style>
    </>
  );
};

export default Contact;
