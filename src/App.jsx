
import { useEffect, useState } from 'react';
import './App.css';

const services = [
  {
    number: '01',
    title: 'THE SIGNATURE CUT',
    description: 'Идеальная стрижка, созданная под твой характер.',
    price: '45 BYN',
    image: 'https://images.unsplash.com/photo-1621605815971-fbc98d665033?auto=format&fit=crop&w=1000&q=85',
  },
  {
    number: '02',
    title: 'BEARD EXPERIENCE',
    description: 'Форма, контуры и уход за бородой.',
    price: '35 BYN',
    image: 'https://images.unsplash.com/photo-1622286342621-4bd786c2447c?auto=format&fit=crop&w=1000&q=85',
  },
  {
    number: '03',
    title: 'THE FULL PACKAGE',
    description: 'Полный образ: стрижка и оформление бороды.',
    price: '70 BYN',
    image: 'https://images.unsplash.com/photo-1503951914875-452162b0f3f1?auto=format&fit=crop&w=1000&q=85',
  },
];

const masters = [
  {
    name: 'ALEX MORGAN',
    role: 'CREATIVE DIRECTOR',
    image: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&w=900&q=85',
  },
  {
    name: 'DANIEL REED',
    role: 'SENIOR BARBER',
    image: 'https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?auto=format&fit=crop&w=900&q=85',
  },
  {
    name: 'JAMES CARTER',
    role: 'BARBER',
    image: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=900&q=85',
  },
];

const timeSlots = [
  '10:00', '11:00', '12:00', '13:00',
  '14:00', '15:00', '16:00', '17:00',
  '18:00', '19:00',
];

function App() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [selectedService, setSelectedService] = useState('THE SIGNATURE CUT');
  const [selectedMaster, setSelectedMaster] = useState('ALEX MORGAN');
  const [selectedDate, setSelectedDate] = useState('');
  const [selectedTime, setSelectedTime] = useState('');
  const [customerName, setCustomerName] = useState('');
  const [customerPhone, setCustomerPhone] = useState('');
  const [bookingComplete, setBookingComplete] = useState(false);

  const today = new Date();
  const minDate = [
    today.getFullYear(),
    String(today.getMonth() + 1).padStart(2, '0'),
    String(today.getDate()).padStart(2, '0'),
  ].join('-');

  // Плавное последовательное появление элементов
  useEffect(() => {
    const elements = document.querySelectorAll('.reveal');

    if (!('IntersectionObserver' in window)) {
      elements.forEach((element) => {
        element.classList.add('visible');
      });
      return;
    }

    // Расставляем задержки отдельно для каждой секции
    elements.forEach((element) => {
      const section = element.closest('section') || element.parentElement;
      const sectionElements = [
        ...section.querySelectorAll('.reveal'),
      ];

      const index = sectionElements.indexOf(element);
      const delay = Math.min(index * 130, 650);

      element.style.transitionDelay = `${delay}ms`;
    });

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('visible');
            observer.unobserve(entry.target);
          }
        });
      },
      {
        threshold: 0.05,
        rootMargin: '0px 0px -40px 0px',
      }
    );

    elements.forEach((element) => {
      observer.observe(element);
    });

    return () => observer.disconnect();
  }, []);

  const handleBooking = (event) => {
    event.preventDefault();
    setBookingComplete(true);
  };

  const resetBooking = () => {
    setBookingComplete(false);
    setSelectedDate('');
    setSelectedTime('');
    setCustomerName('');
    setCustomerPhone('');
  };

  return (
    <>
      <header className="header">
        <a href="#home" className="logo">GENTLEMEN<span>.</span></a>

        <button
          className="mobile-menu"
          onClick={() => setMenuOpen(!menuOpen)}
        >
          {menuOpen ? 'CLOSE' : 'MENU'}
        </button>

        <nav className={menuOpen ? 'nav nav-open' : 'nav'}>
          <a href="#about" onClick={() => setMenuOpen(false)}>ABOUT</a>
          <a href="#services" onClick={() => setMenuOpen(false)}>SERVICES</a>
          <a href="#masters" onClick={() => setMenuOpen(false)}>MASTERS</a>
          <a href="#contact" onClick={() => setMenuOpen(false)}>CONTACT</a>
        </nav>

        <a href="#contact" className="header-book">BOOK A VISIT ↗</a>
      </header>

      <main>
        <section className="hero" id="home">
          <div className="hero-image" />
          <div className="hero-overlay" />

          <div className="hero-top">
            <span>EST. 2024 — MINSK</span>
            <span>TRADITION MEETS MODERNITY</span>
          </div>

          <div className="hero-content">
            <p className="hero-kicker reveal">THE ART OF BEING A GENTLEMAN</p>
            <h1 className="reveal">
              NOT JUST<br />
              <span>A HAIRCUT.</span>
            </h1>

            <div className="hero-bottom reveal">
              <p>
                Больше, чем барбершоп.<br />
                Пространство твоего стиля.
              </p>
              <a href="#services" className="hero-link">
                EXPLORE OUR WORLD <span>↓</span>
              </a>
            </div>
          </div>

          <div className="hero-vertical">PRECISION · STYLE · CHARACTER</div>
          <div className="hero-index">01 / 04</div>
        </section>

        <section className="about section" id="about">
          <div className="section-label reveal">
            <span>01 — OUR PHILOSOPHY</span>
            <span className="label-line" />
          </div>

          <div className="about-layout">
            <div className="about-heading reveal">
              <p className="eyebrow">A DIFFERENT KIND OF BARBERSHOP</p>
              <h2>
                STYLE IS<br />
                <span>PERSONAL.</span>
              </h2>
            </div>

            <div className="about-copy reveal">
              <p className="about-large">
                Настоящий стиль не требует объяснений.
              </p>
              <p>
                Мы создали место, где классическое мастерство встречается
                с современной эстетикой. Здесь важна каждая деталь —
                от первого движения ножниц до финального взгляда в зеркало.
              </p>
              <a href="#masters" className="text-link">MEET OUR MASTERS ↗</a>
            </div>
          </div>
        </section>

        <section className="editorial">
          <div className="editorial-image reveal">
            <img
              src="https://images.unsplash.com/photo-1599351431202-1e0f0137899a?auto=format&fit=crop&w=1800&q=90"
              alt="Professional barber at work"
            />
            <span className="editorial-caption">CRAFTED WITH PRECISION — 001</span>
          </div>

          <div className="editorial-side reveal">
            <span className="eyebrow">THE EXPERIENCE</span>
            <h2>DETAILS<br />MAKE THE<br /><span>DIFFERENCE.</span></h2>
            <p>Твоя индивидуальность. Наше мастерство.</p>
          </div>
        </section>

        <section className="gallery section" id="gallery">
          <div className="section-heading reveal">
            <div>
              <span className="section-label-text">02 — OUR WORK</span>
              <p className="eyebrow">THE GALLERY</p>
              <h2>DEFINED BY<br /><span>DETAILS.</span></h2>
            </div>
            <p className="section-description">
              Каждый образ — отдельная история.
              Вдохновение в каждой детали.
            </p>
          </div>

          <div className="gallery-grid">
            <div className="gallery-item gallery-large reveal">
              <img src="https://images.unsplash.com/photo-1621605815971-fbc98d665033?auto=format&fit=crop&w=1200&q=90" alt="Barber haircut" />
              <span>01 — THE SIGNATURE</span>
            </div>

            <div className="gallery-item reveal">
              <img src="https://images.unsplash.com/photo-1622286342621-4bd786c2447c?auto=format&fit=crop&w=900&q=90" alt="Beard grooming" />
              <span>02 — THE DETAILS</span>
            </div>

            <div className="gallery-item reveal">
              <img src="https://images.unsplash.com/photo-1599351431202-1e0f0137899a?auto=format&fit=crop&w=900&q=90" alt="Barber at work" />
              <span>03 — THE CRAFT</span>
            </div>

            <div className="gallery-item gallery-wide reveal">
              <img src="https://images.unsplash.com/photo-1503951914875-452162b0f3f1?auto=format&fit=crop&w=1400&q=90" alt="Barbershop interior" />
              <span>04 — THE ATMOSPHERE</span>
            </div>
          </div>
        </section>

        <section className="services section" id="services">
          <div className="section-heading reveal">
            <div>
              <span className="section-label-text">02 — THE MENU</span>
              <p className="eyebrow">OUR SERVICES</p>
              <h2>THE ART OF<br /><span>GROOMING.</span></h2>
            </div>
            <p className="section-description">
              Никаких случайных решений. Только мастерство,
              точность и внимание к деталям.
            </p>
          </div>

          <div className="service-grid">
            {services.map((service) => (
              <article className="service-card reveal" key={service.number}>
                <div className="service-image">
                  <img src={service.image} alt={service.title} loading="lazy" />
                  <span>{service.number}</span>
                </div>
                <div className="service-card-info">
                  <div>
                    <h3>{service.title}</h3>
                    <p>{service.description}</p>
                  </div>
                  <span className="service-price">{service.price}</span>
                </div>
                <a href="#contact" className="service-action">
                  BOOK THIS SERVICE <span>↗</span>
                </a>
              </article>
            ))}
          </div>
        </section>

        <section className="masters section" id="masters">
          <div className="section-heading reveal">
            <div>
              <span className="section-label-text">03 — THE PEOPLE</span>
              <p className="eyebrow">THE CRAFTSMEN</p>
              <h2>MEET THE<br /><span>MASTERS.</span></h2>
            </div>
            <p className="section-description">
              За каждым сильным образом стоит человек,
              который знает своё дело.
            </p>
          </div>

          <div className="masters-grid">
            {masters.map((master, index) => (
              <article className="master-card reveal" key={master.name}>
                <div className="master-photo">
                  <img src={master.image} alt={master.name} loading="lazy" />
                  <span>0{index + 1}</span>
                </div>
                <div className="master-details">
                  <div>
                    <h3>{master.name}</h3>
                    <p>{master.role}</p>
                  </div>
                  <span>↗</span>
                </div>
              </article>
            ))}
          </div>
        </section>

        <section className="manifesto">
          <div className="manifesto-inner reveal">
            <span className="eyebrow">THE GENTLEMEN MINDSET</span>
            <h2>
              CONFIDENCE<br />
              IS THE BEST<br />
              <span>ACCESSORY.</span>
            </h2>
            <p>WE DON'T FOLLOW STYLE. WE DEFINE IT.</p>
          </div>
        </section>

        <section className="contact section" id="contact">
          <div className="booking-layout">
            <div className="booking-intro reveal">
              <span className="section-label-text">04 — YOUR NEXT MOVE</span>
              <p className="eyebrow">YOUR CHAIR IS WAITING</p>
              <h2>MAKE IT<br /><span>PERSONAL.</span></h2>
              <p className="booking-description">
                Выбери удобное время, своего мастера
                и услугу. Остальное мы берём на себя.
              </p>

              <div className="booking-note">
                <span>G.</span>
                <p>PRECISION · STYLE · CHARACTER</p>
              </div>
            </div>

            <div className="booking-form-wrap reveal">
              {bookingComplete ? (
                <div className="booking-success">
                  <span className="success-mark">✓</span>
                  <p className="eyebrow">REQUEST COMPLETED</p>
                  <h3>THANK<br /><span>YOU.</span></h3>
                  <p className="success-message">
                    {customerName}, твоя демонстрационная заявка оформлена.
                  </p>

                  <div className="success-details">
                    <div><span>SERVICE</span><strong>{selectedService}</strong></div>
                    <div><span>MASTER</span><strong>{selectedMaster}</strong></div>
                    <div><span>DATE</span><strong>{selectedDate}</strong></div>
                    <div><span>TIME</span><strong>{selectedTime}</strong></div>
                  </div>

                  <button className="booking-submit" onClick={resetBooking}>
                    MAKE ANOTHER BOOKING ↗
                  </button>
                  <p className="demo-notice">
                    DEMO VERSION — NO REAL APPOINTMENT WAS CREATED
                  </p>
                </div>
              ) : (
                <form className="booking-form" onSubmit={handleBooking}>
                  <div className="form-heading">
                    <span>THE RESERVATION</span>
                    <span>01 / 04</span>
                  </div>

                  <label htmlFor="booking-service">01 — SELECT SERVICE</label>
                  <select
                    id="booking-service"
                    value={selectedService}
                    onChange={(event) => setSelectedService(event.target.value)}
                  >
                    {services.map((service) => (
                      <option key={service.number} value={service.title}>
                        {service.title} — {service.price}
                      </option>
                    ))}
                  </select>

                  <label htmlFor="booking-master">02 — CHOOSE YOUR MASTER</label>
                  <select
                    id="booking-master"
                    value={selectedMaster}
                    onChange={(event) => setSelectedMaster(event.target.value)}
                  >
                    {masters.map((master) => (
                      <option key={master.name} value={master.name}>
                        {master.name}
                      </option>
                    ))}
                  </select>

                  <label htmlFor="booking-date">03 — SELECT DATE</label>
                  <input
                    id="booking-date"
                    type="date"
                    min={minDate}
                    value={selectedDate}
                    onChange={(event) => setSelectedDate(event.target.value)}
                    required
                  />

                  <label>04 — SELECT TIME</label>
                  <div className="time-grid">
                    {timeSlots.map((time) => (
                      <button
                        type="button"
                        key={time}
                        className={selectedTime === time ? 'time-slot active' : 'time-slot'}
                        onClick={() => setSelectedTime(time)}
                      >
                        {time}
                      </button>
                    ))}
                  </div>

                  <label htmlFor="booking-name">05 — YOUR NAME</label>
                  <input
                    id="booking-name"
                    type="text"
                    placeholder="Your name"
                    value={customerName}
                    onChange={(event) => setCustomerName(event.target.value)}
                    required
                  />

                  <label htmlFor="booking-phone">06 — PHONE NUMBER</label>
                  <input
                    id="booking-phone"
                    type="tel"
                    placeholder="+375 XX XXX XX XX"
                    value={customerPhone}
                    onChange={(event) => setCustomerPhone(event.target.value)}
                    required
                  />

                  <button
                    className="booking-submit"
                    type="submit"
                    disabled={!selectedDate || !selectedTime}
                  >
                    CONFIRM YOUR VISIT <span>↗</span>
                  </button>

                  <p className="demo-notice">
                    DEMO BOOKING — NO REAL APPOINTMENT WILL BE CREATED
                  </p>
                </form>
              )}
            </div>
          </div>
        </section>
      </main>

      <footer className="footer">
        <a href="#home" className="logo">GENTLEMEN<span>.</span></a>
        <p>THE ART OF BEING A GENTLEMAN.</p>
        <span>© 2026 GENTLEMEN BARBERSHOP</span>
      </footer>
    </>
  );
}

export default App;
