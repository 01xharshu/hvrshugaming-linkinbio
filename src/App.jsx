import { useEffect, useRef, useState } from 'react';
import { PikaIcon } from '@pikaicons/react';
import { ArrowRightIcon, FacebookSolidIcon, InstagramSolidIcon, PlayCircleSolidIcon, Share01Icon, YoutubeSolidIcon } from '@pikaicons/core-free';

const games = [
  { title: 'Resident Evil Village', studio: 'CAPCOM', developer: 'Capcom', release: '7 May 2021', platform: 'PS5', art: '1196590', tone: '#a7b5a1' },
  { title: 'Grand Theft Auto V', studio: 'ROCKSTAR GAMES', developer: 'Rockstar North', release: '17 September 2013', platform: 'PS5', art: '271590', tone: '#d2c26d' },
  { title: 'Red Dead Redemption', studio: 'ROCKSTAR GAMES', developer: 'Rockstar San Diego', release: '18 May 2010', platform: 'PS3', art: '2668510', tone: '#c47b4b' },
  { title: 'Max Payne 3', studio: 'ROCKSTAR GAMES', developer: 'Rockstar Studios', release: '15 May 2012', platform: 'PS3', art: '204100', tone: '#9b6554' },
  { title: 'Mafia: Definitive Edition', studio: '2K', developer: 'Hangar 13', release: '25 September 2020', platform: 'PS4', art: '1030840', tone: '#9caaa9' },
  { title: 'Mafia II: Definitive Edition', studio: '2K', developer: 'Hangar 13, D3T', release: '19 May 2020', platform: 'PS4', art: '1030830', tone: '#7d8580' },
  { title: 'Mafia III: Definitive Edition', studio: '2K', developer: 'Hangar 13', release: '19 May 2020', platform: 'PS4', art: '360430', tone: '#a68769' },
  { title: 'Assassin’s Creed Unity', studio: 'UBISOFT', developer: 'Ubisoft Montreal', release: '11 November 2014', platform: 'PS4', art: '289650', tone: '#bda783' },
  { title: 'Assassin’s Creed Brotherhood', studio: 'UBISOFT', developer: 'Ubisoft Montreal', release: '16 November 2010', platform: 'PS3', art: '48190', tone: '#9a8880' },
  { title: 'Sleeping Dogs: Definitive Edition', studio: 'SQUARE ENIX', developer: 'United Front Games', release: '14 October 2014', platform: 'PS4', art: '307690', tone: '#b6714e' },
  { title: 'Grand Theft Auto: Vice City', studio: 'ROCKSTAR GAMES', developer: 'Rockstar North', release: '29 October 2002', platform: 'PS2', art: '1546990', poster: '/posters/vice-city.jpg', tone: '#d488a0' },
  { title: 'Prince of Persia: The Sands of Time', studio: 'UBISOFT', developer: 'Ubisoft Montreal', release: '6 November 2003', platform: 'PS2', art: '13600', poster: '/posters/sands-of-time.jpg', tone: '#c59a5f' },
  { title: 'Prince of Persia: The Two Thrones', studio: 'UBISOFT', developer: 'Ubisoft Montreal', release: '1 December 2005', platform: 'PS2', art: '13530', poster: '/posters/two-thrones.jpg', tone: '#a06657' },
  { title: 'Crimson Desert', studio: 'PEARL ABYSS', developer: 'Pearl Abyss', release: '19 March 2026', platform: 'PS5', art: '3321460', tone: '#a84037' },
  { title: "Death Stranding Director's Cut", studio: 'KOJIMA PRODUCTIONS', developer: 'Kojima Productions', release: '24 September 2021', platform: 'PS5', art: '1850570', tone: '#708b94' },
  { title: 'Lies of P', studio: 'NEOWIZ', developer: 'NEOWIZ', release: '18 September 2023', platform: 'PS5', art: '1627720', tone: '#71838a' },
  { title: 'Control', studio: 'REMEDY', developer: 'Remedy Entertainment', release: '27 August 2019', platform: 'PS4', art: '870780', tone: '#9d4841' },
  { title: 'Hitman World of Assassination', studio: 'IO INTERACTIVE', developer: 'IO Interactive', release: '26 January 2023', platform: 'PS5', art: '1659040', tone: '#8e9893' },
  { title: 'Tomb Raider: Game of the Year Edition', studio: 'SQUARE ENIX', developer: 'Crystal Dynamics', release: '5 March 2013', platform: 'PS3', art: '203160', tone: '#88745c' },
  { title: 'Rise of the Tomb Raider', studio: 'SQUARE ENIX', developer: 'Crystal Dynamics', release: '10 November 2015', platform: 'PS4', art: '391220', tone: '#829393' },
  { title: 'Shadow of the Tomb Raider', studio: 'SQUARE ENIX', developer: 'Eidos-Montréal', release: '14 September 2018', platform: 'PS4', art: '750920', tone: '#6e8062' },
];

function coverUrl(game) {
  return game.poster || `https://shared.akamai.steamstatic.com/store_item_assets/steam/apps/${game.art}/library_600x900.jpg`;
}

function DiscCase({ game, onClick, index, large = false, isOpen = false, isFocused = false, focusStyle = {} }) {
  const [turn, setTurn] = useState({ x: 0, y: 0 });
  const dragging = useRef(null);
  const didDrag = useRef(false);
  const onPointerDown = (event) => {
    if (!large) return;
    didDrag.current = false;
    dragging.current = { x: event.clientX, y: event.clientY, turn };
    event.currentTarget.setPointerCapture(event.pointerId);
  };
  const onPointerMove = (event) => {
    if (!dragging.current) return;
    if (Math.abs(event.clientX - dragging.current.x) > 4 || Math.abs(event.clientY - dragging.current.y) > 4) didDrag.current = true;
    const nextX = dragging.current.turn.x + (event.clientY - dragging.current.y) * -0.18;
    const nextY = dragging.current.turn.y + (event.clientX - dragging.current.x) * 0.22;
    setTurn({ x: Math.max(-12, Math.min(12, nextX)), y: Math.max(-28, Math.min(28, nextY)) });
  };
  const onPointerUp = () => { dragging.current = null; };
  const handleClick = () => { if (didDrag.current) { didDrag.current = false; return; } setTurn({ x: 0, y: 0 }); onClick(); };
  return <button className={`game-case ${large ? 'game-case-large' : ''} ${isOpen ? 'is-open' : ''} ${isFocused ? 'is-focused' : ''}`} style={{ '--turn-x': `${turn.x}deg`, '--turn-y': `${turn.y}deg`, '--case-tone': game.tone, '--case-index': index, ...focusStyle }} onClick={handleClick} onPointerDown={onPointerDown} onPointerMove={onPointerMove} onPointerUp={onPointerUp} aria-label={`${isOpen ? 'Close' : 'Open'} ${game.title}`} aria-expanded={isOpen} data-case-index={index}>
    <span className="case-back" />
    <span className="case-left" />
    <span className="case-right" />
    <span className="case-bottom" />
    <span className="case-top" />
    <span className="case-spine"><b>{game.studio}</b><span>{game.title}</span></span>
    <span className="case-interior"><span className="disc"><i /><small>{game.studio}</small></span></span>
    <span className="case-lid"><span className="case-front"><img src={coverUrl(game)} alt="" loading="lazy" draggable="false" onError={(e) => { e.currentTarget.style.display = 'none'; }} /><span className="case-fallback"><small>{game.studio}</small><strong>{game.title}</strong></span><i className="platform-tag">{game.platform}</i><i className="disc-glint" /></span><span className="case-inner"><img className="case-inner-art" src={coverUrl(game)} alt="" draggable="false" /><strong>{game.title}</strong><span className="case-inner-meta"><small>DEVELOPER</small><b>{game.developer}</b><small>RELEASE DATE</small><b>{game.release}</b></span><span className="case-inner-played"><small>PLAYED</small><b>100%</b><i /></span></span></span>
  </button>;
}

function ShelfSpine({ game, index, onClick }) {
  return <button className="shelf-spine" style={{ '--spine-tone': game.tone, '--spine-index': index }} onClick={onClick} aria-label={`View game collection (${game.title})`}>
    <span className="shelf-box-back" aria-hidden="true" /><span className="shelf-box-side" aria-hidden="true" /><span className="shelf-box-top" aria-hidden="true" />
    <span className="shelf-box-cover" aria-hidden="true"><img src={coverUrl(game)} alt="" loading="lazy" /></span>
    <span className="shelf-box-spine"><span className="spine-platform">{game.platform}</span><span className="spine-title">{game.title}</span><span className="spine-studio">{game.studio}</span></span>
  </button>;
}

function GameShelf() {
  const [selected, setSelected] = useState(null);
  const [opened, setOpened] = useState(false);
  const [expanded, setExpanded] = useState(false);
  const timers = useRef([]);
  const grid = useRef(null);
  const clearTimers = () => { timers.current.forEach(window.clearTimeout); timers.current = []; };
  useEffect(() => () => clearTimers(), []);
  const focusCase = (game, index) => {
    const element = grid.current?.querySelector(`[data-case-index="${index}"]`);
    if (!element) return;
    clearTimers();
    const rect = element.getBoundingClientRect();
    const scale = Math.min(1.15, (window.innerWidth * 0.78) / (rect.width * 2), (window.innerHeight * 0.55) / rect.height);
    const dx = window.innerWidth / 2 + rect.width * scale / 2 - (rect.left + rect.width / 2);
    const dy = window.innerHeight / 2 - (rect.top + rect.height / 2);
    setOpened(false);
    setSelected({ game, index, dx, dy, scale });
    timers.current.push(window.setTimeout(() => setOpened(true), 500));
  };
  const closeCase = () => {
    if (!selected) return;
    clearTimers();
    setOpened(false);
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    timers.current.push(window.setTimeout(() => setSelected(null), reduced ? 0 : 650));
  };
  useEffect(() => {
    if (!expanded) return;
    const onKey = (event) => { if (event.key === 'Escape') { if (selected) closeCase(); else setExpanded(false); } };
    document.addEventListener('keydown', onKey);
    document.body.classList.add('shelf-modal-open');
    return () => { document.removeEventListener('keydown', onKey); document.body.classList.remove('shelf-modal-open'); };
  }, [expanded, selected]);
  const shelfGames = games.slice(0, 6);
  return <section className="game-shelf-section" aria-label="Game collection">
    <div className="shelf-heading"><h2>My Games</h2></div>
    <div className="shelf-stage">
      <div className="shelf-cases">{shelfGames.map((game, i) => <ShelfSpine key={game.title} game={game} index={i} onClick={() => setExpanded(true)} />)}</div>
      <div className="shelf-board" />
      <div className="shelf-shadow" />
    </div>
    {expanded && <div className="shelf-modal-backdrop collection-backdrop" role="presentation"><section className={`collection-modal ${selected ? 'has-focused-case' : ''}`} role="dialog" aria-modal="true" aria-label="Complete game collection"><button className="modal-close" onClick={() => selected ? closeCase() : setExpanded(false)} aria-label={selected ? 'Close game case' : 'Close collection'}>×</button><div className="collection-grid" ref={grid}>{selected && <div className="case-focus-backdrop" onClick={closeCase} aria-label="Close game case" />}{games.map((game, i) => <DiscCase key={game.title} game={game} index={i} large isFocused={selected?.index === i} isOpen={selected?.index === i && opened} focusStyle={selected?.index === i ? { '--focus-x': `${selected.dx}px`, '--focus-y': `${selected.dy}px`, '--focus-scale': selected.scale } : {}} onClick={() => selected?.index === i ? closeCase() : focusCase(game, i)} />)}</div></section></div>}
  </section>;
}

export default function App() {
  const [shareNotice, setShareNotice] = useState('');
  const icon = (asset, size = 22) => <PikaIcon icon={asset} size={size} strokeWidth={1.8} />;
  useEffect(() => {
    document.querySelectorAll('a').forEach((link) => {
      if (link.getAttribute('href') === '#game-search') link.href = 'https://gemsearch-chi.vercel.app/';
      if (link.getAttribute('href')?.startsWith('#')) return;
      link.target = '_blank';
      link.rel = 'noreferrer';
    });
    const bento = document.querySelector('.desktop-bento');
    const social = document.querySelector('.social-cluster');
    if (bento && social && window.matchMedia('(min-width: 700px)').matches && !bento.querySelector('.desktop-social-row')) {
      const row = document.createElement('div');
      row.className = 'desktop-social-row';
      row.append(social.cloneNode(true));
      row.querySelectorAll('a').forEach((link) => { link.target = '_blank'; link.rel = 'noreferrer'; });
      bento.append(row);
    }
  }, []);
  const shareProfile = async () => {
    const hero = document.querySelector('.profile-hero');
    const existing = hero?.querySelector('.share-actions');
    if (existing) { existing.remove(); return; }
    if (!hero) return;
    const menu = document.createElement('div');
    menu.className = 'share-actions';
    const copy = document.createElement('button');
    copy.type = 'button'; copy.setAttribute('aria-label', 'Copy profile link'); copy.textContent = '📋';
    copy.onclick = async () => { await navigator.clipboard?.writeText(window.location.href); setShareNotice('Link copied'); menu.remove(); window.setTimeout(() => setShareNotice(''), 1800); };
    const share = document.createElement('button');
    share.type = 'button'; share.setAttribute('aria-label', 'Share profile'); share.textContent = '↗';
    share.onclick = async () => { await navigator.share?.({ title: 'Harsh Mishra', url: window.location.href }).catch(() => {}); };
    menu.append(copy, share); hero.append(menu);
  };
  return <main className="phone"><section className="profile-hero"><div className="hero-photo"/><div className="hero-fade"/><button className="share-button" onClick={shareProfile} aria-label="Share profile">{icon(ArrowRightIcon, 22)}</button><div className="profile-details"><h1>Harsh Mishra</h1><p className="handle">@hvrshugaming</p><div className="stats"><div><span>Gaming creator</span></div></div><div className="action-row"><div className="social-cluster"><a className="action social-facebook" href="https://www.facebook.com/profile.php?id=61595965358490&ref=PROFILE_EDIT_xav_ig_profile_page_web" aria-label="Facebook">{icon(FacebookSolidIcon, 25)}</a><a className="action social-instagram" href="https://www.instagram.com/hvrshugaming/" aria-label="Instagram">{icon(InstagramSolidIcon, 25)}</a><a className="action social-youtube" href="https://www.youtube.com/@hvrshugaming" aria-label="YouTube">{icon(YoutubeSolidIcon, 25)}</a></div></div><a className="email-box" href="mailto:hvrshugaming.biz@gmail.com">hvrshugaming.biz@gmail.com</a></div></section><section className="links-panel"><div className="desktop-bento"><a className="bento bento-monitor" href="https://docs.google.com/document/d/1je0LS_mmJPL6RddwQZV3Xc_3-8nTdl_L3xveMR8S9lM/"><span className="emoji-icon" aria-hidden="true">🖥️</span><strong>Gaming Monitor Guide</strong><small>Find the right display</small><i>{icon(ArrowRightIcon, 18)}</i></a><a className="bento bento-setup" href="https://link.amazon/B0hqgVUOC"><span className="emoji-icon" aria-hidden="true">🧰</span><strong>Setup Essentials</strong><small>Gear for your setup</small><i>{icon(ArrowRightIcon, 18)}</i></a><a className="bento bento-game-search" href="#game-search"><span className="emoji-icon" aria-hidden="true">🎮</span><strong>Game Search</strong><small>Find game according to your specs</small><i>›</i></a></div><GameShelf /></section><div className="home-indicator"/></main>;
}
