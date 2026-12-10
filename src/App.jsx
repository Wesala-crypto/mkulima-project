
import { useEffect, useLayoutEffect, useRef, useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { useAuth } from './auth.jsx';
import CreatePost from './CreatePost.jsx';
import { createEngine } from './engine.js';
import { CATS, DATA, STEPS } from './data.js';

const API = 'http://localhost:5000/api/posts';

const RM = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
const cl = (v, a = 0, b = 1) => Math.min(b, Math.max(a, v));
const bg = c => `linear-gradient(135deg,${CATS[c].c},#fff 160%)`;

const EMOJIS = ['🌱', '🌾', '🥛', '🐔', '🧰'];

const mapPost = post => ({
  id: post._id,
  name: post.productName,
  cat: post.category,
  seller: post.seller?.farmName || post.seller?.fullName || 'Farmer',
  loc: post.county,
  img: post.imageUrl,
  e: EMOJIS[post.category] || '🌱',
  phone: post.seller?.phone,
  price: post.price,
  quantity: post.quantity,
  unit: post.unit,
  description: post.description,
  isReal: true
});

const Logo = ({ s = 30 }) => (
  <svg width={s} height={s} viewBox="0 0 48 48" aria-hidden="true">
    <circle cx="24" cy="24" r="22" fill="#173F2C" />
    <path
      d="M24 38V22M24 24c-7 0-10-5-10-10 7 0 10 3 10 10zM24 28c0-5 3-8 10-8 0 5-3 8-10 8z"
      fill="#82AD72"
      stroke="#82AD72"
      strokeWidth="1.5"
    />
  </svg>
);

const ICONS = [
  <path d="M12 21v-8M12 13c-4 0-6-3-6-6 4 0 6 2 6 6zM12 15c0-3 2-5 6-5 0 3-2 5-6 5z" />,
  <>
    <circle cx="11" cy="11" r="6" />
    <path d="M16 16l5 5" />
  </>,
  <path d="M4 5h16v11H9l-5 4z" />,
  <path d="M3 17l6-6 4 4 8-8M15 7h6v6" />
];

const SPR = [
  ['🍅', { left: '8%', top: '24%', fontSize: 46, '--r': '-15deg' }],
  ['🌽', { right: '10%', top: '22%', fontSize: 52, '--r': '18deg' }],
  ['🍃', { left: '14%', bottom: '20%', fontSize: 38, '--r': '10deg' }],
  ['🫘', { right: '16%', bottom: '24%', fontSize: 40, '--r': '-20deg' }],
  ['🌶️', { left: '30%', top: '14%', fontSize: 34, '--r': '25deg' }]
];

let introSeen = false;

function Intro({ onDone }) {
  const [lg, setLg] = useState(false);
  const [fade, setFade] = useState(false);
  const [gone, setGone] = useState(false);
  const iv = useRef();
  const fin = useRef();

  useEffect(() => {
    let t1, t2, done = false, started = false;

    const finish = () => {
      if (done) return;
      done = true;
      introSeen = true;
      clearTimeout(t1);
      clearTimeout(t2);

      try {
        iv.current.pause();
      } catch (e) {}

      setFade(true);
      setTimeout(() => setGone(true), 650);
      onDone();
    };

    const logo = () => {
      if (done) return;
      setLg(true);
      t2 = setTimeout(finish, 1800);
    };

    fin.current = finish;

    if (RM || introSeen) {
      t1 = setTimeout(finish, 0);
      return () => clearTimeout(t1);
    }

    const v = iv.current;

    v.addEventListener('playing', () => {
      started = true;
    });

    v.addEventListener('ended', logo);
    v.addEventListener('error', logo);

    const p = v.play();
    if (p && p.catch) p.catch(logo);

    t1 = setTimeout(() => {
      if (!started) logo();
    }, 1800);

    return () => {
      clearTimeout(t1);
      clearTimeout(t2);
    };
  }, []);

  return (
    <div id="intro" style={{ opacity: fade ? 0 : 1, display: gone ? 'none' : undefined }}>
      <video
        ref={iv}
        muted
        playsInline
        preload="auto"
        src="/assets/mkulima-intro.mp4"
        aria-hidden="true"
      />

      <button id="skip" onClick={() => fin.current && fin.current()}>
        Skip intro
      </button>

      <div className={'lg' + (lg ? ' on' : '')}>
        <Logo s="1.1em" />
        <b>Mkulima</b>
      </div>
    </div>
  );
}

/* Four full-width panels that slide sideways as the page scrolls down through a tall sticky section. */
function HowItWorks({ sref }) {
  const [step, setStep] = useState(0);
  const N = STEPS.length;
  const wrap = useRef();
  const frame = useRef();
  const track = useRef();

  useEffect(() => {
    const sync = () => {
      const w = wrap.current;
      const f = frame.current;
      const t = track.current;

      if (!w || !f || !t) return;

      const range = w.offsetHeight - innerHeight;
      const p = range > 0 ? cl(-w.getBoundingClientRect().top / range) : 0;

      t.style.transform = `translate3d(${-p * (N - 1) * f.clientWidth}px,0,0)`;

      const i = Math.round(p * (N - 1));
      setStep(s => s === i ? s : i);
    };

    sync();

    addEventListener('scroll', sync, { passive: true });
    addEventListener('resize', sync);

    return () => {
      removeEventListener('scroll', sync);
      removeEventListener('resize', sync);
    };
  }, [N]);

  const toStep = i => {
    const w = wrap.current;
    if (!w) return;

    const top = w.getBoundingClientRect().top + scrollY;

    scrollTo({
      top: top + i * innerHeight,
      behavior: RM ? 'auto' : 'smooth'
    });
  };

  return (
    <section
      id="how-it-works"
      ref={el => {
        wrap.current = el;
        if (sref) sref.current = el;
      }}
      className="hiw"
      style={{ height: `calc(var(--H, 100vh) * ${N})` }}
      aria-label="How Mkulima works"
    >
      <div className="hiw-sticky" ref={frame}>
        <div className="hiw-track" ref={track}>
          {STEPS.map((s, i) => (
            <div className="hp" key={i} aria-hidden={i !== step}>
              <div className="num disp" aria-hidden="true">0{i + 1}</div>
              <h2 className="disp">
                {s[0][0]}
                <br />
                {s[0][1]}
              </h2>
              <p>{s[1]}</p>
            </div>
          ))}
        </div>

        <div className="ics" role="group" aria-label="Steps">
          {STEPS.map((s, i) => (
            <button
              key={i}
              className={i === step ? 'on' : ''}
              aria-label={`Step ${i + 1}: ${s[0].join(' ')}`}
              onClick={() => toStep(i)}
            >
              <svg viewBox="0 0 24 24">{ICONS[i]}</svg>
            </button>
          ))}
        </div>
      </div>
    </section>
  );
}

export default function App() {
  const navigate = useNavigate();
  const { user, logout } = useAuth();

  const [entered, setEntered] = useState(false);
  const [sel, setSel] = useState(0);
  const [shown, setShown] = useState(0);
  const [out, setOut] = useState(false);
  const [act, setAct] = useState(0);

  const [auto, setAuto] = useState(!RM);
  const [flt, setFlt] = useState(-1);
  const [cart, setCart] = useState({});
  const [modal, setModal] = useState(null);
  const [msg, setMsg] = useState('');
  const [bump, setBump] = useState(false);

  // Real products fetched from the backend.
  const [realPosts, setRealPosts] = useState([]);

  // Controls the Create Product form.
  const [showPostForm, setShowPostForm] = useState(false);

  const eng = useRef();

  const R = {
    gl: useRef(),
    hero: useRef(),
    pin: useRef(),
    shop: useRef(),
    join: useRef(),
    stage: useRef(),
    rev: useRef(),
    grid: useRef(),
    cat: useRef(),
    ind: useRef(),
    cartB: useRef(),
    dlg: useRef()
  };

  const linkR = useRef([]);

  // Fetch real product listings from MongoDB through the backend API.
  useEffect(() => {
    const fetchPosts = async () => {
      try {
        const response = await fetch(API);
        const result = await response.json();

        if (!response.ok) {
          throw new Error(result.message || 'Unable to load products.');
        }

        setRealPosts((result.posts || []).map(mapPost));
      } catch (error) {
        console.error('Product loading error:', error);
      }
    };

    fetchPosts();
  }, []);

  // Combine real farmer listings with the existing demo products.
  const allListings = [...realPosts, ...DATA];

  useEffect(() => {
    const e = createEngine({
      canvas: R.gl.current,
      hero: R.hero.current,
      shop: R.shop.current,
      stage: R.stage.current,
      rev: R.rev.current,
      grid: R.grid.current,
      secs: [R.hero.current, R.pin.current, R.shop.current, R.join.current],
      cats: CATS.map(c => c.c),
      rm: RM,
      onSel: setSel,
      onNav: setAct
    });

    eng.current = e;

    return () => e.destroy();
  }, []);

  const onDone = () => {
    document.body.classList.remove('locked');
    setEntered(true);
    eng.current && eng.current.start();
  };

  useEffect(() => {
    if (shown === sel) return;

    if (RM) {
      setShown(sel);
      return;
    }

    setOut(true);

    const t = setTimeout(() => {
      setShown(sel);
      setOut(false);
    }, 230);

    return () => clearTimeout(t);
  }, [sel]);

  useLayoutEffect(() => {
    const fit = () => {
      const W = innerWidth;
      const H = innerHeight;
      const nm = CATS[shown].n;
      const mx = Math.max(...nm.split(' ').map(w => w.length));

      R.cat.current.style.setProperty(
        '--fs',
        Math.min(
          H * 0.16,
          W * 0.9 / (mx * 0.8),
          W * 0.92 * (W < 820 ? 3 : 2) / (nm.length * 0.8),
          170
        ) + 'px'
      );
    };

    fit();

    addEventListener('resize', fit);

    return () => removeEventListener('resize', fit);
  }, [shown]);

  useLayoutEffect(() => {
    const m = () => {
      const l = linkR.current[act];

      if (l) {
        R.ind.current.style.left = l.offsetLeft + 'px';
        R.ind.current.style.width = l.offsetWidth + 'px';
      }
    };

    m();
    document.fonts && document.fonts.ready.then(m);

    addEventListener('resize', m);

    return () => removeEventListener('resize', m);
  }, [act, entered]);

  // Find cart item names in both real and demo listings.
  const count = Object.values(cart).reduce((a, b) => a + b, 0);

  const names = Object.keys(cart).map(id => {
    const product = allListings.find(d => d.id === id);
    return `${product?.name || 'Product'} ×${cart[id]}`;
  });

  useEffect(() => {
    if (!count) return;

    setBump(true);

    const t = setTimeout(() => setBump(false), 300);

    return () => clearTimeout(t);
  }, [count]);

  useEffect(() => {
    const d = R.dlg.current;

    if (modal && !d.open) d.showModal();
  }, [modal]);

  const openModal = (title, body) => setModal({ title, body });

  const farmer = () => navigate('/farmer-signup');

  const isFarmer = !!user && user.role === 'farmer';

  const account = () => user && openModal(
    'My account',
    <>
      <p><b>{user.name}</b> · {isFarmer ? 'Farmer' : 'Buyer'}</p>
      <p>{user.email}</p>
      <p>{user.phone} · {user.county}</p>
      {user.farmName && <p>Farm: {user.farmName}</p>}
      {user.produce && <p>Grows or keeps: {user.produce}</p>}
      <p>Your Mkulima account is connected.</p>
    </>
  );

  const sell = isFarmer ? account : farmer;

  const contact = d => {
    const ph = d.phone ? String(d.phone).replace(/\D/g, '') : '';

    openModal(
      'Contact ' + d.seller,
      <>
        <p>{d.name} · {d.loc}</p>

        {ph ? (
          <>
            <p>
              <a href={'https://wa.me/' + ph} target="_blank" rel="noreferrer">
                Chat on WhatsApp
              </a>
            </p>
            <p>
              <a href={'tel:+' + ph}>Call +{ph}</a>
            </p>
          </>
        ) : (
          <p>
            This seller has no contact details available yet.
          </p>
        )}
      </>
    );
  };

  // Add either a real product or a demo product to the cart.
  const addCart = (d, card) => {
    const done = () => {
      setCart(c => ({
        ...c,
        [d.id]: (c[d.id] || 0) + 1
      }));

      setMsg(`${d.name} added to demo cart. ${count + 1} item${count ? 's' : ''}.`);
    };

    const em = card.querySelector('.em');

    if (RM || getComputedStyle(em).opacity < 0.5) {
      done();
      return;
    }

    const a = em.getBoundingClientRect();
    const b = R.cartB.current.getBoundingClientRect();
    const c = em.cloneNode(true);

    c.style.cssText = `
      position:fixed;
      left:${a.left}px;
      top:${a.top}px;
      font-size:${getComputedStyle(em).fontSize};
      z-index:90;
      pointer-events:none;
      margin:0;
      transition:transform .8s cubic-bezier(.5,0,.8,.4),opacity .8s
    `;

    document.body.append(c);

    requestAnimationFrame(() => {
      c.style.transform = `translate(${b.left - a.left}px,${b.top - a.top}px) scale(.2)`;
      c.style.opacity = '.4';
    });

    setTimeout(() => {
      c.remove();
      done();
    }, 820);
  };

  const tilt = e => {
    if (RM || !matchMedia('(pointer:fine)').matches) return;

    const k = e.currentTarget;
    const r = k.getBoundingClientRect();
    const x = (e.clientX - r.left) / r.width - 0.5;
    const y = (e.clientY - r.top) / r.height - 0.5;
    const bus = eng.current.bus;

    k.style.transform = `perspective(800px) rotateX(${-y * 8}deg) rotateY(${x * 10}deg) translateY(-6px)`;

    if (k === bus.acard) {
      bus.ctT.x = y * 8 * 0.0175;
      bus.ctT.y = x * 10 * 0.0175;
    }
  };

  const untilt = e => {
    const bus = eng.current.bus;

    e.currentTarget.style.transform = '';

    if (e.currentTarget === bus.acard) {
      bus.ctT.x = bus.ctT.y = 0;
    }
  };

  const seen = new Set();

  const preview = DATA.filter(d => {
    if (seen.has(d.cat)) return false;
    seen.add(d.cat);
    return true;
  });

  // Real products are visible to visitors and logged-in users.
  const list = user
    ? allListings.filter(d => flt < 0 || d.cat === flt)
    : [...realPosts, ...preview];

  return (
    <>
      <canvas id="gl" ref={R.gl} aria-hidden="true" />

      <div id="st" className="sr" aria-live="polite">{msg}</div>

      <Intro onDone={onDone} />

      <nav className={(entered ? 'on' : '') + (act === 3 ? ' dk' : '')} aria-label="Main">
        <a className="brand" href="#market">
          <Logo />
          <span className="bn">Mkulima</span>
        </a>

        <div className="pill">
          <i className="ind" ref={R.ind} />

          {[
            ['market', 'Home'],
            ['how-it-works', 'How It Works'],
            ['shop', 'Marketplace'],
            ['join', 'Join Mkulima']
          ].map(([h, t], i) => (
            <a
              key={h}
              href={'#' + h}
              ref={el => linkR.current[i] = el}
            >
              {t}
            </a>
          ))}
        </div>

        <div className="nr">
          {user ? (
            <>
              <button className="me" onClick={account} title="My account">
                Hi, {user.name.split(' ')[0]}
              </button>

              <button className="login" onClick={logout}>
                Log out
              </button>
            </>
          ) : (
            <>
              <button className="login" onClick={() => navigate('/login')}>
                Log in
              </button>

              <button className="sell" onClick={farmer}>
                Sell on Mkulima
              </button>
            </>
          )}

          {user && (
            <button
              className="cart"
              ref={R.cartB}
              aria-label="Demo cart"
              onClick={() => openModal(
                'Demo cart',
                count ? (
                  <>
                    {names.map(n => <p key={n}>{n}</p>)}
                    <p>Checkout isn’t available in this demo.</p>
                  </>
                ) : (
                  <p>Your demo cart is empty. Checkout isn’t available in this demo.</p>
                )
              )}
            >
              <svg
                width="22"
                height="22"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
              >
                <path d="M3 4h3l2 11h10l2-8H7" />
                <circle cx="9" cy="20" r="1.5" />
                <circle cx="17" cy="20" r="1.5" />
              </svg>

              <span className={'bd' + (bump ? ' bump' : '')}>{count}</span>
            </button>
          )}
        </div>
      </nav>

      <section id="market" ref={R.hero} className={entered ? 'go' : ''} aria-label="Home">
        <div className="rev" ref={R.rev} />

        <i className="ring" style={{ width: '60vmin', height: '60vmin' }} />
        <i className="ring" style={{ width: '86vmin', height: '86vmin' }} />

        {SPR.map(([e, s], i) => (
          <span key={i} className="spr" style={s}>{e}</span>
        ))}

        <div className="cnt disp" aria-hidden="true">0{sel + 1}</div>

        <div
          id="stage"
          ref={R.stage}
          tabIndex={0}
          role="group"
          aria-roledescription="carousel"
          aria-label="Product categories. Drag, or use the left and right arrow keys."
        />

        <div className="hc">
          <h1 className="disp">Fresh from the farm.</h1>

          <div className="bt">
            <button className="nx" aria-label="Next category" onClick={() => eng.current.next()}>
              <svg
                width="26"
                height="26"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2.4"
                strokeLinecap="round"
                strokeLinejoin="round"
              >
                <path d="M5 12h14M13 6l6 6-6 6" />
              </svg>
            </button>

            <div className={'cat disp' + (out ? ' out' : '')} ref={R.cat} aria-live="polite">
              {CATS[shown].n.toUpperCase().split(' ').map((w, wi) => (
                <span key={shown + '-' + wi}>
                  {wi > 0 && ' '}
                  <span className="w">
                    {[...w].map((c, ci) => (
                      <span className="l" key={ci} style={{ '--i': ci }}>
                        {c}
                      </span>
                    ))}
                  </span>
                </span>
              ))}
            </div>

            <p>
              Discover agricultural products and connect directly with the people who grow them.
            </p>

            <div className="row">
              <a className="btn" href="#shop">Explore Marketplace</a>

              <button className="btn o" onClick={sell}>
                {isFarmer ? 'My profile' : 'Join as a Farmer'}
              </button>
            </div>
          </div>
        </div>

        <button
          className="ap"
          aria-pressed={auto}
          onClick={() => {
            eng.current.setAuto(!auto);
            setAuto(!auto);
          }}
        >
          Autoplay: {auto ? 'on' : 'off'}
        </button>
      </section>

      <HowItWorks sref={R.pin} />

      <section id="shop" ref={R.shop} aria-labelledby="sh">
        <h2 className="disp" id="sh">
          Explore
          <br />
          the market
        </h2>

        <p className="cap">
          Discover agricultural products from farmers and suppliers. Explore what’s available and connect with the people behind the produce.
        </p>

        {isFarmer && (
          <button
            className="btn"
            onClick={() => setShowPostForm(true)}
          >
            + List a Product 🌱
          </button>
        )}

        {user && (
          <div className="chips" role="group" aria-label="Filter by category">
            {['All Products', ...CATS.map(c => c.n)].map((n, i) => (
              <button
                key={n}
                className="chip"
                aria-pressed={flt === i - 1}
                onClick={() => setFlt(i - 1)}
              >
                {n}
              </button>
            ))}
          </div>
        )}

        {!user && (
          <p className="note">
            Preview: one demo listing from each category, plus real farmer listings.{' '}
            <Link to="/login">Log in</Link> or{' '}
            <Link to="/signup">create a free account</Link> to see every listing, filter by category and contact sellers.
          </p>
        )}

        <div id="grid" ref={R.grid}>
          {list.map(d => (
            <article
              className="card"
              key={d.id}
              data-c={d.cat}
              onPointerMove={tilt}
              onPointerLeave={untilt}
            >
              <div
                className="img"
                style={{ '--g': bg(d.cat) }}
                role="img"
                aria-label={d.name + ' product image'}
              >
                {d.img ? (
                  <img className="em" src={d.img} alt={d.name} />
                ) : (
                  <span className="em">{d.e}</span>
                )}
              </div>

              <div className="cb">
                <small className="mono">{CATS[d.cat].n}</small>

                <h3>{d.name}</h3>

                <p>{d.seller} · {d.loc}</p>

                <p className="pr">
                  {d.isReal
                    ? `KSh ${Number(d.price).toLocaleString()} / ${d.unit}`
                    : 'Contact for price'}
                </p>

                {d.isReal && (
                  <p>
                    Available: {d.quantity} {d.unit}
                  </p>
                )}

                <div className="act">
                  {user ? (
                    <>
                      <button onClick={() => contact(d)}>
                        Contact seller
                      </button>

                      <button onClick={e => addCart(d, e.currentTarget.closest('.card'))}>
                        Add to cart
                      </button>
                    </>
                  ) : (
                    <>
                      <button
                        onClick={() => openModal(
                          d.name,
                          <>
                            <p>{CATS[d.cat].n} · {d.seller} · {d.loc}</p>
                            {d.isReal && (
                              <>
                                <p>{d.description}</p>
                                <p>Price: KSh {Number(d.price).toLocaleString()} / {d.unit}</p>
                                <p>Available: {d.quantity} {d.unit}</p>
                              </>
                            )}
                            <p>Log in or create a free account to contact the seller.</p>
                          </>
                        )}
                      >
                        View Details
                      </button>

                      <button onClick={() => navigate('/login')}>
                        Log in to contact
                      </button>
                    </>
                  )}
                </div>
              </div>
            </article>
          ))}
        </div>
      </section>

      <section id="join" ref={R.join} aria-labelledby="jh">
        <h2 className="disp" id="jh">
          Grow with
          <br />
          Mkulima
        </h2>

        <p className="lead">
          Whether you grow agricultural products or need a reliable way to discover them, Mkulima brings farmers and buyers closer together.
        </p>

        <div className="jg">
          <div className="jc">
            <div className="art" aria-hidden="true">🧑‍🌾🧺</div>
            <h3>I’m a Farmer</h3>
            <p>Showcase your agricultural products and connect with potential buyers.</p>

            <button
              className="btn"
              onClick={() => isFarmer ? setShowPostForm(true) : farmer()}
            >
              {isFarmer ? 'List a Product' : 'Start Selling'}
            </button>
          </div>

          <div className="jc">
            <div className="art" aria-hidden="true">🥬🛒</div>
            <h3>I’m a Buyer</h3>
            <p>Discover agricultural products, explore listings and connect with suppliers.</p>

            {user ? (
              <a className="btn" href="#shop">Explore Products</a>
            ) : (
              <Link className="btn" to="/signup">Create buyer account</Link>
            )}
          </div>
        </div>

        {user && (
          <p id="sum">
            {count ? `Demo cart: ${names.join(', ')}. ` : 'Demo cart: empty. '}
            No checkout or payment is available in this demo.
          </p>
        )}
      </section>

      {/* Product creation form */}
      {showPostForm && (
        <CreatePost
          onClose={() => setShowPostForm(false)}
          onCreated={post => {
            setRealPosts(current => [mapPost(post), ...current]);
          }}
        />
      )}

      <dialog
        ref={R.dlg}
        onClose={() => setModal(null)}
      >
        <h3>{modal && modal.title}</h3>

        <div className="bd2">
          {modal && modal.body}
        </div>

        <button className="btn" onClick={() => R.dlg.current.close()}>
          Close
        </button>
      </dialog>
    </>
  );
}
