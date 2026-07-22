import React, { useRef, useEffect, useState } from 'react';
import './PoemCard.css';

/**
 * PoemCard — Displaying the heartfelt message for Kak Zee.
 * Slow, breathing scroll-driven stanza reveals encourage contemplative, emotional reading.
 */

const letterData = [
  {
    type: 'stanza',
    lines: ['Halo Kak Zee, gimana kabarnya?'],
  },
  {
    type: 'stanza',
    lines: ['Semoga kakak selalu dalam keadaan sehat dan baik-baik aja ya. 😊'],
  },
  {
    type: 'stanza',
    lines: [
      'Oh iya, aku mau nanya. Gimana kabar persiapan atau urusan magangnya? Semoga semuanya berjalan lancar ya.',
      'Kalau sekarang masih ada kendala, semangat terus ya, Kak. Aku yakin setiap masalah pasti ada jalan keluarnya, dan aku percaya kakak bisa melewatinya.',
    ],
  },
  {
    type: 'divider',
    lines: ['✦'],
  },
  {
    type: 'stanza',
    lines: ['Aku cuma mau nitip satu pesan.'],
  },
  {
    type: 'stanza',
    lines: [
      'Mungkin setelah ini aku udah nggak bakal sering ngingetin lagi, jadi anggap aja ini pengingat terakhir dariku. Hehe.',
    ],
  },
  {
    type: 'stanza',
    lines: [
      'Kalau nanti udah mulai magang, jangan lupa buat tetap jaga kesehatan ya.',
      'Tidurnya jangan terlalu malam, usahain makan teratur, minum air yang cukup, kalau sempat olahraga juga, dan jangan lupa istirahat kalau badan udah mulai capek.',
      'Jangan terlalu memaksakan diri cuma karena pengen semuanya sempurna.',
    ],
  },
  {
    type: 'divider',
    lines: ['✦'],
  },
  {
    type: 'stanza',
    lines: [
      'Magang memang bakal jadi pengalaman baru, mungkin bakal ada hari yang melelahkan atau bikin kepikiran. Tapi coba jalanin pelan-pelan aja.',
      'Nggak perlu takut kalau sesekali melakukan kesalahan, karena semua orang juga belajar dari prosesnya.',
    ],
  },
  {
    type: 'stanza',
    lines: [
      'Yang penting, kakak udah berani melangkah dan terus berusaha. Itu aja udah keren.',
    ],
  },
  {
    type: 'stanza',
    lines: [
      'Semoga magangnya lancar, dimudahkan di setiap prosesnya, dipertemukan sama orang-orang baik, dan semoga semua usaha yang kakak lakukan membawa hasil yang terbaik.',
    ],
  },
  {
    type: 'stanza',
    lines: ['Pokoknya semangat terus ya, Kak.'],
  },
  {
    type: 'closing',
    lines: ['Fighting! 💪😊'],
  },
];

function Stanza({ stanza, index }) {
  const ref = useRef(null);
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true);
          observer.unobserve(el);
        }
      },
      { threshold: 0.2, rootMargin: '0px 0px -40px 0px' }
    );

    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  if (stanza.type === 'divider') {
    return (
      <div
        ref={ref}
        className={`letter-mid-divider ${isVisible ? 'letter-reveal' : 'letter-hidden'}`}
      >
        <span>✦</span>
      </div>
    );
  }

  if (stanza.type === 'closing') {
    return (
      <div
        ref={ref}
        className={`letter-closing ${isVisible ? 'letter-reveal' : 'letter-hidden'}`}
      >
        <p className="letter-closing-text">{stanza.lines[0]}</p>
      </div>
    );
  }

  return (
    <div
      ref={ref}
      className={`letter-stanza ${isVisible ? 'letter-reveal' : 'letter-hidden'}`}
      style={{ transitionDelay: `${0.05 * (index % 3)}s` }}
    >
      {stanza.lines.map((line, lIdx) => (
        <p key={lIdx} className="letter-line">
          {line}
        </p>
      ))}
    </div>
  );
}

function PoemCard() {
  return (
    <section id="poem" className="poem-section">
      <div className="poem-card">
        {/* Subtle decorative corner frames */}
        <div className="poem-card__corner poem-card__corner--tl" />
        <div className="poem-card__corner poem-card__corner--tr" />
        <div className="poem-card__corner poem-card__corner--bl" />
        <div className="poem-card__corner poem-card__corner--br" />

        {/* Sunset glow inside card */}
        <div className="poem-card__glow" />

        {/* Letter content */}
        <div className="poem-content">
          {letterData.map((s, idx) => (
            <Stanza key={idx} stanza={s} index={idx} />
          ))}
        </div>

        {/* End decoration */}
        <div className="poem-end-divider">
          <span className="poem-end-sun">🌅</span>
        </div>
      </div>
    </section>
  );
}

export default PoemCard;
