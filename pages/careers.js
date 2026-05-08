import Head from 'next/head'
import Link from 'next/link'
import { useState, useEffect } from 'react'
import dynamic from 'next/dynamic'
import Layout from '../components/Layout'
const ScrollToTop = dynamic(() => import('../components/ScrollToTop'), { ssr: false })

const JOBS = [
  { id: 1, title: 'React + Node.js Developer', dept: 'engineering', type: 'Full-time', level: 'Mid–Senior', location: 'Remote / India', icon: '⚛️', hot: true },
  { id: 2, title: '.NET + Azure Developer', dept: 'engineering', type: 'Full-time', level: 'Mid–Senior', location: 'Remote / India', icon: '☁️', hot: true },
  { id: 3, title: 'React + Python Developer', dept: 'engineering', type: 'Full-time', level: 'Mid–Senior', location: 'Remote / India', icon: '🐍', hot: false },
  { id: 4, title: 'React Native Developer', dept: 'engineering', type: 'Full-time', level: 'Mid', location: 'Remote / India', icon: '📱', hot: false },
  { id: 5, title: 'UI/UX Designer — Mobile Apps', dept: 'design', type: 'Full-time', level: 'Mid–Senior', location: 'Remote / India', icon: '🎨', hot: true },
  { id: 6, title: 'AI / ML Engineer', dept: 'engineering', type: 'Full-time', level: 'Senior', location: 'Remote / India / UAE', icon: '🤖', hot: true },
  { id: 7, title: 'Business Development Executive (BDE)', dept: 'sales', type: 'Full-time', level: 'Junior–Mid', location: 'India / Remote', icon: '🤝', hot: false },
  { id: 8, title: 'Business Development Manager — IT Outsourcing', dept: 'sales', type: 'Full-time', level: 'Senior', location: 'India / UAE', icon: '💼', hot: false },
  { id: 9, title: 'Account Manager — IT Services', dept: 'sales', type: 'Full-time', level: 'Mid–Senior', location: 'India / Remote', icon: '📊', hot: false },
  { id: 10, title: 'Sales Manager — Cloud & IT Services', dept: 'sales', type: 'Full-time', level: 'Senior', location: 'India / UAE', icon: '📈', hot: false },
  { id: 11, title: 'International Lead Generation Executive', dept: 'sales', type: 'Full-time', level: 'Junior', location: 'Remote', icon: '🌍', hot: false },
  { id: 12, title: 'Partnerships & Alliances Manager', dept: 'sales', type: 'Full-time', level: 'Senior', location: 'India / UAE', icon: '🔗', hot: false },
  { id: 13, title: 'SEO Specialist', dept: 'marketing', type: 'Full-time', level: 'Mid', location: 'Remote / India', icon: '🔍', hot: false },
  { id: 14, title: 'Marketing & Sales Enablement Specialist', dept: 'marketing', type: 'Full-time', level: 'Mid', location: 'Remote / India', icon: '📣', hot: false },
  { id: 15, title: 'Social Media & Performance Marketing Manager', dept: 'marketing', type: 'Full-time', level: 'Mid–Senior', location: 'Remote / India', icon: '📲', hot: false },
  { id: 16, title: 'Marketing Trainee', dept: 'marketing', type: 'Internship', level: 'Fresher', location: 'Remote / India', icon: '🌱', hot: false },
  { id: 17, title: 'Project Manager', dept: 'operations', type: 'Full-time', level: 'Senior', location: 'India / UAE', icon: '🗂️', hot: false },
  { id: 18, title: 'Software Trainee', dept: 'engineering', type: 'Internship', level: 'Fresher', location: 'Remote / India', icon: '🎓', hot: false },
]

const DEPTS = [
  ['all', 'All Roles'],
  ['engineering', 'Engineering'],
  ['design', 'Design'],
  ['sales', 'Sales & BD'],
  ['marketing', 'Marketing'],
  ['operations', 'Operations'],
]

const PERKS = [
  { icon: '🌍', title: 'Remote-First', desc: 'Work from anywhere. We have team members across India, UAE, and beyond.' },
  { icon: '🚀', title: 'Ship Real Products', desc: "You won't be building features no one uses. Every project goes to production and impacts real users." },
  { icon: '🧠', title: 'Learn Fast', desc: 'Work directly with senior engineers and founders. No bureaucracy slowing down your growth.' },
  { icon: '💰', title: 'Competitive Pay', desc: 'Market-rate salaries, performance bonuses, and equity options for senior roles.' },
  { icon: '🏥', title: 'Health Benefits', desc: 'Full health insurance for you and your immediate family from Day 1.' },
  { icon: '🎯', title: 'Async Culture', desc: 'We value output over hours. Flexible schedules and async-friendly workflows.' },
]

const STYLES = `
  *{box-sizing:border-box;margin:0;padding:0;}
  body{font-family:'Mulish',-apple-system,sans-serif;background:#0A1628;overflow-x:hidden;}
  a{text-decoration:none;}
  .rv{opacity:0;transform:translateY(24px);transition:opacity .65s cubic-bezier(.22,1,.36,1),transform .65s cubic-bezier(.22,1,.36,1);}
  .rv.on{opacity:1;transform:translateY(0);}
  .d1{transition-delay:.08s;}.d2{transition-delay:.16s;}.d3{transition-delay:.24s;}
  .d4{transition-delay:.32s;}.d5{transition-delay:.40s;}.d6{transition-delay:.48s;}
  @keyframes orbFloat{0%,100%{transform:translateY(0)}50%{transform:translateY(-22px)}}
  @keyframes shimmer{0%{background-position:-200% center}100%{background-position:200% center}}
  @keyframes pulseRing{0%,100%{box-shadow:0 0 0 0 rgba(255,107,43,.4)}50%{box-shadow:0 0 0 9px rgba(255,107,43,0)}}
  @keyframes float{0%,100%{transform:translateY(0) scale(1)}50%{transform:translateY(-9px) scale(1.05)}}
  @keyframes fadeIn{from{opacity:0;transform:translateY(16px)}to{opacity:1;transform:none}}

  /* ── HERO ── */
  .hero{position:relative;background:linear-gradient(155deg,#0A1628 0%,#0D2B45 55%,#091422 100%);padding:116px 0 96px;text-align:center;overflow:hidden;}
  .h-mesh{position:absolute;inset:0;background:radial-gradient(ellipse 80% 60% at 50% 0%,rgba(21,101,168,.22) 0%,transparent 70%);pointer-events:none;}
  .h-orb1{position:absolute;top:-120px;left:-140px;width:580px;height:580px;border-radius:50%;background:radial-gradient(circle,rgba(21,101,168,.17) 0%,transparent 68%);animation:orbFloat 10s ease-in-out infinite;pointer-events:none;}
  .h-orb2{position:absolute;bottom:-80px;right:-160px;width:480px;height:480px;border-radius:50%;background:radial-gradient(circle,rgba(255,107,43,.09) 0%,transparent 68%);animation:orbFloat 13s ease-in-out infinite reverse;pointer-events:none;}
  .h-orb3{position:absolute;bottom:40px;left:20%;width:320px;height:320px;border-radius:50%;background:radial-gradient(circle,rgba(46,158,214,.07) 0%,transparent 68%);animation:orbFloat 8s ease-in-out infinite 1.5s;pointer-events:none;}
  .h-in{max-width:780px;margin:0 auto;padding:0 28px;position:relative;z-index:2;}
  .h-eyebrow{display:inline-flex;align-items:center;gap:9px;background:rgba(255,107,43,.08);border:1px solid rgba(255,107,43,.25);border-radius:100px;padding:9px 22px;font-size:11px;font-weight:700;letter-spacing:.14em;text-transform:uppercase;color:#FF6B2B;margin-bottom:26px;}
  .h-eyebrow-dot{width:7px;height:7px;border-radius:50%;background:#FF6B2B;animation:pulseRing 2s ease-in-out infinite;flex-shrink:0;}
  .h-title{font-family:'Plus Jakarta Sans',sans-serif;font-size:clamp(38px,6vw,72px);font-weight:800;color:#fff;line-height:1.06;letter-spacing:-.03em;margin-bottom:22px;}
  .h-title .grad{background:linear-gradient(90deg,#FF6B2B,#ff9a5c,#2E9ED6,#7EC8E3);background-size:300% auto;-webkit-background-clip:text;background-clip:text;-webkit-text-fill-color:transparent;animation:shimmer 4s linear infinite;}
  .h-sub{font-size:clamp(15px,2vw,18px);color:rgba(255,255,255,.5);line-height:1.8;max-width:560px;margin:0 auto 36px;}
  .h-ctas{display:flex;gap:14px;justify-content:center;flex-wrap:wrap;margin-bottom:48px;}
  .btn-orange{display:inline-flex;align-items:center;gap:8px;background:linear-gradient(135deg,#FF6B2B,#ff8c54);color:#fff;padding:15px 34px;border-radius:12px;font-weight:700;font-size:15px;transition:all .22s;box-shadow:0 4px 20px rgba(255,107,43,.25);}
  .btn-orange:hover{transform:translateY(-3px);box-shadow:0 12px 32px rgba(255,107,43,.45);}
  .btn-ghost{display:inline-flex;align-items:center;gap:8px;background:rgba(46,158,214,.07);color:#7EC8E3;padding:15px 34px;border-radius:12px;font-weight:700;font-size:15px;border:1.5px solid rgba(46,158,214,.3);transition:all .22s;}
  .btn-ghost:hover{background:rgba(46,158,214,.15);border-color:rgba(46,158,214,.55);transform:translateY(-3px);}
  .h-stats{display:flex;gap:0;justify-content:center;background:rgba(255,255,255,.03);border:1px solid rgba(46,158,214,.14);border-radius:18px;overflow:hidden;max-width:540px;margin:0 auto;}
  .h-stat{flex:1;padding:20px 12px;border-right:1px solid rgba(46,158,214,.1);text-align:center;}
  .h-stat:last-child{border-right:none;}
  .h-stat-n{font-family:'Plus Jakarta Sans',sans-serif;font-size:30px;font-weight:800;line-height:1;background:linear-gradient(135deg,#FF6B2B,#ff9a5c);-webkit-background-clip:text;-webkit-text-fill-color:transparent;background-clip:text;}
  .h-stat-l{font-size:10px;color:rgba(255,255,255,.32);text-transform:uppercase;letter-spacing:.1em;font-weight:700;margin-top:6px;}
  .breadcrumb{display:flex;align-items:center;justify-content:center;gap:8px;font-size:12px;color:rgba(255,255,255,.28);margin-top:24px;}
  .breadcrumb a{color:rgba(255,255,255,.38);transition:color .2s;}
  .breadcrumb a:hover{color:#7EC8E3;}

  /* ── SECTION DIVIDER ── */
  .sec-div{height:1px;background:linear-gradient(90deg,transparent 0%,rgba(46,158,214,.18) 30%,rgba(46,158,214,.18) 70%,transparent 100%);}

  /* ── WHY US ── */
  .why{background:linear-gradient(180deg,#0D2B45 0%,#091e36 100%);padding:92px 0 96px;}
  .why-in{max-width:1200px;margin:0 auto;padding:0 28px;}
  .why-hd{text-align:center;margin-bottom:56px;}
  .lbl{display:inline-flex;align-items:center;gap:8px;font-size:11px;font-weight:700;letter-spacing:.14em;text-transform:uppercase;margin-bottom:12px;}
  .lbl-dot{width:6px;height:6px;border-radius:50%;background:#FF6B2B;display:inline-block;}
  .sec-title{font-family:'Plus Jakarta Sans',sans-serif;font-size:clamp(26px,3.5vw,44px);font-weight:800;color:#fff;line-height:1.1;letter-spacing:-.025em;}
  .sec-sub{font-size:16px;color:rgba(255,255,255,.42);line-height:1.72;margin-top:14px;max-width:560px;margin-left:auto;margin-right:auto;}
  .perks-grid{display:grid;grid-template-columns:repeat(3,1fr);gap:20px;}
  .perk-card{background:rgba(255,255,255,.03);border:1px solid rgba(46,158,214,.12);border-radius:18px;padding:28px 24px 24px;transition:transform .3s,box-shadow .3s,border-color .3s,background .3s;position:relative;overflow:hidden;}
  .perk-card::before{content:'';position:absolute;top:0;left:0;right:0;height:2px;background:linear-gradient(90deg,#FF6B2B,#ff9a5c);opacity:0;transition:opacity .3s;}
  .perk-card:hover{border-color:rgba(46,158,214,.3);background:rgba(255,255,255,.055);transform:translateY(-5px);box-shadow:0 20px 50px rgba(0,0,0,.45);}
  .perk-card:hover::before{opacity:1;}
  .perk-icon{font-size:32px;margin-bottom:16px;display:inline-block;}
  .perk-title{font-family:'Plus Jakarta Sans',sans-serif;font-size:16px;font-weight:800;color:#fff;margin-bottom:9px;}
  .perk-desc{font-size:13.5px;color:rgba(255,255,255,.42);line-height:1.72;}

  /* ── OPENINGS ── */
  .openings{background:#0A1628;padding:88px 0 104px;position:relative;}
  .openings::before{content:'';position:absolute;top:0;left:0;right:0;height:1px;background:linear-gradient(90deg,transparent,rgba(46,158,214,.16),transparent);}
  .openings-in{max-width:1200px;margin:0 auto;padding:0 28px;}
  .openings-hd{display:flex;align-items:flex-end;justify-content:space-between;margin-bottom:10px;flex-wrap:wrap;gap:16px;}
  .opening-count{font-size:13px;color:rgba(255,255,255,.28);font-weight:600;padding:6px 14px;background:rgba(255,255,255,.04);border:1px solid rgba(255,255,255,.07);border-radius:100px;}
  .filter-bar{display:flex;gap:8px;flex-wrap:wrap;margin-top:24px;margin-bottom:8px;padding:4px;background:rgba(255,255,255,.03);border:1px solid rgba(46,158,214,.1);border-radius:14px;width:fit-content;}
  .dfb{padding:9px 22px;border-radius:10px;border:none;background:transparent;font-size:12px;font-weight:700;color:rgba(255,255,255,.4);cursor:pointer;transition:all .2s;font-family:'Mulish',sans-serif;letter-spacing:.02em;}
  .dfb:hover{color:rgba(255,255,255,.75);}
  .dfb.act{background:rgba(21,101,168,.7);color:#fff;box-shadow:0 2px 10px rgba(21,101,168,.4);}
  .jobs-grid{display:grid;grid-template-columns:repeat(3,1fr);gap:18px;align-items:stretch;}
  .job-card{background:linear-gradient(145deg,#0D2B45,#0a2035);border:1px solid rgba(46,158,214,.14);border-radius:16px;padding:22px 22px 20px;transition:transform .28s,box-shadow .28s,border-color .28s;position:relative;overflow:hidden;display:flex;flex-direction:column;}
  .job-card::after{content:'';position:absolute;bottom:0;left:0;right:0;height:2px;background:linear-gradient(90deg,#1565A8,#2E9ED6);transform:scaleX(0);transition:transform .3s;transform-origin:left;}
  .job-card:hover{transform:translateY(-5px);box-shadow:0 22px 50px rgba(0,0,0,.5);border-color:rgba(46,158,214,.32);}
  .job-card:hover::after{transform:scaleX(1);}
  .job-hot{position:absolute;top:14px;right:14px;font-size:9px;font-weight:800;background:linear-gradient(135deg,#FF6B2B,#ff9a5c);color:#fff;padding:3px 10px;border-radius:100px;letter-spacing:.07em;text-transform:uppercase;}
  .job-icon-wrap{width:48px;height:48px;border-radius:12px;background:rgba(21,101,168,.15);border:1px solid rgba(46,158,214,.18);display:flex;align-items:center;justify-content:center;font-size:22px;margin-bottom:14px;flex-shrink:0;}
  .job-title{font-family:'Plus Jakarta Sans',sans-serif;font-size:15.5px;font-weight:800;color:#fff;line-height:1.32;margin-bottom:12px;flex-grow:1;}
  .job-meta{display:flex;flex-wrap:wrap;gap:5px;margin-bottom:16px;}
  .job-pill{font-size:10px;font-weight:700;padding:3px 10px;border-radius:100px;line-height:1.6;}
  .job-pill-type{color:#7EC8E3;background:rgba(46,158,214,.1);border:1px solid rgba(46,158,214,.2);}
  .job-pill-level{color:rgba(255,255,255,.5);background:rgba(255,255,255,.05);border:1px solid rgba(255,255,255,.09);}
  .job-pill-loc{color:rgba(255,255,255,.36);background:rgba(255,255,255,.04);border:1px solid rgba(255,255,255,.07);}
  .job-apply{display:inline-flex;align-items:center;gap:6px;font-size:12px;font-weight:800;color:#FF6B2B;transition:all .2s;margin-top:auto;padding-top:4px;border-top:1px solid rgba(46,158,214,.1);padding-top:12px;}
  .job-apply svg{transition:transform .2s;}
  .job-card:hover .job-apply{color:#ff9a5c;}
  .job-card:hover .job-apply svg{transform:translateX(5px);}
  .jobs-empty{text-align:center;padding:60px 20px;color:rgba(255,255,255,.22);grid-column:1/-1;font-size:15px;}

  /* ── OPEN APPLICATION BANNER ── */
  .open-app{position:relative;background:linear-gradient(135deg,rgba(21,101,168,.18),rgba(46,158,214,.07));border:1px solid rgba(46,158,214,.22);border-radius:20px;padding:36px 40px;margin-top:32px;display:flex;align-items:center;justify-content:space-between;gap:24px;flex-wrap:wrap;overflow:hidden;}
  .open-app::before{content:'';position:absolute;top:-60px;right:-60px;width:240px;height:240px;border-radius:50%;background:radial-gradient(circle,rgba(46,158,214,.1) 0%,transparent 70%);pointer-events:none;}
  .open-app-icon{font-size:38px;margin-bottom:10px;display:block;}
  .open-app-title{font-family:'Plus Jakarta Sans',sans-serif;font-size:20px;font-weight:800;color:#fff;margin-bottom:8px;}
  .open-app-desc{font-size:14px;color:rgba(255,255,255,.42);line-height:1.68;max-width:540px;}

  /* ── CONTACT ── */
  .contact-sec{background:linear-gradient(180deg,#091e36 0%,#0D2B45 100%);padding:96px 0;position:relative;overflow:hidden;}
  .contact-sec::before{content:'';position:absolute;top:0;left:0;right:0;height:1px;background:linear-gradient(90deg,transparent,rgba(46,158,214,.2),transparent);}
  .contact-mesh{position:absolute;inset:0;background:radial-gradient(ellipse 60% 60% at 75% 50%,rgba(21,101,168,.1) 0%,transparent 70%);pointer-events:none;}
  .contact-in{max-width:1200px;margin:0 auto;padding:0 28px;display:grid;grid-template-columns:1fr 1.1fr;gap:64px;align-items:start;}
  .contact-eyebrow{display:inline-flex;align-items:center;gap:8px;font-size:11px;font-weight:700;letter-spacing:.14em;text-transform:uppercase;color:#7EC8E3;margin-bottom:14px;}
  .contact-title{font-family:'Plus Jakarta Sans',sans-serif;font-size:clamp(26px,3.5vw,42px);font-weight:800;color:#fff;line-height:1.1;letter-spacing:-.025em;margin-bottom:16px;}
  .contact-title span{background:linear-gradient(90deg,#FF6B2B,#ff9a5c);-webkit-background-clip:text;-webkit-text-fill-color:transparent;background-clip:text;}
  .contact-desc{font-size:15px;color:rgba(255,255,255,.42);line-height:1.8;margin-bottom:32px;}
  .info-cards{display:flex;flex-direction:column;gap:11px;}
  .info-card{display:flex;align-items:center;gap:14px;background:rgba(10,22,40,.5);border:1px solid rgba(46,158,214,.12);border-radius:14px;padding:15px 18px;transition:border-color .2s,transform .2s;}
  .info-card:hover{border-color:rgba(46,158,214,.28);transform:translateX(5px);}
  .info-icon{width:42px;height:42px;border-radius:10px;background:rgba(255,107,43,.1);border:1px solid rgba(255,107,43,.2);display:flex;align-items:center;justify-content:center;font-size:17px;flex-shrink:0;}
  .info-label{font-size:10px;font-weight:700;letter-spacing:.1em;text-transform:uppercase;color:rgba(255,255,255,.26);margin-bottom:3px;}
  .info-value{font-size:14px;font-weight:700;color:#fff;line-height:1.3;}
  .info-value a{color:#fff;transition:color .2s;}
  .info-value a:hover{color:#7EC8E3;}
  .info-note{font-size:11px;color:rgba(255,255,255,.28);margin-top:2px;}

  /* ── FORM ── */
  .form-wrap{background:rgba(10,22,40,.75);border:1px solid rgba(46,158,214,.18);border-radius:22px;padding:36px 32px;backdrop-filter:blur(12px);}
  .form-applied-badge{display:inline-flex;align-items:center;gap:6px;background:rgba(255,107,43,.1);border:1px solid rgba(255,107,43,.25);border-radius:100px;padding:5px 14px;font-size:11px;font-weight:700;color:#FF6B2B;margin-bottom:16px;}
  .form-title{font-family:'Plus Jakarta Sans',sans-serif;font-size:21px;font-weight:800;color:#fff;margin-bottom:6px;}
  .form-sub{font-size:13px;color:rgba(255,255,255,.32);margin-bottom:28px;line-height:1.6;}
  .form-row{display:grid;grid-template-columns:1fr 1fr;gap:14px;}
  .fg{display:flex;flex-direction:column;gap:6px;margin-bottom:16px;}
  .fg:last-of-type{margin-bottom:0;}
  .fl{font-size:10px;font-weight:700;letter-spacing:.09em;text-transform:uppercase;color:rgba(255,255,255,.32);}
  .fi{background:rgba(255,255,255,.04);border:1px solid rgba(46,158,214,.16);border-radius:10px;padding:12px 14px;font-size:14px;color:#fff;font-family:'Mulish',sans-serif;outline:none;transition:border-color .2s,background .2s,box-shadow .2s;width:100%;}
  .fi::placeholder{color:rgba(255,255,255,.18);}
  .fi:focus{border-color:rgba(46,158,214,.5);background:rgba(255,255,255,.06);box-shadow:0 0 0 3px rgba(46,158,214,.1);}
  .fi-sel{appearance:none;background-image:url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='12' height='8' viewBox='0 0 12 8'%3E%3Cpath d='M1 1l5 5 5-5' stroke='rgba(255,255,255,.35)' stroke-width='1.5' fill='none' stroke-linecap='round'/%3E%3C/svg%3E");background-repeat:no-repeat;background-position:right 14px center;padding-right:38px;cursor:pointer;}
  .fi-ta{resize:vertical;min-height:110px;line-height:1.6;}
  .form-submit{width:100%;background:linear-gradient(135deg,#FF6B2B,#ff8c54);color:#fff;border:none;border-radius:11px;padding:15px;font-size:15px;font-weight:700;font-family:'Plus Jakarta Sans',sans-serif;cursor:pointer;transition:transform .2s,box-shadow .2s;margin-top:20px;letter-spacing:.01em;}
  .form-submit:hover{transform:translateY(-2px);box-shadow:0 12px 32px rgba(255,107,43,.45);}
  .form-note{font-size:11px;color:rgba(255,255,255,.2);text-align:center;margin-top:12px;line-height:1.6;}
  .form-row{margin-bottom:0;}
  .form-row .fg{margin-bottom:0;}
  .form-spacer{margin-bottom:16px;}

  @media(max-width:1024px){
    .jobs-grid{grid-template-columns:1fr 1fr;}
    .perks-grid{grid-template-columns:1fr 1fr;}
    .contact-in{gap:44px;}
  }
  @media(max-width:768px){
    .contact-in{grid-template-columns:1fr;gap:40px;}
    .form-row{grid-template-columns:1fr;}
    .openings-hd{flex-direction:column;align-items:flex-start;}
    .open-app{flex-direction:column;}
    .filter-bar{width:100%;}
  }
  @media(max-width:600px){
    .jobs-grid{grid-template-columns:1fr;}
    .perks-grid{grid-template-columns:1fr;}
    .h-stats{flex-direction:column;border-radius:14px;}
    .h-stat{border-right:none;border-bottom:1px solid rgba(46,158,214,.1);}
    .h-stat:last-child{border-bottom:none;}
    .form-wrap{padding:26px 20px;}
    .open-app{padding:28px 22px;}
  }
`

export default function Careers() {
  const [dept, setDept] = useState('all')
  const [applied, setApplied] = useState(null)

  useEffect(() => {
    const obs = new IntersectionObserver(es => {
      es.forEach(e => { if (e.isIntersecting) e.target.classList.add('on') })
    }, { threshold: 0.07 })
    document.querySelectorAll('.rv').forEach(el => obs.observe(el))
    return () => obs.disconnect()
  }, [dept])

  const visible = JOBS.filter(j => dept === 'all' || j.dept === dept)

  return (
    <Layout>
      <Head>
        <title>Careers — Join the CSharpTek Team</title>
        <meta name="description" content="Join CSharpTek and help build the future of AI and software. Remote-first roles in engineering, design, sales, and marketing." />
        <style>{STYLES}</style>
      </Head>

      {/* ── HERO ── */}
      <section className="hero">
        <div className="h-mesh" />
        <div className="h-orb1" /><div className="h-orb2" /><div className="h-orb3" />
        <div className="h-in">
          <div className="h-eyebrow rv">
            <span className="h-eyebrow-dot" />
            We&apos;re Hiring
          </div>
          <h1 className="h-title rv d1">
            Build the Future<br />of <span className="grad">AI Together</span>
          </h1>
          <p className="h-sub rv d2">
            At CSharpTek, it&apos;s not just about work — we have a dynamic environment where you get the space to learn, excel, and innovate. Come join our team and hone your skills.
          </p>
          <div className="h-ctas rv d3">
            <a href="#openings" className="btn-orange">View Open Roles ↓</a>
            <a href="#contact" className="btn-ghost">Send Open Application</a>
          </div>
          <div className="h-stats rv d4">
            <div className="h-stat">
              <div className="h-stat-n">{JOBS.length}+</div>
              <div className="h-stat-l">Open Roles</div>
            </div>
            <div className="h-stat">
              <div className="h-stat-n">50+</div>
              <div className="h-stat-l">Team Members</div>
            </div>
            <div className="h-stat">
              <div className="h-stat-n">3</div>
              <div className="h-stat-l">Countries</div>
            </div>
            <div className="h-stat">
              <div className="h-stat-n">100%</div>
              <div className="h-stat-l">Remote Friendly</div>
            </div>
          </div>
          <div className="breadcrumb rv">
            <Link href="/">Home</Link>
            <span>›</span>
            <span style={{ color: 'rgba(255,255,255,.55)' }}>Careers</span>
          </div>
        </div>
      </section>

      {/* ── WHY CSHARPTEK ── */}
      <section className="why">
        <div className="why-in">
          <div className="why-hd">
            <div className="lbl rv" style={{ color: '#7EC8E3', justifyContent: 'center' }}>
              <span className="lbl-dot" />Why Work With Us
            </div>
            <h2 className="sec-title rv d1" style={{ textAlign: 'center' }}>A Place Where You Actually <span style={{ background: 'linear-gradient(90deg,#FF6B2B,#ff9a5c)', WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent', backgroundClip: 'text' }}>Grow</span></h2>
            <p className="sec-sub rv d2">We hire smart people and get out of their way. Here&apos;s what working at CSharpTek looks like.</p>
          </div>
          <div className="perks-grid">
            {PERKS.map((p, i) => (
              <div key={p.title} className={`perk-card rv d${Math.min(i + 1, 6)}`}>
                <span className="perk-icon">{p.icon}</span>
                <div className="perk-title">{p.title}</div>
                <p className="perk-desc">{p.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── OPENINGS ── */}
      <section className="openings" id="openings">
        <div className="openings-in">
          <div className="openings-hd">
            <div>
              <div className="lbl rv" style={{ color: '#7EC8E3' }}>
                <span className="lbl-dot" />Current Openings
              </div>
              <h2 className="sec-title rv d1">We Are <span style={{ background: 'linear-gradient(90deg,#FF6B2B,#ff9a5c)', WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent', backgroundClip: 'text' }}>Looking For</span></h2>
            </div>
            <span className="opening-count rv d2">{visible.length} position{visible.length !== 1 ? 's' : ''}</span>
          </div>

          {/* FILTERS */}
          <div className="filter-bar rv d3">
            {DEPTS.map(([v, l]) => (
              <button key={v} className={`dfb${dept === v ? ' act' : ''}`} onClick={() => setDept(v)}>{l}</button>
            ))}
          </div>

          {/* JOBS GRID */}
          <div className="jobs-grid" style={{ marginTop: 32 }}>
            {visible.length === 0 ? (
              <div className="jobs-empty">No openings in this department right now.</div>
            ) : visible.map((job, i) => (
              <div key={job.id} className={`job-card rv d${Math.min((i % 6) + 1, 6)}`}>
                {job.hot && <span className="job-hot">🔥 Hot Role</span>}
                <div className="job-icon-wrap">{job.icon}</div>
                <div className="job-title">{job.title}</div>
                <div className="job-meta">
                  <span className="job-pill job-pill-type">{job.type}</span>
                  <span className="job-pill job-pill-level">{job.level}</span>
                  <span className="job-pill job-pill-loc">📍 {job.location}</span>
                </div>
                <a href="#contact" className="job-apply" onClick={() => setApplied(job.title)}>
                  Apply Now
                  <svg width="14" height="14" viewBox="0 0 14 14" fill="none">
                    <path d="M3 7h8M8 4l3 3-3 3" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
                  </svg>
                </a>
              </div>
            ))}
          </div>

          {/* OPEN APPLICATION BANNER */}
          <div className="open-app rv">
            <div>
              <span className="open-app-icon">💌</span>
              <div className="open-app-title">Don&apos;t see the right role?</div>
              <p className="open-app-desc">We&apos;re always looking for exceptional people. Send us an open application and tell us what you&apos;re great at — we&apos;ll find a place for you.</p>
            </div>
            <a href="#contact" className="btn-orange">Send Open Application →</a>
          </div>
        </div>
      </section>

      {/* ── CONTACT / APPLY ── */}
      <section className="contact-sec" id="contact">
        <div className="contact-mesh" />
        <div className="contact-in">

          {/* LEFT */}
          <div>
            <div className="contact-eyebrow rv">
              <span className="lbl-dot" />Get In Touch
            </div>
            <h2 className="contact-title rv d1">We&apos;d Love to<br />Hear <span>From You</span></h2>
            <p className="contact-desc rv d2">
              Interested in joining us? Fill out the form and we&apos;ll get back to you within 48 hours. Attach your resume and tell us what excites you most about CSharpTek.
            </p>
            <div className="info-cards">
              <div className="info-card rv d3">
                <div className="info-icon">📧</div>
                <div>
                  <div className="info-label">Email</div>
                  <div className="info-value"><a href="mailto:careers@csharptek.com">careers@csharptek.com</a></div>
                  <div className="info-note">We reply within 48 hours</div>
                </div>
              </div>
              <div className="info-card rv d4">
                <div className="info-icon">📍</div>
                <div>
                  <div className="info-label">Offices</div>
                  <div className="info-value">India · UAE · USA</div>
                  <div className="info-note">100% remote-friendly roles</div>
                </div>
              </div>
              <div className="info-card rv d5">
                <div className="info-icon">💼</div>
                <div>
                  <div className="info-label">LinkedIn</div>
                  <div className="info-value"><a href="https://linkedin.com/company/csharptek" target="_blank" rel="noopener noreferrer">linkedin.com/company/csharptek</a></div>
                  <div className="info-note">Follow us for new openings</div>
                </div>
              </div>
            </div>
          </div>

          {/* RIGHT: FORM */}
          <div className="rv d3">
            <div className="form-wrap">
              {applied && (
                <div className="form-applied-badge">✦ Applying for: {applied}</div>
              )}
              <div className="form-title">Apply Now</div>
              <div className="form-sub">{applied ? 'Fill in the details below and we\'ll be in touch.' : "Tell us about yourself — we\'d love to hear from you."}</div>
              <div className="form-row form-spacer">
                <div className="fg">
                  <label className="fl">Full Name</label>
                  <input className="fi" placeholder="John Doe" />
                </div>
                <div className="fg">
                  <label className="fl">Email</label>
                  <input className="fi" type="email" placeholder="john@email.com" />
                </div>
              </div>
              <div className="form-row form-spacer">
                <div className="fg">
                  <label className="fl">Phone</label>
                  <input className="fi" type="tel" placeholder="+91 99999 00000" />
                </div>
                <div className="fg">
                  <label className="fl">Role Applying For</label>
                  <select className="fi fi-sel" value={applied || ''} onChange={e => setApplied(e.target.value || null)}>
                    <option value="">Select a position...</option>
                    <option>Open Application</option>
                    {JOBS.map(j => <option key={j.id}>{j.title}</option>)}
                  </select>
                </div>
              </div>
              <div className="fg">
                <label className="fl">Portfolio / LinkedIn / GitHub URL</label>
                <input className="fi" placeholder="https://..." />
              </div>
              <div className="fg">
                <label className="fl">Tell Us About Yourself</label>
                <textarea className="fi fi-ta" placeholder="Why CSharpTek? What are you most proud of professionally?" />
              </div>
              <button className="form-submit">Submit Application →</button>
              <p className="form-note">🔒 Your details are private and never shared with third parties.</p>
            </div>
          </div>

        </div>
      </section>

      <ScrollToTop />
    </Layout>
  )
}
