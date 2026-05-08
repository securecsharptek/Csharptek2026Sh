import Head from 'next/head'
import Link from 'next/link'
import { useState, useEffect } from 'react'
import dynamic from 'next/dynamic'
import Layout from '../../components/Layout'
import { BLOG_POSTS, BLOG_CATEGORIES } from '../../data/blog'
const ScrollToTop = dynamic(() => import('../../components/ScrollToTop'), { ssr: false })

const STYLES = `
  *{box-sizing:border-box;margin:0;padding:0;}
  body{font-family:'Mulish',-apple-system,sans-serif;background:#0A1628;overflow-x:hidden;}
  a{text-decoration:none;}
  .rv{opacity:0;transform:translateY(22px);transition:opacity .6s ease,transform .6s ease;}
  .rv.on{opacity:1;transform:translateY(0);}
  .d1{transition-delay:.06s;}.d2{transition-delay:.13s;}.d3{transition-delay:.20s;}
  .d4{transition-delay:.27s;}.d5{transition-delay:.34s;}.d6{transition-delay:.41s;}

  @keyframes orbFloat{0%,100%{transform:translateY(0) scale(1)}50%{transform:translateY(-28px) scale(1.04)}}
  @keyframes shimmer{0%{background-position:-200% center}100%{background-position:200% center}}
  @keyframes pulseGlow{0%,100%{box-shadow:0 0 0 0 rgba(255,107,43,0)}50%{box-shadow:0 0 0 8px rgba(255,107,43,.12)}}
  @keyframes borderSpin{0%{background-position:0% 50%}50%{background-position:100% 50%}100%{background-position:0% 50%}}
  @keyframes float{0%,100%{transform:translateY(0)}50%{transform:translateY(-8px)}}

  /* ── HERO ── */
  .hero{position:relative;background:#0A1628;padding:108px 0 0;overflow:hidden;}
  .hero-mesh{position:absolute;inset:0;background:radial-gradient(ellipse 80% 60% at 50% 0%,rgba(21,101,168,.22) 0%,transparent 70%);pointer-events:none;}
  .orb-a{position:absolute;top:-100px;left:-120px;width:580px;height:580px;border-radius:50%;background:radial-gradient(circle,rgba(21,101,168,.18) 0%,transparent 68%);animation:orbFloat 10s ease-in-out infinite;pointer-events:none;}
  .orb-b{position:absolute;top:60px;right:-140px;width:460px;height:460px;border-radius:50%;background:radial-gradient(circle,rgba(255,107,43,.09) 0%,transparent 68%);animation:orbFloat 13s ease-in-out infinite reverse;pointer-events:none;}
  .orb-c{position:absolute;bottom:-60px;left:30%;width:340px;height:340px;border-radius:50%;background:radial-gradient(circle,rgba(46,158,214,.08) 0%,transparent 68%);animation:orbFloat 8s ease-in-out infinite 2s;pointer-events:none;}
  .hero-in{max-width:1200px;margin:0 auto;padding:0 28px;position:relative;z-index:2;}

  /* eyebrow pill */
  .eyebrow{display:inline-flex;align-items:center;gap:10px;background:rgba(46,158,214,.06);border:1px solid rgba(46,158,214,.22);border-radius:100px;padding:8px 20px;font-size:11px;font-weight:700;letter-spacing:.14em;text-transform:uppercase;color:#7EC8E3;margin-bottom:26px;}
  .eyebrow-dot{width:7px;height:7px;border-radius:50%;background:#FF6B2B;animation:pulseGlow 2.4s ease-in-out infinite;}

  .hero-title{font-family:'Plus Jakarta Sans',sans-serif;font-size:clamp(40px,6vw,72px);font-weight:800;color:#fff;line-height:1.05;letter-spacing:-.03em;margin-bottom:20px;}
  .hero-title .grad{background:linear-gradient(90deg,#FF6B2B,#ff9a5c,#2E9ED6,#7EC8E3);background-size:300% auto;-webkit-background-clip:text;background-clip:text;-webkit-text-fill-color:transparent;animation:shimmer 4s linear infinite;}
  .hero-sub{font-size:17px;color:rgba(255,255,255,.5);line-height:1.78;max-width:540px;margin-bottom:36px;}
  .hero-meta{display:flex;align-items:center;gap:20px;flex-wrap:wrap;}
  .hero-stat{display:flex;align-items:center;gap:8px;font-size:13px;color:rgba(255,255,255,.4);font-weight:600;}
  .hero-stat-n{font-family:'Plus Jakarta Sans',sans-serif;font-size:22px;font-weight:800;color:#FF6B2B;}
  .hero-stat-sep{width:1px;height:28px;background:rgba(46,158,214,.18);}

  /* ── FEATURED HERO POST ── */
  .feat-wrap{margin-top:56px;position:relative;}
  .feat-post{display:grid;grid-template-columns:1fr 1fr;border-radius:24px;overflow:hidden;border:1px solid rgba(46,158,214,.16);transition:border-color .3s;}
  .feat-post:hover{border-color:rgba(46,158,214,.38);}
  .feat-visual{position:relative;min-height:420px;display:flex;align-items:center;justify-content:center;overflow:hidden;}
  .feat-visual-emoji{font-size:100px;animation:float 4s ease-in-out infinite;z-index:1;filter:drop-shadow(0 20px 40px rgba(0,0,0,.4));}
  .feat-visual-grid{position:absolute;inset:0;background-image:linear-gradient(rgba(46,158,214,.06) 1px,transparent 1px),linear-gradient(90deg,rgba(46,158,214,.06) 1px,transparent 1px);background-size:32px 32px;}
  .feat-visual-glow{position:absolute;inset:0;background:radial-gradient(circle at 50% 50%,rgba(0,0,0,.2) 0%,rgba(0,0,0,.5) 100%);}
  .feat-badge-wrap{position:absolute;top:20px;left:20px;display:flex;gap:8px;flex-wrap:wrap;}
  .feat-cat-pill{font-size:10px;font-weight:700;padding:5px 13px;border-radius:100px;letter-spacing:.06em;text-transform:uppercase;}
  .feat-hot-pill{font-size:10px;font-weight:800;padding:5px 13px;border-radius:100px;background:rgba(255,107,43,.9);color:#fff;letter-spacing:.06em;text-transform:uppercase;}
  .feat-content{background:#0D2B45;padding:48px 44px;display:flex;flex-direction:column;justify-content:center;}
  .feat-kicker{font-size:11px;font-weight:700;letter-spacing:.14em;text-transform:uppercase;color:#FF6B2B;margin-bottom:14px;}
  .feat-title{font-family:'Plus Jakarta Sans',sans-serif;font-size:clamp(22px,2.8vw,32px);font-weight:800;color:#fff;line-height:1.18;letter-spacing:-.02em;margin-bottom:14px;}
  .feat-title a{color:inherit;transition:color .2s;}
  .feat-title a:hover{color:#7EC8E3;}
  .feat-excerpt{font-size:15px;color:rgba(255,255,255,.5);line-height:1.78;margin-bottom:24px;}
  .feat-tags{display:flex;flex-wrap:wrap;gap:7px;margin-bottom:28px;}
  .ftag{font-size:10px;font-weight:700;color:#7EC8E3;background:rgba(46,158,214,.1);border:1px solid rgba(46,158,214,.18);border-radius:5px;padding:3px 10px;}
  .feat-footer{display:flex;align-items:center;justify-content:space-between;flex-wrap:wrap;gap:12px;}
  .feat-author{display:flex;align-items:center;gap:10px;}
  .feat-author-av{width:36px;height:36px;border-radius:50%;background:linear-gradient(135deg,#1565A8,#2E9ED6);display:flex;align-items:center;justify-content:center;font-size:15px;}
  .feat-author-name{font-size:13px;font-weight:700;color:#fff;}
  .feat-author-role{font-size:11px;color:rgba(255,255,255,.35);}
  .feat-cta{display:inline-flex;align-items:center;gap:8px;background:#FF6B2B;color:#fff;padding:12px 24px;border-radius:10px;font-size:13px;font-weight:700;transition:all .2s;}
  .feat-cta:hover{background:#e55a1f;transform:translateY(-2px);box-shadow:0 8px 28px rgba(255,107,43,.38);}

  /* ── MAIN BODY ── */
  .blog-body{background:#0A1628;padding:0 0 100px;}
  .blog-body-in{max-width:1200px;margin:0 auto;padding:0 28px;display:grid;grid-template-columns:1fr 320px;gap:44px;align-items:start;}

  /* section title row */
  .sec-row{display:flex;align-items:center;justify-content:space-between;padding:60px 0 28px;}
  .sec-lbl{display:inline-flex;align-items:center;gap:8px;font-size:11px;font-weight:700;letter-spacing:.14em;text-transform:uppercase;color:#7EC8E3;margin-bottom:6px;}
  .sec-lbl-dot{width:6px;height:6px;border-radius:50%;background:#FF6B2B;display:inline-block;}
  .sec-title{font-family:'Plus Jakarta Sans',sans-serif;font-size:clamp(22px,3vw,30px);font-weight:800;color:#fff;letter-spacing:-.02em;}

  /* ── POST CARDS (horizontal) ── */
  .post-list{display:flex;flex-direction:column;gap:22px;}
  .post-card{position:relative;background:#0D2B45;border:1px solid rgba(46,158,214,.13);border-radius:18px;overflow:hidden;display:grid;grid-template-columns:220px 1fr;transition:all .32s;}
  .post-card::before{content:'';position:absolute;inset:0;border-radius:18px;background:linear-gradient(135deg,rgba(21,101,168,.0),rgba(46,158,214,.0));transition:background .3s;pointer-events:none;}
  .post-card:hover{transform:translateY(-4px);box-shadow:0 22px 56px rgba(0,0,0,.5);border-color:rgba(46,158,214,.32);}
  .post-card:hover::before{background:linear-gradient(135deg,rgba(21,101,168,.05),rgba(46,158,214,.03));}
  .post-cover{position:relative;display:flex;align-items:center;justify-content:center;min-height:200px;}
  .post-emoji{font-size:52px;z-index:1;filter:drop-shadow(0 8px 20px rgba(0,0,0,.4));}
  .post-cover-grid{position:absolute;inset:0;background-image:linear-gradient(rgba(255,255,255,.03) 1px,transparent 1px),linear-gradient(90deg,rgba(255,255,255,.03) 1px,transparent 1px);background-size:24px 24px;}
  .post-date-stamp{position:absolute;bottom:0;left:0;background:linear-gradient(135deg,#FF6B2B,#ff8c54);color:#fff;padding:8px 12px;border-radius:0 10px 0 0;text-align:center;min-width:52px;}
  .post-date-day{font-family:'Plus Jakarta Sans',sans-serif;font-size:20px;font-weight:900;display:block;line-height:1;}
  .post-date-mon{font-size:9px;font-weight:700;letter-spacing:.1em;text-transform:uppercase;opacity:.85;}
  .post-cat-pill{position:absolute;top:12px;left:12px;font-size:9px;font-weight:700;padding:4px 10px;border-radius:100px;letter-spacing:.06em;text-transform:uppercase;}
  .post-read-pill{position:absolute;top:12px;right:12px;font-size:9px;font-weight:700;padding:4px 10px;border-radius:100px;background:rgba(0,0,0,.5);color:rgba(255,255,255,.65);backdrop-filter:blur(4px);}

  .post-content{padding:24px 26px;display:flex;flex-direction:column;justify-content:center;}
  .post-title{font-family:'Plus Jakarta Sans',sans-serif;font-size:17px;font-weight:800;color:#fff;line-height:1.3;margin-bottom:9px;letter-spacing:-.01em;}
  .post-title a{color:inherit;transition:color .22s;}
  .post-title a:hover{color:#7EC8E3;}
  .post-excerpt{font-size:13.5px;color:rgba(255,255,255,.45);line-height:1.72;margin-bottom:14px;display:-webkit-box;-webkit-line-clamp:2;-webkit-box-orient:vertical;overflow:hidden;}
  .post-tags{display:flex;flex-wrap:wrap;gap:5px;margin-bottom:16px;}
  .ptag{font-size:9px;font-weight:700;color:rgba(255,255,255,.38);background:rgba(255,255,255,.05);border:1px solid rgba(255,255,255,.09);border-radius:4px;padding:2px 8px;}
  .post-footer{display:flex;align-items:center;justify-content:space-between;}
  .post-author{display:flex;align-items:center;gap:6px;font-size:12px;color:rgba(255,255,255,.35);font-weight:600;}
  .post-author-dot{width:20px;height:20px;border-radius:50%;background:linear-gradient(135deg,#1565A8,#2E9ED6);display:flex;align-items:center;justify-content:center;font-size:9px;}
  .post-read-btn{display:inline-flex;align-items:center;gap:5px;font-size:12px;font-weight:800;color:#FF6B2B;transition:all .2s;letter-spacing:.02em;}
  .post-read-btn svg{transition:transform .2s;}
  .post-card:hover .post-read-btn{color:#ff9a5c;}
  .post-card:hover .post-read-btn svg{transform:translateX(4px);}

  /* ── SIDEBAR ── */
  .sidebar{display:flex;flex-direction:column;gap:20px;padding-top:60px;}

  /* sidebar box with glass effect */
  .sb{background:rgba(13,43,69,.7);border:1px solid rgba(46,158,214,.14);border-radius:18px;overflow:hidden;backdrop-filter:blur(12px);}
  .sb-hd{padding:16px 20px 14px;border-bottom:1px solid rgba(46,158,214,.1);display:flex;align-items:center;gap:9px;}
  .sb-hd-icon{width:28px;height:28px;border-radius:8px;background:rgba(255,107,43,.1);border:1px solid rgba(255,107,43,.2);display:flex;align-items:center;justify-content:center;font-size:12px;}
  .sb-hd-title{font-family:'Plus Jakarta Sans',sans-serif;font-size:14px;font-weight:800;color:#fff;}

  /* search box */
  .sb-search{padding:14px 16px;}
  .search-wrap{position:relative;}
  .search-input{width:100%;background:rgba(10,22,40,.6);border:1px solid rgba(46,158,214,.18);border-radius:10px;padding:11px 42px 11px 14px;font-size:13px;color:#fff;font-family:'Mulish',sans-serif;outline:none;transition:border-color .2s;}
  .search-input::placeholder{color:rgba(255,255,255,.25);}
  .search-input:focus{border-color:rgba(46,158,214,.45);}
  .search-icon{position:absolute;right:13px;top:50%;transform:translateY(-50%);font-size:14px;color:rgba(255,255,255,.3);}

  /* categories */
  .cat-list{padding:8px 0;}
  .cat-item{display:flex;align-items:center;gap:10px;padding:10px 18px;cursor:pointer;transition:all .2s;border-left:2px solid transparent;position:relative;}
  .cat-item:hover,.cat-item.act{background:rgba(21,101,168,.12);border-left-color:#FF6B2B;}
  .cat-icon{width:28px;height:28px;border-radius:7px;display:flex;align-items:center;justify-content:center;font-size:13px;flex-shrink:0;background:rgba(255,255,255,.05);transition:background .2s;}
  .cat-item:hover .cat-icon,.cat-item.act .cat-icon{background:rgba(255,107,43,.1);}
  .cat-name{flex:1;font-size:13px;color:rgba(255,255,255,.5);font-weight:600;transition:color .2s;}
  .cat-item:hover .cat-name,.cat-item.act .cat-name{color:#fff;}
  .cat-count{font-size:10px;font-weight:800;color:#FF6B2B;background:rgba(255,107,43,.1);border-radius:100px;padding:2px 7px;}

  /* recent posts */
  .recent-list{padding:6px 0;}
  .recent-item{display:flex;gap:11px;align-items:flex-start;padding:11px 16px;border-bottom:1px solid rgba(46,158,214,.07);transition:background .2s;cursor:pointer;}
  .recent-item:last-child{border-bottom:none;}
  .recent-item:hover{background:rgba(21,101,168,.08);}
  .recent-thumb{width:50px;height:50px;border-radius:10px;flex-shrink:0;display:flex;align-items:center;justify-content:center;font-size:20px;position:relative;overflow:hidden;}
  .recent-thumb::after{content:'';position:absolute;inset:0;background:rgba(0,0,0,.15);}
  .recent-title{font-size:12px;font-weight:700;color:rgba(255,255,255,.68);line-height:1.45;margin-bottom:5px;transition:color .2s;}
  .recent-item:hover .recent-title{color:#7EC8E3;}
  .recent-meta{display:flex;align-items:center;gap:6px;}
  .recent-date{font-size:10px;color:rgba(255,255,255,.28);font-weight:600;}
  .recent-read{font-size:10px;color:rgba(255,107,43,.7);font-weight:700;}

  /* newsletter box */
  .nl-body{padding:20px;}
  .nl-emoji{font-size:28px;margin-bottom:10px;display:block;}
  .nl-title{font-family:'Plus Jakarta Sans',sans-serif;font-size:16px;font-weight:800;color:#fff;margin-bottom:6px;}
  .nl-sub{font-size:12px;color:rgba(255,255,255,.42);line-height:1.6;margin-bottom:16px;}
  .nl-input{width:100%;background:rgba(10,22,40,.6);border:1px solid rgba(46,158,214,.18);border-radius:9px;padding:10px 14px;font-size:13px;color:#fff;font-family:'Mulish',sans-serif;outline:none;margin-bottom:10px;transition:border-color .2s;}
  .nl-input::placeholder{color:rgba(255,255,255,.22);}
  .nl-input:focus{border-color:rgba(46,158,214,.45);}
  .nl-btn{width:100%;background:linear-gradient(135deg,#FF6B2B,#ff8c54);color:#fff;border:none;border-radius:9px;padding:11px;font-size:13px;font-weight:700;font-family:'Mulish',sans-serif;cursor:pointer;transition:all .2s;letter-spacing:.02em;}
  .nl-btn:hover{transform:translateY(-1px);box-shadow:0 6px 20px rgba(255,107,43,.35);}

  /* tags cloud */
  .tag-cloud{padding:14px 16px;display:flex;flex-wrap:wrap;gap:7px;}
  .tc-tag{font-size:11px;font-weight:700;color:rgba(255,255,255,.45);background:rgba(255,255,255,.04);border:1px solid rgba(255,255,255,.09);border-radius:7px;padding:5px 12px;cursor:pointer;transition:all .2s;}
  .tc-tag:hover{color:#fff;background:rgba(21,101,168,.2);border-color:rgba(46,158,214,.3);}

  /* ── EMPTY ── */
  .empty{text-align:center;padding:60px 0;color:rgba(255,255,255,.25);font-size:15px;}

  /* ── CONTACT ── */
  .contact-sec{background:#0D2B45;padding:96px 0;position:relative;overflow:hidden;border-top:1px solid rgba(46,158,214,.1);}
  .contact-mesh{position:absolute;inset:0;background:radial-gradient(ellipse 70% 60% at 80% 50%,rgba(21,101,168,.12) 0%,transparent 70%);pointer-events:none;}
  .contact-in{max-width:1200px;margin:0 auto;padding:0 28px;display:grid;grid-template-columns:1fr 1fr;gap:64px;align-items:start;}
  .contact-left{}
  .contact-eyebrow{display:inline-flex;align-items:center;gap:8px;font-size:11px;font-weight:700;letter-spacing:.14em;text-transform:uppercase;color:#7EC8E3;margin-bottom:14px;}
  .contact-eyebrow-dot{width:6px;height:6px;border-radius:50%;background:#FF6B2B;display:inline-block;}
  .contact-title{font-family:'Plus Jakarta Sans',sans-serif;font-size:clamp(28px,3.5vw,44px);font-weight:800;color:#fff;line-height:1.1;letter-spacing:-.025em;margin-bottom:16px;}
  .contact-title span{background:linear-gradient(90deg,#FF6B2B,#ff9a5c);-webkit-background-clip:text;-webkit-text-fill-color:transparent;background-clip:text;}
  .contact-desc{font-size:16px;color:rgba(255,255,255,.48);line-height:1.78;margin-bottom:36px;}
  .contact-cards{display:flex;flex-direction:column;gap:14px;}
  .contact-card{display:flex;align-items:flex-start;gap:16px;background:rgba(10,22,40,.6);border:1px solid rgba(46,158,214,.14);border-radius:14px;padding:18px 20px;transition:all .28s;}
  .contact-card:hover{border-color:rgba(46,158,214,.32);background:rgba(10,22,40,.85);transform:translateX(4px);}
  .contact-card-icon{width:44px;height:44px;border-radius:11px;background:linear-gradient(135deg,rgba(255,107,43,.15),rgba(255,107,43,.06));border:1px solid rgba(255,107,43,.2);display:flex;align-items:center;justify-content:center;font-size:18px;flex-shrink:0;}
  .contact-card-label{font-size:11px;font-weight:700;letter-spacing:.1em;text-transform:uppercase;color:rgba(255,255,255,.3);margin-bottom:4px;}
  .contact-card-value{font-size:14px;font-weight:700;color:#fff;}
  .contact-card-value a{color:#fff;transition:color .2s;}
  .contact-card-value a:hover{color:#7EC8E3;}
  .contact-card-sub{font-size:12px;color:rgba(255,255,255,.35);margin-top:2px;}
  .contact-social{display:flex;gap:10px;margin-top:28px;}
  .soc-btn{width:40px;height:40px;border-radius:10px;background:rgba(255,255,255,.04);border:1px solid rgba(255,255,255,.09);display:flex;align-items:center;justify-content:center;font-size:16px;transition:all .2s;cursor:pointer;}
  .soc-btn:hover{background:rgba(255,107,43,.12);border-color:rgba(255,107,43,.3);transform:translateY(-2px);}
  .contact-right{}
  .contact-form{background:rgba(10,22,40,.7);border:1px solid rgba(46,158,214,.16);border-radius:20px;padding:36px 32px;backdrop-filter:blur(10px);}
  .form-title{font-family:'Plus Jakarta Sans',sans-serif;font-size:20px;font-weight:800;color:#fff;margin-bottom:6px;}
  .form-sub{font-size:13px;color:rgba(255,255,255,.38);margin-bottom:28px;}
  .form-row{display:grid;grid-template-columns:1fr 1fr;gap:14px;margin-bottom:14px;}
  .form-group{display:flex;flex-direction:column;gap:6px;margin-bottom:14px;}
  .form-group:last-of-type{margin-bottom:0;}
  .form-label{font-size:11px;font-weight:700;letter-spacing:.09em;text-transform:uppercase;color:rgba(255,255,255,.4);}
  .form-input{background:rgba(255,255,255,.04);border:1px solid rgba(46,158,214,.16);border-radius:10px;padding:12px 14px;font-size:14px;color:#fff;font-family:'Mulish',sans-serif;outline:none;transition:all .2s;width:100%;}
  .form-input::placeholder{color:rgba(255,255,255,.2);}
  .form-input:focus{border-color:rgba(46,158,214,.48);background:rgba(255,255,255,.06);box-shadow:0 0 0 3px rgba(46,158,214,.08);}
  .form-textarea{resize:vertical;min-height:120px;}
  .form-select{appearance:none;background-image:url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='12' height='8' viewBox='0 0 12 8'%3E%3Cpath d='M1 1l5 5 5-5' stroke='rgba(255,255,255,.3)' stroke-width='1.5' fill='none'/%3E%3C/svg%3E");background-repeat:no-repeat;background-position:right 14px center;padding-right:36px;cursor:pointer;}
  .form-submit{width:100%;background:linear-gradient(135deg,#FF6B2B,#ff8c54);color:#fff;border:none;border-radius:11px;padding:14px;font-size:15px;font-weight:700;font-family:'Mulish',sans-serif;cursor:pointer;transition:all .2s;letter-spacing:.02em;margin-top:20px;}
  .form-submit:hover{transform:translateY(-2px);box-shadow:0 10px 28px rgba(255,107,43,.4);}
  .form-note{font-size:11px;color:rgba(255,255,255,.25);text-align:center;margin-top:12px;}

  /* ── CTA ── */
  .blog-cta{position:relative;background:linear-gradient(135deg,#0A1628,#0D2B45);padding:96px 0;text-align:center;overflow:hidden;border-top:1px solid rgba(46,158,214,.1);}
  .cta-orb{position:absolute;top:50%;left:50%;transform:translate(-50%,-50%);width:600px;height:300px;background:radial-gradient(ellipse,rgba(21,101,168,.15) 0%,transparent 70%);pointer-events:none;}
  .blog-cta-in{max-width:660px;margin:0 auto;padding:0 28px;position:relative;z-index:1;}
  .lbl{display:inline-flex;align-items:center;gap:8px;font-size:11px;font-weight:700;letter-spacing:.14em;text-transform:uppercase;margin-bottom:12px;}
  .lbl-dot{width:6px;height:6px;border-radius:50%;background:#FF6B2B;display:inline-block;}
  .blog-cta h2{font-family:'Plus Jakarta Sans',sans-serif;font-size:clamp(28px,4vw,46px);font-weight:800;color:#fff;margin-bottom:16px;}
  .blog-cta h2 span{background:linear-gradient(90deg,#FF6B2B,#ff9a5c);-webkit-background-clip:text;-webkit-text-fill-color:transparent;background-clip:text;}
  .blog-cta p{font-size:16px;color:rgba(255,255,255,.48);line-height:1.75;margin-bottom:36px;}
  .cta-btns{display:flex;gap:14px;justify-content:center;flex-wrap:wrap;}
  .btn-p{display:inline-flex;align-items:center;gap:8px;background:linear-gradient(135deg,#FF6B2B,#ff8c54);color:#fff;padding:15px 34px;border-radius:12px;font-weight:700;font-size:15px;transition:all .2s;}
  .btn-p:hover{transform:translateY(-2px);box-shadow:0 10px 32px rgba(255,107,43,.4);}
  .btn-s{display:inline-flex;align-items:center;gap:8px;background:rgba(46,158,214,.07);color:#7EC8E3;padding:15px 34px;border-radius:12px;font-weight:700;font-size:15px;border:1.5px solid rgba(46,158,214,.28);transition:all .2s;}
  .btn-s:hover{background:rgba(46,158,214,.14);border-color:rgba(46,158,214,.5);transform:translateY(-2px);}

  @media(max-width:1024px){
    .blog-body-in{grid-template-columns:1fr 280px;}
    .post-card{grid-template-columns:180px 1fr;}
  }
  @media(max-width:860px){
    .feat-post{grid-template-columns:1fr;}
    .feat-visual{min-height:260px;}
    .blog-body-in{grid-template-columns:1fr;}
    .sidebar{padding-top:0;}
    .post-card{grid-template-columns:160px 1fr;}
    .contact-in{grid-template-columns:1fr;gap:40px;}
    .form-row{grid-template-columns:1fr;}
  }
  @media(max-width:600px){
    .post-card{grid-template-columns:1fr;grid-template-rows:auto 1fr;}
    .post-cover{min-height:180px;}
    .hero-meta{gap:14px;}
    .contact-form{padding:24px 20px;}
  }
`

const CAT_ICONS = {
  all: '🗂️',
  healthcare: '🏥',
  automation: '⚡',
  product: '🚀',
  engineering: '🔧',
}

function parseDateBadge(dateStr) {
  try {
    const d = new Date(dateStr)
    return { day: d.getDate().toString(), mon: d.toLocaleString('en-US', { month: 'short' }).toUpperCase() }
  } catch { return { day: '', mon: '' } }
}

export default function Blog() {
  const [filter, setFilter] = useState('all')
  const [search, setSearch] = useState('')

  useEffect(() => {
    const obs = new IntersectionObserver(es => {
      es.forEach(e => { if (e.isIntersecting) e.target.classList.add('on') })
    }, { threshold: 0.07 })
    document.querySelectorAll('.rv').forEach(el => obs.observe(el))
    return () => obs.disconnect()
  }, [filter])

  const allTags = [...new Set(BLOG_POSTS.flatMap(p => p.tags))].slice(0, 12)
  const counts = Object.fromEntries(BLOG_CATEGORIES.map(([v]) => [v, v === 'all' ? BLOG_POSTS.length : BLOG_POSTS.filter(p => p.category === v).length]))

  let visible = BLOG_POSTS.filter(p => filter === 'all' || p.category === filter)
  if (search.trim()) visible = visible.filter(p => p.title.toLowerCase().includes(search.toLowerCase()) || p.excerpt.toLowerCase().includes(search.toLowerCase()))

  const heroPost = BLOG_POSTS.find(p => p.featured) || BLOG_POSTS[0]
  const recent = BLOG_POSTS.slice(0, 4)

  return (
    <Layout>
      <Head>
        <title>Blog — AI, Healthcare &amp; Engineering Insights | CSharpTek</title>
        <meta name="description" content="Deep dives on AI engineering, HIPAA-compliant systems, healthcare automation, voice AI, and production AI products — by the CSharpTek team." />
        <style>{STYLES}</style>
      </Head>

      {/* ── HERO ── */}
      <section className="hero">
        <div className="hero-mesh" />
        <div className="orb-a" /><div className="orb-b" /><div className="orb-c" />
        <div className="hero-in">
          <div style={{ maxWidth: 720 }}>
            <div className="eyebrow rv">
              <span className="eyebrow-dot" />
              Engineering Insights &amp; Ideas
            </div>
            <h1 className="hero-title rv d1">
              Where <span className="grad">Great Ideas</span><br />Get Built
            </h1>
            <p className="hero-sub rv d2">
              Deep-dives on AI systems, healthcare automation, HIPAA architecture, and shipping production software — written by the engineers doing it.
            </p>
            <div className="hero-meta rv d3">
              <div className="hero-stat">
                <span className="hero-stat-n">{BLOG_POSTS.length}</span>
                <span>Articles</span>
              </div>
              <div className="hero-stat-sep" />
              <div className="hero-stat">
                <span className="hero-stat-n">5</span>
                <span>Topics</span>
              </div>
              <div className="hero-stat-sep" />
              <div className="hero-stat">
                <span className="hero-stat-n">6 min</span>
                <span>avg read</span>
              </div>
            </div>
          </div>

          {/* FEATURED HERO CARD */}
          <div className="feat-wrap rv d4">
            <div className="feat-post">
              <div className="feat-visual" style={{ background: heroPost.bg }}>
                <div className="feat-visual-grid" />
                <div className="feat-visual-glow" />
                <span className="feat-visual-emoji">{heroPost.emoji}</span>
                <div className="feat-badge-wrap">
                  <span className="feat-hot-pill">✦ Featured</span>
                  <span className="feat-cat-pill" style={{ color: heroPost.labelColor, background: heroPost.labelBg }}>{heroPost.label}</span>
                </div>
              </div>
              <div className="feat-content">
                <div className="feat-kicker">⏱ {heroPost.readTime} · {heroPost.date}</div>
                <h2 className="feat-title"><Link href={`/blog/${heroPost.slug}`}>{heroPost.title}</Link></h2>
                <p className="feat-excerpt">{heroPost.excerpt}</p>
                <div className="feat-tags">
                  {heroPost.tags.slice(0, 4).map(t => <span key={t} className="ftag">{t}</span>)}
                </div>
                <div className="feat-footer">
                  <div className="feat-author">
                    <div className="feat-author-av">✍️</div>
                    <div>
                      <div className="feat-author-name">{heroPost.author}</div>
                      <div className="feat-author-role">{heroPost.authorRole}</div>
                    </div>
                  </div>
                  <Link href={`/blog/${heroPost.slug}`} className="feat-cta">Read Article →</Link>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ── MAIN BODY ── */}
      <section className="blog-body">
        <div className="blog-body-in">

          {/* LEFT: POSTS */}
          <div>
            <div className="sec-row rv">
              <div>
                <div className="sec-lbl"><span className="sec-lbl-dot" />All Articles</div>
                <h2 className="sec-title">{filter === 'all' ? 'Latest Posts' : BLOG_CATEGORIES.find(([v]) => v === filter)?.[1]}</h2>
              </div>
              <span style={{ fontSize: 13, color: 'rgba(255,255,255,.3)', fontWeight: 600 }}>{visible.length} article{visible.length !== 1 ? 's' : ''}</span>
            </div>

            <div className="post-list">
              {visible.length === 0 ? (
                <div className="empty rv">No articles found.</div>
              ) : visible.map((p, i) => {
                const { day, mon } = parseDateBadge(p.date)
                return (
                  <div key={p.slug} className={`post-card rv d${Math.min(i + 1, 6)}`}>
                    <div className="post-cover" style={{ background: p.bg }}>
                      <div className="post-cover-grid" />
                      <span className="post-emoji">{p.emoji}</span>
                      <div className="post-date-stamp">
                        <span className="post-date-day">{day}</span>
                        <span className="post-date-mon">{mon}</span>
                      </div>
                      <span className="post-cat-pill" style={{ color: p.labelColor, background: p.labelBg }}>{p.label}</span>
                      <span className="post-read-pill">⏱ {p.readTime}</span>
                    </div>
                    <div className="post-content">
                      <h3 className="post-title"><Link href={`/blog/${p.slug}`}>{p.title}</Link></h3>
                      <p className="post-excerpt">{p.excerpt}</p>
                      <div className="post-tags">{p.tags.slice(0, 3).map(t => <span key={t} className="ptag">{t}</span>)}</div>
                      <div className="post-footer">
                        <div className="post-author">
                          <div className="post-author-dot">✍</div>
                          {p.author}
                        </div>
                        <Link href={`/blog/${p.slug}`} className="post-read-btn">
                          Read More
                          <svg width="14" height="14" viewBox="0 0 14 14" fill="none">
                            <path d="M3 7h8M8 4l3 3-3 3" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"/>
                          </svg>
                        </Link>
                      </div>
                    </div>
                  </div>
                )
              })}
            </div>
          </div>

          {/* RIGHT: SIDEBAR */}
          <aside className="sidebar">

            {/* SEARCH */}
            <div className="sb rv">
              <div className="sb-hd">
                <div className="sb-hd-icon">🔍</div>
                <span className="sb-hd-title">Search</span>
              </div>
              <div className="sb-search">
                <div className="search-wrap">
                  <input
                    className="search-input"
                    placeholder="Search articles..."
                    value={search}
                    onChange={e => setSearch(e.target.value)}
                  />
                  <span className="search-icon">🔍</span>
                </div>
              </div>
            </div>

            {/* CATEGORIES */}
            <div className="sb rv d1">
              <div className="sb-hd">
                <div className="sb-hd-icon">🗂</div>
                <span className="sb-hd-title">Categories</span>
              </div>
              <div className="cat-list">
                {BLOG_CATEGORIES.map(([v, l]) => (
                  <div key={v} className={`cat-item${filter === v ? ' act' : ''}`} onClick={() => setFilter(v)}>
                    <div className="cat-icon">{CAT_ICONS[v] || '📁'}</div>
                    <span className="cat-name">{l}</span>
                    <span className="cat-count">{counts[v]}</span>
                  </div>
                ))}
              </div>
            </div>

            {/* RECENT POSTS */}
            <div className="sb rv d2">
              <div className="sb-hd">
                <div className="sb-hd-icon">🕐</div>
                <span className="sb-hd-title">Recent Posts</span>
              </div>
              <div className="recent-list">
                {recent.map(p => (
                  <Link key={p.slug} href={`/blog/${p.slug}`} style={{ display: 'contents' }}>
                    <div className="recent-item">
                      <div className="recent-thumb" style={{ background: p.bg }}>{p.emoji}</div>
                      <div>
                        <div className="recent-title">{p.title}</div>
                        <div className="recent-meta">
                          <span className="recent-date">{p.date}</span>
                          <span style={{ color: 'rgba(255,255,255,.15)', fontSize: 10 }}>·</span>
                          <span className="recent-read">{p.readTime}</span>
                        </div>
                      </div>
                    </div>
                  </Link>
                ))}
              </div>
            </div>

            {/* NEWSLETTER */}
            <div className="sb rv d3" style={{ background: 'linear-gradient(135deg,rgba(13,43,69,.9),rgba(10,37,64,.95))' }}>
              <div className="sb-hd">
                <div className="sb-hd-icon">📬</div>
                <span className="sb-hd-title">Newsletter</span>
              </div>
              <div className="nl-body">
                <span className="nl-emoji">🚀</span>
                <div className="nl-title">Stay in the loop</div>
                <p className="nl-sub">Get the latest AI engineering insights delivered straight to your inbox. No spam, ever.</p>
                <input className="nl-input" placeholder="your@email.com" />
                <button className="nl-btn">Subscribe →</button>
              </div>
            </div>

            {/* TAGS CLOUD */}
            <div className="sb rv d4">
              <div className="sb-hd">
                <div className="sb-hd-icon">🏷</div>
                <span className="sb-hd-title">Popular Tags</span>
              </div>
              <div className="tag-cloud">
                {allTags.map(t => (
                  <span key={t} className="tc-tag" onClick={() => setSearch(t)}>{t}</span>
                ))}
              </div>
            </div>

          </aside>
        </div>
      </section>

      {/* ── CONTACT US ── */}
      <section className="contact-sec">
        <div className="contact-mesh" />
        <div className="contact-in">

          {/* LEFT: INFO */}
          <div className="contact-left rv">
            <div className="contact-eyebrow">
              <span className="contact-eyebrow-dot" />
              Get In Touch
            </div>
            <h2 className="contact-title">Let&apos;s Build Something<br /><span>Together</span></h2>
            <p className="contact-desc">
              Have a project in mind? Want to explore what AI can do for your business? Drop us a message and we&apos;ll get back to you within 24 hours.
            </p>
            <div className="contact-cards">
              <div className="contact-card rv d1">
                <div className="contact-card-icon">📧</div>
                <div>
                  <div className="contact-card-label">Email Us</div>
                  <div className="contact-card-value"><a href="mailto:hello@csharptek.com">hello@csharptek.com</a></div>
                  <div className="contact-card-sub">We reply within 24 hours</div>
                </div>
              </div>
              <div className="contact-card rv d2">
                <div className="contact-card-icon">📞</div>
                <div>
                  <div className="contact-card-label">Call Us</div>
                  <div className="contact-card-value"><a href="tel:+919334640668">+91 93346 40668</a></div>
                  <div className="contact-card-sub">Mon–Fri, 9am–6pm IST</div>
                </div>
              </div>
              <div className="contact-card rv d3">
                <div className="contact-card-icon">📅</div>
                <div>
                  <div className="contact-card-label">Book a Call</div>
                  <div className="contact-card-value"><a href="/contact">Free 30-min Discovery Call</a></div>
                  <div className="contact-card-sub">No obligation, no pitch deck</div>
                </div>
              </div>
              <div className="contact-card rv d4">
                <div className="contact-card-icon">📍</div>
                <div>
                  <div className="contact-card-label">Location</div>
                  <div className="contact-card-value">India · USA · UAE</div>
                  <div className="contact-card-sub">Serving clients globally</div>
                </div>
              </div>
            </div>
            <div className="contact-social">
              {[['💼','https://linkedin.com'],['🐙','https://github.com'],['🐦','https://twitter.com'],['▶️','https://youtube.com']].map(([icon, href]) => (
                <a key={icon} href={href} className="soc-btn" target="_blank" rel="noopener noreferrer">{icon}</a>
              ))}
            </div>
          </div>

          {/* RIGHT: FORM */}
          <div className="contact-right rv d2">
            <div className="contact-form">
              <div className="form-title">Send Us a Message</div>
              <div className="form-sub">Fill in the details and we&apos;ll be in touch shortly.</div>
              <div className="form-row">
                <div className="form-group">
                  <label className="form-label">First Name</label>
                  <input className="form-input" placeholder="John" />
                </div>
                <div className="form-group">
                  <label className="form-label">Last Name</label>
                  <input className="form-input" placeholder="Doe" />
                </div>
              </div>
              <div className="form-row">
                <div className="form-group">
                  <label className="form-label">Email</label>
                  <input className="form-input" type="email" placeholder="john@company.com" />
                </div>
                <div className="form-group">
                  <label className="form-label">Phone</label>
                  <input className="form-input" type="tel" placeholder="+1 234 567 8900" />
                </div>
              </div>
              <div className="form-group">
                <label className="form-label">What are you building?</label>
                <select className="form-input form-select">
                  <option value="" style={{background:'#0A1628'}}>Select a service...</option>
                  <option style={{background:'#0A1628'}}>AI Integration</option>
                  <option style={{background:'#0A1628'}}>AI Voice / Receptionist</option>
                  <option style={{background:'#0A1628'}}>Healthcare AI (HIPAA)</option>
                  <option style={{background:'#0A1628'}}>Web &amp; Mobile App</option>
                  <option style={{background:'#0A1628'}}>MVP / Rapid Development</option>
                  <option style={{background:'#0A1628'}}>Cloud &amp; DevOps</option>
                  <option style={{background:'#0A1628'}}>Other</option>
                </select>
              </div>
              <div className="form-group">
                <label className="form-label">Message</label>
                <textarea className="form-input form-textarea" placeholder="Tell us about your project, timeline, and goals..."></textarea>
              </div>
              <button className="form-submit">Send Message →</button>
              <p className="form-note">🔒 Your information is kept private and never shared.</p>
            </div>
          </div>

        </div>
      </section>

      {/* ── CTA ── */}
      <section className="blog-cta">
        <div className="cta-orb" />
        <div className="blog-cta-in rv">
          <div className="lbl" style={{ color: '#7EC8E3', justifyContent: 'center' }}>
            <span className="lbl-dot" />Work With Us
          </div>
          <h2>Ready to Build<br />Something <span>Real?</span></h2>
          <p>We design and ship production-grade AI and software systems. Free discovery call — no obligation, no pitch deck.</p>
          <div className="cta-btns">
            <Link href="/services" className="btn-p">Explore Services →</Link>
            <Link href="/portfolio" className="btn-s">View Case Studies</Link>
          </div>
        </div>
      </section>

      <ScrollToTop />
    </Layout>
  )
}
