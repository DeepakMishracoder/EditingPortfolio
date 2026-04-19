const TESTIMONIALS = [
  {
    text: "Deepak doesn't just put clips together — he engineers atmospheres. The edit he delivered was cinematic on a level I didn't think was possible for a social campaign.",
    name: 'Mann Jadwani',
    role: 'AI Creator, NeuralArc',
    initials: 'MJ',
  },
  {
    text: "The way he blends technical precision with pure creative instinct is genuinely rare. Our content's reach tripled after working with Deepak.",
    name: 'Aiden Snell',
    role: 'Lifestyle Creator, Aiden Snell Media',
    initials: 'AS',
  },
  {
    text: "I've worked with editors across three countries. Deepak's attention to pacing, colour, and cadence is world-class. He understood my brand better than I did.",
    name: 'Sally Foster',
    role: 'Celebrity Stylist',
    initials: 'SF',
  },
  {
    text: "Every video felt like a AAA production. The energy he captured in the edit matched the vibe of the community perfectly. An absolute unit.",
    name: 'Ayush Mishra',
    role: 'Gamer / Podcaster, Recruitremyself',
    initials: 'AM',
  },
]

function TestiCard({ text, name, role, initials }) {
  return (
    <div className="testi-card">
      <div className="testi-quote">"</div>
      <p className="testi-text">{text}</p>
      <div className="testi-footer">
        <div className="testi-avatar">
          <span className="testi-avatar-initials">{initials}</span>
        </div>
        <div className="testi-info">
          <span className="testi-name">{name}</span>
          <span className="testi-role">{role}</span>
        </div>
      </div>
    </div>
  )
}

export default function Testimonials() {
  /* Duplicate for seamless infinite scroll */
  const doubled = [...TESTIMONIALS, ...TESTIMONIALS]

  return (
    <section className="testimonials" id="testimonials">
      <div className="testimonials-header">
        <span className="section-label">Client Voices</span>
        <h2 className="section-title">
          What they<br /><span className="thin">say.</span>
        </h2>
      </div>

      <div className="marquee-track" aria-label="Client testimonials carousel">
        {doubled.map((t, i) => (
          <TestiCard key={i} {...t} />
        ))}
      </div>
    </section>
  )
}
