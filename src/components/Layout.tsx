import { useState } from 'react'
import { Link, NavLink, Outlet } from 'react-router-dom'
import { ArrowUpRight, Menu, X } from 'lucide-react'

const links = [
  ['About', '/about'],
  ['Institutional Training', '/institutional-training'],
  ['Partnerships', '/partnerships'],
  ['Programmes', '/programmes'],
  ['Mentors', '/mentors'],
  ['Resources', '/resources'],
]

export function Layout() {
  const [open, setOpen] = useState(false)
  return (
    <>
      <div className="topbar"><div className="container topbar-inner"><span>Technical Training · Skill Development · Institutional Solutions</span><a href="mailto:agnidhra.contact@gmail.com">agnidhra.contact@gmail.com <ArrowUpRight size={13} /></a></div></div>
      <header className="site-header">
        <div className="container nav-wrap">
          <Link to="/" className="brand" onClick={() => setOpen(false)}><span className="brand-mark">A</span><span className="brand-name">agnidhra<span>TECHNOLOGIES</span></span></Link>
          <button className="mobile-toggle" aria-label="Toggle navigation" onClick={() => setOpen(!open)}>{open ? <X /> : <Menu />}</button>
          <nav className={open ? 'main-nav is-open' : 'main-nav'}>
            {links.map(([label, path]) => <NavLink key={path} to={path} onClick={() => setOpen(false)}>{label}</NavLink>)}
            <Link className="nav-cta" to="/contact" onClick={() => setOpen(false)}>Let's talk <ArrowUpRight size={15} /></Link>
          </nav>
        </div>
      </header>
      <main><Outlet /></main>
      <footer className="footer">
        <div className="container footer-main">
          <div className="footer-brand"><Link to="/" className="brand brand-light"><span className="brand-mark">A</span><span className="brand-name">agnidhra<span>TECHNOLOGIES</span></span></Link><p>Building practical skills for a changing world of technology and work.</p></div>
          <div><h4>Explore</h4><Link to="/about">About us</Link><Link to="/institutional-training">Institutional training</Link><Link to="/partnerships">Training partnerships</Link><Link to="/programmes">Programmes</Link></div>
          <div><h4>Connect</h4><a href="mailto:agnidhra.contact@gmail.com">agnidhra.contact@gmail.com</a><a href="mailto:agnidhra.trainings@gmail.com">agnidhra.trainings@gmail.com</a><a href="https://wa.me/919160813700" target="_blank" rel="noreferrer">WhatsApp: +91 91608 13700</a></div>
        </div>
        <div className="container footer-bottom"><span>© {new Date().getFullYear()} Agnidhra Technologies. All rights reserved.</span><span>Building Skills. Empowering Careers.</span></div>
      </footer>
    </>
  )
}