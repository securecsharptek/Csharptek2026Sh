import Head from 'next/head'
import Link from 'next/link'
import { useEffect } from 'react'
import dynamic from 'next/dynamic'
import Layout from '../../components/Layout'
import { BLOG_POSTS } from '../../data/blog'
const ScrollToTop = dynamic(() => import('../../components/ScrollToTop'), { ssr: false })

const STYLES = `
  *{box-sizing:border-box;margin:0;padding:0;}
  body{font-family:'Mulish',-apple-system,sans-serif;color:#0A1628;background:#0A1628;}
  a{text-decoration:none;}
  .rv{opacity:1;transform:translateY(18px);transition:transform .55s ease;}
  .rv.on{transform:translateY(0);}
  .d1{transition-delay:.07s;}.d2{transition-delay:.14s;}.d3{transition-delay:.21s;}
  @keyframes orbFloat{0%,100%{transform:translateY(0)}50%{transform:translateY(-20px)}}
  @keyframes shimmer{0%{background-position:-200% center}100%{background-position:200% center}}

  /* HERO */
  .post-hero{position:relative;padding:110px 0 0;overflow:hidden;}
  .orb1{position:absolute;top:-120px;left:-160px;width:500px;height:500px;border-radius:50%;background:radial-gradient(circle,rgba(21,101,168,.18) 0%,transparent 70%);pointer-events:none;animation:orbFloat 9s ease-in-out infinite;}
  .post-hero-in{max-width:820px;margin:0 auto;padding:0 28px 0;position:relative;z-index:1;}
  .back{display:inline-flex;align-items:center;gap:6px;font-size:13px;font-weight:700;color:rgba(255,255,255,.4);margin-bottom:28px;transition:color .2s;}
  .back:hover{color:#7EC8E3;}
  .post-cover{height:320px;display:flex;align-items:center;justify-content:center;border-radius:20px;margin-top:40px;position:relative;overflow:hidden;}
  .post-cover-emoji{font-size:80px;z-index:1;}
  .post-label-badge{position:absolute;top:20px;left:20px;font-size:11px;font-weight:700;padding:5px 14px;border-radius:100px;letter-spacing:.06em;text-transform:uppercase;}
  .post-read-badge{position:absolute;top:20px;right:20px;font-size:11px;font-weight:600;padding:5px 12px;border-radius:100px;background:rgba(0,0,0,.4);color:rgba(255,255,255,.7);}

  /* META BAR */
  .meta-bar{background:#0D2B45;border-bottom:1px solid rgba(46,158,214,.1);padding:20px 0;}
  .meta-bar-in{max-width:820px;margin:0 auto;padding:0 28px;display:flex;align-items:center;gap:24px;flex-wrap:wrap;}
  .meta-item{display:flex;align-items:center;gap:7px;font-size:13px;color:rgba(255,255,255,.45);font-weight:600;}
  .meta-icon{font-size:14px;}
  .meta-tags{display:flex;gap:6px;flex-wrap:wrap;margin-left:auto;}
  .mtag{font-size:10px;font-weight:700;color:#7EC8E3;background:rgba(46,158,214,.1);border:1px solid rgba(46,158,214,.15);border-radius:5px;padding:3px 9px;}

  /* ARTICLE BODY */
  .post-body{background:#0D2B45;padding:0 0 80px;}
  .post-body-in{max-width:820px;margin:0 auto;padding:0 28px;}
  .post-title{font-family:'Plus Jakarta Sans',sans-serif;font-size:clamp(28px,4.5vw,46px);font-weight:800;color:#fff;line-height:1.12;letter-spacing:-.025em;padding:52px 0 28px;}
  .post-excerpt{font-size:18px;color:rgba(255,255,255,.5);line-height:1.75;padding-bottom:40px;border-bottom:1px solid rgba(46,158,214,.12);margin-bottom:40px;}
  .post-section{margin-bottom:44px;}
  .post-section h2{font-family:'Plus Jakarta Sans',sans-serif;font-size:clamp(20px,2.5vw,26px);font-weight:800;color:#fff;letter-spacing:-.02em;margin-bottom:18px;line-height:1.2;}
  .post-section p{font-size:15px;color:rgba(255,255,255,.58);line-height:1.85;white-space:pre-line;}
  .post-section p strong{color:rgba(255,255,255,.82);font-weight:700;}
  .post-section p code{font-family:'Courier New',monospace;font-size:13px;background:rgba(46,158,214,.1);border:1px solid rgba(46,158,214,.2);border-radius:4px;padding:1px 6px;color:#7EC8E3;}
  .post-section pre{background:rgba(10,22,40,.8);border:1px solid rgba(46,158,214,.15);border-radius:12px;padding:20px 22px;margin:14px 0;overflow-x:auto;}
  .post-section pre code{background:none;border:none;padding:0;font-size:13px;color:#7EC8E3;line-height:1.7;}
  .post-divider{height:1px;background:rgba(46,158,214,.1);margin:48px 0;}

  /* AUTHOR BOX */
  .author-box{background:rgba(21,101,168,.07);border:1px solid rgba(46,158,214,.15);border-radius:16px;padding:24px 28px;display:flex;align-items:center;gap:18px;margin-top:52px;}
  .author-avatar{width:52px;height:52px;border-radius:50%;background:linear-gradient(135deg,#1565A8,#2E9ED6);display:flex;align-items:center;justify-content:center;font-size:22px;flex-shrink:0;}
  .author-name{font-family:'Plus Jakarta Sans',sans-serif;font-size:15px;font-weight:800;color:#fff;margin-bottom:3px;}
  .author-role{font-size:12px;color:rgba(255,255,255,.4);font-weight:600;}

  /* RELATED */
  .related{background:#0A1628;padding:72px 0 96px;}
  .related-in{max-width:1200px;margin:0 auto;padding:0 28px;}
  .related-hd{margin-bottom:36px;}
  .lbl{display:inline-flex;align-items:center;gap:8px;font-size:11px;font-weight:700;letter-spacing:.14em;text-transform:uppercase;margin-bottom:10px;}
  .lbl-dot{width:6px;height:6px;border-radius:50%;background:#FF6B2B;display:inline-block;flex-shrink:0;}
  .related-sec-t{font-family:'Plus Jakarta Sans',sans-serif;font-size:clamp(22px,3vw,32px);font-weight:800;color:#fff;letter-spacing:-.02em;}
  .related-grid{display:grid;grid-template-columns:repeat(3,1fr);gap:22px;}
  .rel-card{background:#0D2B45;border:1px solid rgba(46,158,214,.15);border-radius:16px;overflow:hidden;transition:all .3s;display:flex;flex-direction:column;}
  .rel-card:hover{transform:translateY(-5px);box-shadow:0 18px 44px rgba(0,0,0,.35);border-color:rgba(46,158,214,.3);}
  .rel-cover{height:130px;display:flex;align-items:center;justify-content:center;position:relative;}
  .rel-emoji{font-size:38px;z-index:1;}
  .rel-badge{position:absolute;top:12px;left:12px;font-size:10px;font-weight:700;padding:3px 10px;border-radius:100px;letter-spacing:.06em;text-transform:uppercase;}
  .rel-body{padding:20px;flex:1;display:flex;flex-direction:column;}
  .rel-date{font-size:11px;color:rgba(255,255,255,.3);font-weight:600;margin-bottom:8px;}
  .rel-t{font-family:'Plus Jakarta Sans',sans-serif;font-size:16px;font-weight:800;color:#fff;line-height:1.3;margin-bottom:8px;}
  .rel-d{font-size:12px;color:rgba(255,255,255,.42);line-height:1.65;flex:1;margin-bottom:14px;}
  .rel-link{font-size:12px;font-weight:700;color:#2E9ED6;transition:color .2s;}
  .rel-link:hover{color:#FF6B2B;}

  /* CTA */
  .post-cta{background:#0D2B45;padding:80px 0;text-align:center;border-top:1px solid rgba(46,158,214,.1);}
  .post-cta-in{max-width:640px;margin:0 auto;padding:0 28px;}
  .post-cta h2{font-family:'Plus Jakarta Sans',sans-serif;font-size:clamp(24px,3.5vw,40px);font-weight:800;color:#fff;margin-bottom:14px;}
  .post-cta h2 span{color:#FF6B2B;}
  .post-cta p{font-size:15px;color:rgba(255,255,255,.5);line-height:1.72;margin-bottom:32px;}
  .btn-p{display:inline-block;background:#FF6B2B;color:#fff;padding:14px 30px;border-radius:10px;font-weight:700;font-size:14px;transition:all .2s;}
  .btn-p:hover{background:#e55a1f;transform:translateY(-2px);}
  .btn-s{display:inline-block;background:transparent;color:#7EC8E3;padding:14px 30px;border-radius:10px;font-weight:600;font-size:14px;border:1.5px solid rgba(46,158,214,.35);transition:all .2s;margin-left:10px;}
  .btn-s:hover{border-color:#7EC8E3;transform:translateY(-2px);}

  @media(max-width:900px){
    .related-grid{grid-template-columns:1fr 1fr;}
    .meta-tags{margin-left:0;width:100%;}
  }
  @media(max-width:600px){
    .related-grid{grid-template-columns:1fr;}
    .btn-s{margin-left:0;margin-top:10px;}
    .post-cover{height:220px;}
    .author-box{flex-direction:column;text-align:center;}
  }
`

export default function BlogPost({ post, related }) {
  useEffect(() => {
    const els = document.querySelectorAll('.rv')
    const obs = new IntersectionObserver(es => {
      es.forEach(e => { if (e.isIntersecting) e.target.classList.add('on') })
    }, { threshold: 0.05 })
    els.forEach(el => obs.observe(el))
    return () => obs.disconnect()
  }, [])

  if (!post) return null

  // Render paragraph text, supporting **bold**, `code`, and code blocks
  function renderBody(text) {
    // Handle fenced code blocks
    const codeBlockRegex = /```[\s\S]*?```/g
    const parts = text.split(codeBlockRegex)
    const codeBlocks = text.match(codeBlockRegex) || []

    const result = []
    parts.forEach((part, idx) => {
      // Split by paragraphs
      const paras = part.split(/\n\n+/)
      paras.forEach((para, pIdx) => {
        if (!para.trim()) return
        // Inline bold and code
        const rendered = para
          .replace(/\*\*(.*?)\*\*/g, '<strong>$1</strong>')
          .replace(/`([^`]+)`/g, '<code>$1</code>')
          .replace(/\n/g, '<br/>')
        result.push(
          <p key={`p-${idx}-${pIdx}`} dangerouslySetInnerHTML={{ __html: rendered }} style={{ marginBottom: 14 }} />
        )
      })
      if (codeBlocks[idx]) {
        const code = codeBlocks[idx].replace(/^```[^\n]*\n?/, '').replace(/```$/, '')
        result.push(
          <pre key={`cb-${idx}`}><code>{code}</code></pre>
        )
      }
    })
    return result
  }

  return (
    <Layout>
      <Head>
        <title>{post.title} — CSharpTek Blog</title>
        <meta name="description" content={post.excerpt} />
        <style>{STYLES}</style>
      </Head>

      {/* HERO */}
      <section className="post-hero" style={{ background: 'linear-gradient(155deg,#0A1628 0%,#0D2B45 70%,#091422 100%)' }}>
        <div className="orb1" />
        <div className="post-hero-in rv">
          <Link href="/blog" className="back">← Back to Blog</Link>
          <div
            className="post-cover"
            style={{ background: post.bg }}
          >
            <span className="post-cover-emoji">{post.emoji}</span>
            <span className="post-label-badge" style={{ color: post.labelColor, background: post.labelBg }}>{post.label}</span>
            <span className="post-read-badge">{post.readTime}</span>
          </div>
        </div>
      </section>

      {/* META BAR */}
      <div className="meta-bar">
        <div className="meta-bar-in">
          <div className="meta-item">
            <span className="meta-icon">📅</span>
            {post.date}
          </div>
          <div className="meta-item">
            <span className="meta-icon">✍️</span>
            {post.author}
          </div>
          <div className="meta-item">
            <span className="meta-icon">⏱️</span>
            {post.readTime}
          </div>
          <div className="meta-tags">
            {post.tags.map(t => <span key={t} className="mtag">{t}</span>)}
          </div>
        </div>
      </div>

      {/* ARTICLE */}
      <article className="post-body">
        <div className="post-body-in">
          <h1 className="post-title rv">{post.title}</h1>
          <p className="post-excerpt rv">{post.excerpt}</p>

          {post.sections.map((sec, i) => (
            <div key={i} className={`post-section rv d${Math.min(i + 1, 3)}`}>
              <h2>{sec.heading}</h2>
              <div>{renderBody(sec.body)}</div>
              {i < post.sections.length - 1 && <div className="post-divider" />}
            </div>
          ))}

          {/* AUTHOR */}
          <div className="author-box rv">
            <div className="author-avatar">✍️</div>
            <div>
              <div className="author-name">{post.author}</div>
              <div className="author-role">{post.authorRole} · CSharpTek</div>
            </div>
          </div>
        </div>
      </article>

      {/* RELATED POSTS */}
      {related.length > 0 && (
        <section className="related">
          <div className="related-in">
            <div className="related-hd rv">
              <div className="lbl" style={{ color: '#7EC8E3' }}>
                <span className="lbl-dot" />More Articles
              </div>
              <h2 className="related-sec-t">Keep Reading</h2>
            </div>
            <div className="related-grid">
              {related.map((p, i) => (
                <Link key={p.slug} href={`/blog/${p.slug}`} style={{ display: 'contents' }}>
                  <div className={`rel-card rv d${i + 1}`}>
                    <div className="rel-cover" style={{ background: p.bg }}>
                      <span className="rel-emoji">{p.emoji}</span>
                      <span className="rel-badge" style={{ color: p.labelColor, background: p.labelBg }}>{p.label}</span>
                    </div>
                    <div className="rel-body">
                      <div className="rel-date">{p.date} · {p.readTime}</div>
                      <h3 className="rel-t">{p.title}</h3>
                      <p className="rel-d">{p.excerpt}</p>
                      <span className="rel-link">Read article →</span>
                    </div>
                  </div>
                </Link>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* CTA */}
      <section className="post-cta">
        <div className="post-cta-in rv">
          <div className="lbl" style={{ color: '#7EC8E3', justifyContent: 'center' }}>
            <span className="lbl-dot" />Work With Us
          </div>
          <h2>Ready to Build Something <span>Real?</span></h2>
          <p>We design and ship production-grade AI and software systems. Free discovery call — no obligation.</p>
          <div style={{ display: 'flex', gap: 10, justifyContent: 'center', flexWrap: 'wrap' }}>
            <Link href="/services" className="btn-p">Explore Services →</Link>
            <Link href="/portfolio" className="btn-s">View Case Studies</Link>
          </div>
        </div>
      </section>

      <ScrollToTop />
    </Layout>
  )
}

export async function getStaticPaths() {
  return {
    paths: BLOG_POSTS.map(p => ({ params: { slug: p.slug } })),
    fallback: false,
  }
}

export async function getStaticProps({ params }) {
  const post = BLOG_POSTS.find(p => p.slug === params.slug) || null
  const related = post
    ? BLOG_POSTS.filter(p => post.relatedSlugs?.includes(p.slug)).slice(0, 3)
    : []
  return { props: { post, related } }
}
