import { useRef, useEffect } from 'react'

const FOUNDER_SKILLS = [
  { icon: '📅', title: 'Executive Operations', items: ['Calendar & email management', 'Travel coordination', 'Visa & passport documentation', 'Legal & government paperwork', 'Meeting & interview scheduling'] },
  { icon: '🤝', title: 'Brand Partnerships', items: ['End-to-end campaign management', 'Partnership negotiation', 'MOU & agreement preparation', 'Invoice & payment follow-up', 'Creator & brand relations'] },
  { icon: '👥', title: 'Recruitment & Talent', items: ['Candidate sourcing & outreach', 'LinkedIn talent sourcing', 'Pipeline management', 'Role briefing & onboarding', 'Freelancer coordination'] },
  { icon: '🏢', title: 'Property Operations', items: ['Hotel, villa & apartment management', 'Cleaner & maintenance coordination', 'Tenant communications', 'Property marketing & leasing', 'Operational troubleshooting'] },
  { icon: '📈', title: 'Business Development', items: ['Lead generation & outreach', 'CRM management', 'Market research', 'Competitor analysis', 'Prospecting & tenant acquisition'] },
  { icon: '🛍️', title: 'Procurement & Logistics', items: ['Supplier research & negotiation', 'Purchase coordination', 'Delivery tracking', 'Asset management & liquidation', 'Vendor sourcing'] },
  { icon: '🌐', title: 'Cross-functional Leadership', items: ['Team coordination across departments', 'Stakeholder communications', 'Project management', 'Priority alignment', 'Independent problem-solving'] },
  { icon: '✨', title: 'Personal & Lifestyle Support', items: ['Personal styling & wardrobe', 'Event planning & logistics', 'Personal shopping', 'Travel & accommodation booking', 'Special project execution'] },
]

function TiltCard({ children }: { children: React.ReactNode }) {
  const ref = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const el = ref.current
    if (!el) return
    const onMove = (e: MouseEvent) => {
      const rect = el.getBoundingClientRect()
      const dx = (e.clientX - rect.left - rect.width / 2) / (rect.width / 2)
      const dy = (e.clientY - rect.top - rect.height / 2) / (rect.height / 2)
      el.style.transform = `perspective(500px) rotateY(${dx * 10}deg) rotateX(${-dy * 6}deg) translateZ(10px)`
    }
    const onLeave = () => { el.style.transform = 'perspective(500px) rotateY(0deg) rotateX(0deg) translateZ(0)' }
    el.addEventListener('mousemove', onMove)
    el.addEventListener('mouseleave', onLeave)
    return () => { el.removeEventListener('mousemove', onMove); el.removeEventListener('mouseleave', onLeave) }
  }, [])

  return (
    <div ref={ref} className="skill-card" style={{ transition: 'transform 0.15s ease-out', willChange: 'transform' }}>
      {children}
    </div>
  )
}

export default function Skills() {
  return (
    <section className="skills" id="skills">
      <div className="container">
        <div className="skills-header">
          <div className="section-eyebrow" style={{ color: 'rgba(200,16,46,0.8)' }}>Skills</div>
          <h2 className="section-title section-title-light">What I Bring</h2>
        </div>

        <div className="skills-grid">
          {FOUNDER_SKILLS.map((s) => (
            <TiltCard key={s.title}>
              <h3>{s.title}</h3>
              <ul>
                {s.items.map((i) => <li key={i}>{i}</li>)}
              </ul>
            </TiltCard>
          ))}
        </div>
      </div>
    </section>
  )
}
