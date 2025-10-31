'use client';
import './page.css';
import React, { useEffect, useState, useRef } from 'react';
import { motion, useAnimation, useInView } from 'framer-motion';

const RevealOnScroll = ({
  children,
  direction = 'up',
}: {
  children: React.ReactNode;
  direction?: 'up' | 'left' | 'right';
}) => {
  const ref = useRef(null);
  const isInView = useInView(ref, { margin: '-50px' });
  const controls = useAnimation();

  useEffect(() => {
    if (isInView) {
      controls.start({
        opacity: 1,
        filter: 'blur(0px)',
        x: 0,
        y: 0,
        transition: { duration: 0.8, ease: 'easeOut' },
      });
    } else {
      controls.start({
        opacity: 0,
        filter: 'blur(12px)',
        ...(direction === 'left'
          ? { x: -80 }
          : direction === 'right'
          ? { x: 80 }
          : { y: 40 }),
        transition: { duration: 0.8, ease: 'easeInOut' },
      });
    }
  }, [isInView, controls, direction]);

  const initial =
    direction === 'left'
      ? { opacity: 0, filter: 'blur(12px)', x: -80 }
      : direction === 'right'
      ? { opacity: 0, filter: 'blur(12px)', x: 80 }
      : { opacity: 0, filter: 'blur(12px)', y: 40 };

  return (
    <motion.div ref={ref} initial={initial} animate={controls}>
      {children}
    </motion.div>
  );
};

const RollingText = () => {
  const texts = [
    'Unleash your creativity',
    'Accelerate breakthroughs',
    'Be a part of the revolution',
  ];
  const [index, setIndex] = useState(0);
  useEffect(() => {
    const interval = setInterval(
      () => setIndex((i) => (i + 1) % texts.length),
      2500
    );
    return () => clearInterval(interval);
  }, []);
  return (
    <motion.div
      key={index}
      className="rolling-text"
      initial={{ y: 40, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      exit={{ y: -40, opacity: 0 }}
      transition={{ duration: 0.6 }}
    >
      {texts[index]}
    </motion.div>
  );
};

export default function Page() {
  const [timeLeft, setTimeLeft] = useState({
    days: 0,
    hours: 0,
    minutes: 0,
    seconds: 0,
  });

  useEffect(() => {
    const targetDate = new Date('2026-01-22T00:00:00').getTime();
    const timer = setInterval(() => {
      const now = new Date().getTime();
      const diff = targetDate - now;
      setTimeLeft({
        days: Math.max(0, Math.floor(diff / (1000 * 60 * 60 * 24))),
        hours: Math.max(0, Math.floor((diff / (1000 * 60 * 60)) % 24)),
        minutes: Math.max(0, Math.floor((diff / (1000 * 60)) % 60)),
        seconds: Math.max(0, Math.floor((diff / 1000) % 60)),
      });
    }, 1000);
    return () => clearInterval(timer);
  }, []);

  const faqs = [
    {
      q: 'What is the Global Hyperloop Competition?',
      a: 'It’s a student-driven global event where teams design and develop futuristic Hyperloop systems.',
    },
    {
      q: 'Who can participate?',
      a: 'Students, startups, and professionals passionate about Hyperloop and advanced transport technologies.',
    },
    {
      q: 'Where and when is it happening?',
      a: 'The competition takes place at IIT Madras, Chennai from Jan 22nd–25th, 2026.',
    },
    {
      q: 'How can I register?',
      a: 'Registration details will be released soon on the official website and social media handles.',
    },
  ];

  return (
    <main className="main-container">
      {/* === HERO === */}
      <section className="hero-section">
        <RevealOnScroll direction="left">
          <div className="hero-left">
            <h1 className="main-heading">
              Global Hyperloop<br />Competition 2.0
            </h1>
            <p className="subtext">
              It’s an event, where innovation knows no bounds!
            </p>
            <RollingText />
          </div>
        </RevealOnScroll>

        <RevealOnScroll direction="right">
          <div className="hero-right">
            <div className="countdown-row">
              {Object.entries(timeLeft).map(([label, value]) => (
                <div key={label} className="countdown-item">
                  <div className="countdown-box">
                    {value.toString().padStart(2, '0')}
                  </div>
                  <span className="countdown-label">{label}</span>
                </div>
              ))}
            </div>
            <div className="event-details">
              <div>Jan 22nd - 25th, 2026</div>
              <div>IIT Madras, Chennai</div>
            </div>
          </div>
        </RevealOnScroll>
      </section>

      <RevealOnScroll>
        <section className="organizers-section">
          <h2 className="section-heading">Organizers</h2>
          <div className="organizers-container">
            <img
              src="/IIT_Madras_logo.svg.png"
              alt="IIT Madras"
              className="logo-placeholder"
            />
            <img
              src="/Indian_Railways.svg.png"
              alt="Indian Railways"
              className="logo-placeholder"
            />
          </div>
        </section>
      </RevealOnScroll>

      <section className="vision-section">
        <div className="vision-left sticky-vision">
          <RevealOnScroll>
            <h2 className="vision-title">Vision</h2>
            <p className="vision-text">
              The Global Hyperloop Competition 2.0, hosted by the Indian
              Institute of Technology Madras, marks the next leap in bringing
              the Hyperloop revolution to India. Building on the success of our
              2025 edition, GHC 2.0 returns this January 2026 with a renewed
              vision — to push boundaries of innovation, collaboration, and
              technology on a truly global scale.
              <br />
              <br />
              With an upgraded 422m test track and exciting new challenges, this
              edition promises an even more engaging, competitive, and fun
              experience for teams worldwide.
            </p>
          </RevealOnScroll>
        </div>

        <div className="vision-right">
          {[
            {
              title: 'Innovation',
              desc: 'Foster a culture of creativity and innovation in Hyperloop research and development. Encourage experimentation and prototyping of new ideas and technologies. Develop innovative solutions to real-world problems',
            },
            {
              title: 'Inclusion',
              desc: 'Provide a platform for diverse stakeholders to share knowledge, resources, and expertise. Foster a community of students, professionals, and industries working together to advance Hyperloop technology.',
            },
            {
              title: 'Implementation',
              desc: 'Design, build, and test scalable and sustainable Hyperloop systems. Collaborate with industries, governments, and academia to accelerate adoption. Develop standards and regulations for safe and efficient Hyperloop operations',
            },
          ].map((card, i) => (
            <RevealOnScroll key={i}>
              <div className="vision-card">
                <h3>{card.title}</h3>
                <p>{card.desc}</p>
              </div>
            </RevealOnScroll>
          ))}
        </div>
      </section>

      {/* === TRAILER === */}
      <RevealOnScroll>
        <section className="trailer-section" id="trailer">
          <h2 className="trailer-heading">GHC 2.0 Trailer</h2>
          <div className="trailer-video-wrapper">
            <div className="trailer-outline">
              <iframe
                className="trailer-video"
                src="https://www.youtube.com/embed/osvB0QDUzH0?rel=0&autoplay=0&showinfo=0"
                title="GHC 2.0 Trailer"
                frameBorder="0"
                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
                allowFullScreen
                loading="lazy"
              />
            </div>
          </div>
        </section>
      </RevealOnScroll>

      {/* === FAQ === */}
      <RevealOnScroll>
        <section className="faq-section">
          <h2 className="faq-heading">Frequently Asked Questions</h2>
          <div className="faq-container">
            {faqs.map((faq, i) => (
              <details key={i} className="faq-item">
                <summary>{faq.q}</summary>
                <p>{faq.a}</p>
              </details>
            ))}
          </div>
        </section>
      </RevealOnScroll>
    </main>
  );
}
