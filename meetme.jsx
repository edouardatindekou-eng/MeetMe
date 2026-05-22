import { useState, useEffect, useRef } from "react";

// ─── SAMPLE DATA ─────────────────────────────────────────────────────────────
const SAMPLE_USERS = [
  { id: 1, name: "Sophia", age: 26, city: "Miami", state: "FL", distance: "3 mi", online: true, verified: true, bio: "Sun-chaser & salsa dancer 💃", photos: ["https://randomuser.me/api/portraits/women/44.jpg","https://randomuser.me/api/portraits/women/45.jpg","https://randomuser.me/api/portraits/women/46.jpg","https://randomuser.me/api/portraits/women/47.jpg"], prompts: [{ q: "My ideal Sunday…", a: "Brunch by the beach, a good book, and zero notifications." }, { q: "Most spontaneous thing I've done…", a: "Booked a one-way ticket to Costa Rica on a Tuesday." }, { q: "You'll know I like you when…", a: "I share my fries without being asked." }], liked: false, matched: false },
  { id: 2, name: "James", age: 29, city: "Los Angeles", state: "CA", distance: "7 mi", online: true, verified: false, bio: "Screenwriter by day, amateur chef by night 🍳", photos: ["https://randomuser.me/api/portraits/men/32.jpg","https://randomuser.me/api/portraits/men/33.jpg","https://randomuser.me/api/portraits/men/34.jpg"], prompts: [{ q: "My ideal Sunday…", a: "Farmers market → kitchen experiments → sunset hike." }, { q: "Most spontaneous thing I've done…", a: "Drove to Vegas at 2am just to see the lights." }, { q: "I'm looking for…", a: "Someone who laughs at their own jokes." }], liked: false, matched: false },
  { id: 3, name: "Ava", age: 24, city: "New York", state: "NY", distance: "1 mi", online: false, verified: true, bio: "Gallery curator & dog mom 🐾", photos: ["https://randomuser.me/api/portraits/women/22.jpg","https://randomuser.me/api/portraits/women/23.jpg","https://randomuser.me/api/portraits/women/24.jpg"], prompts: [{ q: "My ideal Sunday…", a: "Chelsea galleries then wine with good company." }, { q: "You'll know I like you when…", a: "I introduce you to my golden retriever, Max." }, { q: "Most spontaneous thing I've done…", a: "Quit my finance job to curate art. No regrets." }], liked: false, matched: false },
  { id: 4, name: "Liam", age: 31, city: "Austin", state: "TX", distance: "12 mi", online: true, verified: false, bio: "Software engineer & weekend cyclist 🚴", photos: ["https://randomuser.me/api/portraits/men/41.jpg","https://randomuser.me/api/portraits/men/42.jpg","https://randomuser.me/api/portraits/men/43.jpg"], prompts: [{ q: "My ideal Sunday…", a: "50-mile bike ride, then breakfast tacos — in that order." }, { q: "I'm looking for…", a: "Adventure and someone who can keep up." }, { q: "Most spontaneous thing I've done…", a: "Signed up for a triathlon with zero training." }], liked: false, matched: false },
  { id: 5, name: "Emma", age: 27, city: "Chicago", state: "IL", distance: "5 mi", online: true, verified: true, bio: "Jazz pianist & brunch enthusiast 🎹", photos: ["https://randomuser.me/api/portraits/women/55.jpg","https://randomuser.me/api/portraits/women/56.jpg","https://randomuser.me/api/portraits/women/57.jpg"], prompts: [{ q: "My ideal Sunday…", a: "Improvising at the piano until the coffee runs out." }, { q: "You'll know I like you when…", a: "I play you a song I wrote." }, { q: "Most spontaneous thing I've done…", a: "Sat in at a jazz club in Paris with strangers." }], liked: false, matched: false },
  { id: 6, name: "Noah", age: 33, city: "Seattle", state: "WA", distance: "9 mi", online: false, verified: false, bio: "Marine biologist & coffee snob ☕", photos: ["https://randomuser.me/api/portraits/men/22.jpg","https://randomuser.me/api/portraits/men/23.jpg","https://randomuser.me/api/portraits/men/24.jpg"], prompts: [{ q: "My ideal Sunday…", a: "Tide-pooling at dawn, then a proper pour-over." }, { q: "I'm looking for…", a: "Curiosity. Everything else follows." }, { q: "Most spontaneous thing I've done…", a: "Swam with orcas off Vancouver Island." }], liked: false, matched: false },
];

const SAMPLE_MESSAGES = {
  1: [
    { from: "them", text: "Hey! I noticed we matched 😊", time: "2:14 PM" },
    { from: "me", text: "Hey Sophia! Your Costa Rica story is wild haha", time: "2:16 PM" },
    { from: "them", text: "Ha! Best decision I ever made. Do you travel much?", time: "2:17 PM" },
  ],
  3: [
    { from: "them", text: "Max says hi 🐾", time: "Yesterday" },
    { from: "me", text: "Tell Max I'm a huge fan already", time: "Yesterday" },
  ],
  5: [
    { from: "them", text: "Do you like jazz?", time: "10:02 AM" },
  ],
};

// ─── STYLES ──────────────────────────────────────────────────────────────────
const css = `
  @import url('https://fonts.googleapis.com/css2?family=Playfair+Display:wght@700;800&family=DM+Sans:wght@300;400;500;600&display=swap');

  *, *::before, *::after { box-sizing: border-box; margin: 0; padding: 0; }

  :root {
    --coral: #FF4B6E;
    --coral-light: #FF7A93;
    --coral-dark: #E0304F;
    --teal: #0EA5A0;
    --teal-dark: #0C8C87;
    --teal-light: #E6F7F7;
    --navy: #0D1B2A;
    --slate: #1E2D3D;
    --gray-100: #F8F9FA;
    --gray-200: #E9ECEF;
    --gray-400: #ADB5BD;
    --gray-600: #6C757D;
    --gray-800: #343A40;
    --white: #FFFFFF;
    --radius: 16px;
    --shadow: 0 4px 24px rgba(0,0,0,0.08);
    --shadow-lg: 0 12px 48px rgba(0,0,0,0.14);
  }

  html { scroll-behavior: smooth; }
  body { font-family: 'DM Sans', sans-serif; background: var(--gray-100); color: var(--navy); min-height: 100vh; }

  ::-webkit-scrollbar { width: 6px; }
  ::-webkit-scrollbar-track { background: transparent; }
  ::-webkit-scrollbar-thumb { background: var(--gray-200); border-radius: 99px; }

  /* ── NAV ── */
  .nav {
    position: fixed; top: 0; left: 0; right: 0; z-index: 100;
    background: rgba(255,255,255,0.96);
    backdrop-filter: blur(12px);
    border-bottom: 1px solid var(--gray-200);
    height: 64px; display: flex; align-items: center;
    padding: 0 20px;
  }
  .nav-inner { max-width: 1200px; width: 100%; margin: 0 auto; display: flex; align-items: center; gap: 8px; }
  .nav-logo { display: flex; align-items: center; gap: 8px; cursor: pointer; text-decoration: none; margin-right: 8px; }
  .nav-logo-icon { width: 36px; height: 36px; background: linear-gradient(135deg, var(--coral), var(--coral-dark)); border-radius: 10px; display: flex; align-items: center; justify-content: center; font-size: 18px; box-shadow: 0 2px 8px rgba(255,75,110,0.35); }
  .nav-logo-text { font-family: 'Playfair Display', serif; font-weight: 800; font-size: 22px; color: var(--navy); letter-spacing: -0.5px; }
  .nav-logo-text span { color: var(--coral); }
  .nav-links { display: flex; align-items: center; gap: 2px; flex: 1; }
  .nav-btn { background: none; border: none; cursor: pointer; padding: 8px 12px; border-radius: 10px; font-family: 'DM Sans', sans-serif; font-size: 14px; font-weight: 500; color: var(--gray-600); display: flex; align-items: center; gap: 6px; transition: all 0.18s; white-space: nowrap; }
  .nav-btn:hover { background: var(--gray-100); color: var(--navy); }
  .nav-btn.active { background: rgba(255,75,110,0.08); color: var(--coral); }
  .nav-btn .badge { background: var(--coral); color: white; font-size: 10px; font-weight: 700; padding: 2px 5px; border-radius: 99px; line-height: 1; }
  .nav-right { display: flex; align-items: center; gap: 8px; margin-left: auto; }
  .nav-stats { display: flex; align-items: center; gap: 4px; font-size: 12px; color: var(--gray-600); padding: 4px 10px; background: var(--gray-100); border-radius: 99px; }
  .online-dot { width: 7px; height: 7px; background: #22C55E; border-radius: 50%; display: inline-block; }
  .btn-verify-nav { background: linear-gradient(135deg, var(--teal), var(--teal-dark)); color: white; border: none; padding: 8px 16px; border-radius: 99px; font-family: 'DM Sans', sans-serif; font-size: 13px; font-weight: 600; cursor: pointer; display: flex; align-items: center; gap: 6px; transition: transform 0.15s, box-shadow 0.15s; box-shadow: 0 2px 8px rgba(14,165,160,0.35); }
  .btn-verify-nav:hover { transform: translateY(-1px); box-shadow: 0 4px 14px rgba(14,165,160,0.45); }
  .btn-auth { border: 1.5px solid var(--gray-200); background: white; padding: 7px 14px; border-radius: 99px; font-family: 'DM Sans', sans-serif; font-size: 13px; font-weight: 500; cursor: pointer; color: var(--navy); transition: all 0.15s; }
  .btn-auth:hover { border-color: var(--coral); color: var(--coral); }
  .btn-auth.primary { background: var(--coral); border-color: var(--coral); color: white; }
  .btn-auth.primary:hover { background: var(--coral-dark); }
  .hamburger { display: none; background: none; border: none; cursor: pointer; padding: 8px; color: var(--navy); font-size: 20px; }

  /* ── MAIN CONTENT ── */
  .main { padding-top: 64px; min-height: 100vh; }
  .page { max-width: 1200px; margin: 0 auto; padding: 32px 20px; }

  /* ── HERO ── */
  .hero { min-height: calc(100vh - 64px); display: flex; align-items: center; background: linear-gradient(135deg, #FFF0F3 0%, #FFF5EC 50%, #F0F4FF 100%); position: relative; overflow: hidden; }
  .hero::before { content: ''; position: absolute; inset: 0; background: url("data:image/svg+xml,%3Csvg width='60' height='60' viewBox='0 0 60 60' xmlns='http://www.w3.org/2000/svg'%3E%3Cg fill='none' fill-rule='evenodd'%3E%3Cg fill='%23FF4B6E' fill-opacity='0.04'%3E%3Cpath d='M36 34v-4h-2v4h-4v2h4v4h2v-4h4v-2h-4zm0-30V0h-2v4h-4v2h4v4h2V6h4V4h-4zM6 34v-4H4v4H0v2h4v4h2v-4h4v-2H6zM6 4V0H4v4H0v2h4v4h2V6h4V4H6z'/%3E%3C/g%3E%3C/g%3E%3C/svg%3E"); }
  .hero-inner { max-width: 1200px; margin: 0 auto; padding: 60px 20px; display: grid; grid-template-columns: 1fr 1fr; gap: 60px; align-items: center; width: 100%; position: relative; z-index: 1; }
  .hero-tag { display: inline-flex; align-items: center; gap: 8px; background: rgba(255,75,110,0.08); color: var(--coral); font-size: 13px; font-weight: 600; padding: 6px 14px; border-radius: 99px; margin-bottom: 20px; border: 1px solid rgba(255,75,110,0.15); }
  .hero h1 { font-family: 'Playfair Display', serif; font-size: clamp(40px, 5vw, 64px); font-weight: 800; line-height: 1.1; color: var(--navy); margin-bottom: 20px; }
  .hero h1 em { font-style: normal; color: var(--coral); }
  .hero p { font-size: 17px; color: var(--gray-600); line-height: 1.7; margin-bottom: 32px; max-width: 480px; }
  .hero-actions { display: flex; gap: 12px; flex-wrap: wrap; }
  .btn-large { padding: 14px 28px; border-radius: 14px; font-family: 'DM Sans', sans-serif; font-size: 16px; font-weight: 600; cursor: pointer; transition: all 0.2s; border: none; }
  .btn-large.coral { background: var(--coral); color: white; box-shadow: 0 4px 16px rgba(255,75,110,0.4); }
  .btn-large.coral:hover { background: var(--coral-dark); transform: translateY(-2px); box-shadow: 0 8px 24px rgba(255,75,110,0.45); }
  .btn-large.outline { background: white; color: var(--navy); border: 2px solid var(--gray-200); }
  .btn-large.outline:hover { border-color: var(--coral); color: var(--coral); }
  .btn-large.teal { background: linear-gradient(135deg, var(--teal), var(--teal-dark)); color: white; box-shadow: 0 4px 16px rgba(14,165,160,0.35); }
  .btn-large.teal:hover { opacity: 0.92; transform: translateY(-2px); }
  .hero-stats { display: flex; gap: 32px; margin-top: 40px; }
  .hero-stat-num { font-family: 'Playfair Display', serif; font-size: 28px; font-weight: 700; color: var(--navy); }
  .hero-stat-label { font-size: 13px; color: var(--gray-600); }
  .hero-cards { position: relative; height: 480px; }
  .hero-card { position: absolute; border-radius: 24px; overflow: hidden; box-shadow: var(--shadow-lg); }
  .hero-card.main { width: 260px; height: 360px; top: 40px; left: 50%; transform: translateX(-50%); z-index: 3; }
  .hero-card.back { width: 240px; height: 330px; top: 20px; left: 50%; transform: translateX(-120%) rotate(-8deg); z-index: 2; opacity: 0.85; }
  .hero-card.back2 { width: 240px; height: 330px; top: 20px; left: 50%; transform: translateX(20%) rotate(8deg); z-index: 2; opacity: 0.85; }
  .hero-card img { width: 100%; height: 100%; object-fit: cover; }
  .hero-card-overlay { position: absolute; bottom: 0; left: 0; right: 0; background: linear-gradient(to top, rgba(13,27,42,0.9), transparent); padding: 20px 16px 16px; color: white; }
  .hero-card-name { font-family: 'Playfair Display', serif; font-size: 20px; font-weight: 700; }
  .hero-card-loc { font-size: 13px; opacity: 0.8; margin-top: 2px; }
  .hero-like-btn { position: absolute; bottom: -20px; left: 50%; transform: translateX(-50%); z-index: 10; width: 52px; height: 52px; border-radius: 50%; background: white; border: 3px solid var(--coral); display: flex; align-items: center; justify-content: center; font-size: 22px; box-shadow: 0 4px 16px rgba(255,75,110,0.3); cursor: pointer; transition: transform 0.2s; }
  .hero-like-btn:hover { transform: translateX(-50%) scale(1.1); }

  /* ── DISCOVERY ── */
  .discovery-layout { display: grid; grid-template-columns: 300px 1fr; gap: 24px; align-items: start; }
  .filter-card { background: white; border-radius: var(--radius); padding: 20px; box-shadow: var(--shadow); position: sticky; top: 84px; }
  .filter-title { font-family: 'Playfair Display', serif; font-size: 17px; font-weight: 700; margin-bottom: 16px; color: var(--navy); }
  .filter-group { margin-bottom: 16px; }
  .filter-label { font-size: 12px; font-weight: 600; color: var(--gray-600); text-transform: uppercase; letter-spacing: 0.5px; margin-bottom: 8px; }
  .filter-select, .filter-input { width: 100%; padding: 10px 12px; border-radius: 10px; border: 1.5px solid var(--gray-200); font-family: 'DM Sans', sans-serif; font-size: 14px; color: var(--navy); background: white; outline: none; transition: border-color 0.15s; }
  .filter-select:focus, .filter-input:focus { border-color: var(--coral); }
  .range-value { font-size: 13px; color: var(--coral); font-weight: 600; text-align: right; margin-top: 4px; }
  input[type=range] { width: 100%; accent-color: var(--coral); cursor: pointer; }
  .profile-grid { display: grid; grid-template-columns: repeat(auto-fill, minmax(260px, 1fr)); gap: 20px; }
  .profile-card { background: white; border-radius: 20px; overflow: hidden; box-shadow: var(--shadow); transition: transform 0.2s, box-shadow 0.2s; cursor: pointer; }
  .profile-card:hover { transform: translateY(-4px); box-shadow: var(--shadow-lg); }
  .profile-card-img { position: relative; height: 280px; overflow: hidden; }
  .profile-card-img img { width: 100%; height: 100%; object-fit: cover; transition: transform 0.4s; }
  .profile-card:hover .profile-card-img img { transform: scale(1.04); }
  .profile-card-badges { position: absolute; top: 12px; left: 12px; display: flex; gap: 6px; }
  .badge-online { background: #22C55E; color: white; font-size: 11px; font-weight: 700; padding: 3px 8px; border-radius: 99px; }
  .badge-verified-icon { background: linear-gradient(135deg, var(--teal), var(--teal-dark)); color: white; font-size: 11px; font-weight: 700; padding: 3px 8px; border-radius: 99px; display: flex; align-items: center; gap: 4px; }
  .profile-card-body { padding: 16px; }
  .profile-card-name { font-family: 'Playfair Display', serif; font-size: 18px; font-weight: 700; color: var(--navy); }
  .profile-card-meta { font-size: 13px; color: var(--gray-600); margin-top: 3px; }
  .profile-card-bio { font-size: 13px; color: var(--gray-800); margin-top: 8px; line-height: 1.5; }
  .profile-card-actions { display: flex; gap: 8px; margin-top: 12px; }
  .btn-skip { flex: 1; background: var(--gray-100); border: none; border-radius: 99px; padding: 10px; font-size: 18px; cursor: pointer; transition: background 0.15s; }
  .btn-skip:hover { background: var(--gray-200); }
  .btn-like { flex: 2; background: linear-gradient(135deg, var(--coral), var(--coral-dark)); color: white; border: none; border-radius: 99px; padding: 10px 20px; font-family: 'DM Sans', sans-serif; font-size: 14px; font-weight: 600; cursor: pointer; display: flex; align-items: center; justify-content: center; gap: 6px; transition: opacity 0.15s; }
  .btn-like:hover { opacity: 0.9; }
  .btn-like.liked { background: var(--gray-200); color: var(--gray-600); }

  /* ── PROFILE DETAIL MODAL ── */
  .modal-overlay { position: fixed; inset: 0; background: rgba(13,27,42,0.6); z-index: 200; display: flex; align-items: center; justify-content: center; padding: 20px; backdrop-filter: blur(4px); animation: fadeIn 0.2s; }
  @keyframes fadeIn { from { opacity: 0; } to { opacity: 1; } }
  .modal-card { background: white; border-radius: 24px; max-width: 480px; width: 100%; max-height: 90vh; overflow-y: auto; box-shadow: 0 24px 80px rgba(0,0,0,0.2); animation: slideUp 0.25s; }
  @keyframes slideUp { from { transform: translateY(30px); opacity: 0; } to { transform: translateY(0); opacity: 1; } }
  .modal-photos { position: relative; height: 360px; }
  .modal-photos img { width: 100%; height: 100%; object-fit: cover; border-radius: 24px 24px 0 0; }
  .modal-photo-dots { position: absolute; bottom: 12px; left: 50%; transform: translateX(-50%); display: flex; gap: 5px; }
  .photo-dot { width: 6px; height: 6px; border-radius: 50%; background: rgba(255,255,255,0.5); cursor: pointer; transition: background 0.15s; }
  .photo-dot.active { background: white; }
  .modal-close { position: absolute; top: 12px; right: 12px; background: rgba(255,255,255,0.9); border: none; border-radius: 50%; width: 36px; height: 36px; font-size: 18px; cursor: pointer; display: flex; align-items: center; justify-content: center; }
  .modal-body { padding: 24px; }
  .modal-name { font-family: 'Playfair Display', serif; font-size: 28px; font-weight: 800; color: var(--navy); }
  .modal-meta { font-size: 14px; color: var(--gray-600); margin-top: 4px; }
  .modal-prompts { margin-top: 20px; display: flex; flex-direction: column; gap: 14px; }
  .prompt-card { background: var(--gray-100); border-radius: 14px; padding: 16px; }
  .prompt-q { font-size: 12px; font-weight: 600; color: var(--gray-600); text-transform: uppercase; letter-spacing: 0.5px; margin-bottom: 6px; }
  .prompt-a { font-size: 15px; color: var(--navy); line-height: 1.5; }
  .modal-actions { display: flex; gap: 10px; margin-top: 24px; }
  .modal-btn-skip { flex: 1; background: var(--gray-100); border: none; border-radius: 12px; padding: 14px; font-size: 22px; cursor: pointer; }
  .modal-btn-like { flex: 2; background: linear-gradient(135deg, var(--coral), var(--coral-dark)); color: white; border: none; border-radius: 12px; padding: 14px; font-family: 'DM Sans', sans-serif; font-size: 15px; font-weight: 600; cursor: pointer; display: flex; align-items: center; justify-content: center; gap: 8px; }

  /* ── MATCHES ── */
  .matches-grid { display: grid; grid-template-columns: repeat(auto-fill, minmax(200px, 1fr)); gap: 16px; }
  .match-card { background: white; border-radius: 18px; overflow: hidden; box-shadow: var(--shadow); cursor: pointer; transition: transform 0.2s; position: relative; }
  .match-card:hover { transform: translateY(-3px); }
  .match-card img { width: 100%; height: 220px; object-fit: cover; }
  .match-card-body { padding: 14px; }
  .match-card-name { font-family: 'Playfair Display', serif; font-size: 16px; font-weight: 700; }
  .match-card-meta { font-size: 12px; color: var(--gray-600); margin-top: 2px; }
  .match-new-badge { position: absolute; top: 10px; right: 10px; background: var(--coral); color: white; font-size: 10px; font-weight: 700; padding: 3px 8px; border-radius: 99px; }

  /* ── CHAT ── */
  .chat-layout { display: grid; grid-template-columns: 320px 1fr; height: calc(100vh - 64px - 64px); border-radius: var(--radius); overflow: hidden; box-shadow: var(--shadow-lg); }
  .chat-sidebar { background: white; border-right: 1px solid var(--gray-200); display: flex; flex-direction: column; overflow: hidden; }
  .chat-sidebar-header { padding: 20px; border-bottom: 1px solid var(--gray-200); }
  .chat-sidebar-title { font-family: 'Playfair Display', serif; font-size: 18px; font-weight: 700; }
  .chat-list { overflow-y: auto; flex: 1; }
  .chat-item { display: flex; align-items: center; gap: 12px; padding: 14px 20px; cursor: pointer; transition: background 0.15s; border-bottom: 1px solid var(--gray-100); }
  .chat-item:hover { background: var(--gray-100); }
  .chat-item.active { background: rgba(255,75,110,0.05); border-left: 3px solid var(--coral); }
  .chat-avatar { width: 48px; height: 48px; border-radius: 50%; object-fit: cover; flex-shrink: 0; }
  .chat-item-name { font-weight: 600; font-size: 14px; color: var(--navy); }
  .chat-item-preview { font-size: 13px; color: var(--gray-600); margin-top: 2px; white-space: nowrap; overflow: hidden; text-overflow: ellipsis; max-width: 160px; }
  .chat-item-time { font-size: 11px; color: var(--gray-400); margin-left: auto; flex-shrink: 0; }
  .chat-main { background: var(--gray-100); display: flex; flex-direction: column; }
  .chat-header { background: white; padding: 16px 20px; border-bottom: 1px solid var(--gray-200); display: flex; align-items: center; gap: 12px; }
  .chat-header-name { font-family: 'Playfair Display', serif; font-size: 18px; font-weight: 700; }
  .chat-header-meta { font-size: 13px; color: var(--gray-600); }
  .chat-messages { flex: 1; overflow-y: auto; padding: 20px; display: flex; flex-direction: column; gap: 10px; }
  .msg { max-width: 70%; padding: 12px 16px; border-radius: 16px; font-size: 14px; line-height: 1.5; }
  .msg.me { align-self: flex-end; background: var(--coral); color: white; border-bottom-right-radius: 4px; }
  .msg.them { align-self: flex-start; background: white; color: var(--navy); border-bottom-left-radius: 4px; box-shadow: 0 1px 4px rgba(0,0,0,0.06); }
  .msg-time { font-size: 10px; margin-top: 4px; opacity: 0.6; text-align: right; }
  .chat-input-bar { background: white; padding: 16px 20px; border-top: 1px solid var(--gray-200); display: flex; gap: 10px; align-items: center; }
  .chat-input { flex: 1; padding: 12px 16px; border-radius: 24px; border: 1.5px solid var(--gray-200); font-family: 'DM Sans', sans-serif; font-size: 14px; outline: none; transition: border-color 0.15s; }
  .chat-input:focus { border-color: var(--coral); }
  .chat-send-btn { background: var(--coral); color: white; border: none; width: 44px; height: 44px; border-radius: 50%; cursor: pointer; font-size: 18px; display: flex; align-items: center; justify-content: center; transition: background 0.15s; flex-shrink: 0; }
  .chat-send-btn:hover { background: var(--coral-dark); }
  .chat-limit-banner { background: rgba(255,75,110,0.08); border: 1px solid rgba(255,75,110,0.2); border-radius: 10px; padding: 12px 16px; margin: 12px 20px 0; text-align: center; font-size: 13px; color: var(--coral); font-weight: 500; }
  .chat-empty { flex: 1; display: flex; flex-direction: column; align-items: center; justify-content: center; color: var(--gray-400); gap: 12px; }
  .chat-empty-icon { font-size: 48px; }
  .chat-empty-text { font-size: 15px; font-weight: 500; }

  /* ── WHO LIKED ME ── */
  .liked-grid { display: grid; grid-template-columns: repeat(auto-fill, minmax(200px, 1fr)); gap: 16px; }
  .liked-card { background: white; border-radius: 18px; overflow: hidden; box-shadow: var(--shadow); position: relative; }
  .liked-card img { width: 100%; height: 220px; object-fit: cover; }
  .liked-card.blurred img { filter: blur(18px); }
  .liked-card-body { padding: 14px; }
  .liked-unlock-btn { position: absolute; top: 50%; left: 50%; transform: translate(-50%, -50%); background: white; border: none; border-radius: 14px; padding: 10px 18px; font-family: 'DM Sans', sans-serif; font-size: 13px; font-weight: 600; cursor: pointer; box-shadow: 0 4px 20px rgba(0,0,0,0.2); display: flex; align-items: center; gap: 6px; color: var(--navy); white-space: nowrap; }

  /* ── PROFILE PAGE ── */
  .profile-page-layout { display: grid; grid-template-columns: 360px 1fr; gap: 24px; align-items: start; }
  .profile-sidebar-card { background: white; border-radius: 20px; padding: 24px; box-shadow: var(--shadow); }
  .profile-avatar-wrap { position: relative; width: 100px; height: 100px; margin: 0 auto 16px; }
  .profile-avatar { width: 100%; height: 100%; border-radius: 50%; object-fit: cover; border: 3px solid white; box-shadow: 0 4px 16px rgba(0,0,0,0.12); }
  .profile-verified-badge { position: absolute; bottom: 4px; right: 4px; width: 24px; height: 24px; background: linear-gradient(135deg, var(--teal), var(--teal-dark)); border-radius: 50%; display: flex; align-items: center; justify-content: center; font-size: 12px; border: 2px solid white; }
  .profile-name-row { text-align: center; }
  .profile-name { font-family: 'Playfair Display', serif; font-size: 22px; font-weight: 700; }
  .profile-meta { font-size: 13px; color: var(--gray-600); margin-top: 4px; }
  .profile-stats { display: grid; grid-template-columns: 1fr 1fr 1fr; gap: 8px; margin-top: 20px; }
  .profile-stat { text-align: center; background: var(--gray-100); border-radius: 12px; padding: 12px 8px; }
  .profile-stat-num { font-family: 'Playfair Display', serif; font-size: 20px; font-weight: 700; color: var(--navy); }
  .profile-stat-label { font-size: 11px; color: var(--gray-600); margin-top: 2px; }
  .profile-main-card { background: white; border-radius: 20px; padding: 24px; box-shadow: var(--shadow); }
  .section-title { font-family: 'Playfair Display', serif; font-size: 17px; font-weight: 700; margin-bottom: 16px; color: var(--navy); display: flex; align-items: center; gap: 8px; }
  .photo-grid { display: grid; grid-template-columns: repeat(4, 1fr); gap: 10px; }
  .photo-slot { aspect-ratio: 1; border-radius: 12px; overflow: hidden; background: var(--gray-100); border: 2px dashed var(--gray-200); display: flex; align-items: center; justify-content: center; cursor: pointer; transition: border-color 0.15s; position: relative; }
  .photo-slot:hover { border-color: var(--coral); }
  .photo-slot img { width: 100%; height: 100%; object-fit: cover; }
  .photo-slot-add { font-size: 24px; color: var(--gray-400); }
  .form-group { margin-bottom: 16px; }
  .form-label { font-size: 12px; font-weight: 600; color: var(--gray-600); text-transform: uppercase; letter-spacing: 0.5px; margin-bottom: 6px; display: block; }
  .form-input, .form-textarea, .form-select { width: 100%; padding: 10px 14px; border: 1.5px solid var(--gray-200); border-radius: 10px; font-family: 'DM Sans', sans-serif; font-size: 14px; color: var(--navy); outline: none; transition: border-color 0.15s; background: white; }
  .form-input:focus, .form-textarea:focus, .form-select:focus { border-color: var(--coral); }
  .form-textarea { resize: vertical; min-height: 80px; }
  .save-btn { background: var(--coral); color: white; border: none; padding: 12px 24px; border-radius: 12px; font-family: 'DM Sans', sans-serif; font-size: 15px; font-weight: 600; cursor: pointer; transition: background 0.15s; }
  .save-btn:hover { background: var(--coral-dark); }

  /* ── ACCOUNT PAGE ── */
  .account-card { background: white; border-radius: 20px; padding: 28px; box-shadow: var(--shadow); max-width: 540px; margin-bottom: 20px; }
  .account-title { font-family: 'Playfair Display', serif; font-size: 20px; font-weight: 700; margin-bottom: 20px; }
  .plan-current { background: linear-gradient(135deg, var(--teal), var(--teal-dark)); border-radius: 16px; padding: 20px; color: white; margin-bottom: 20px; }
  .plan-name { font-size: 18px; font-weight: 700; }
  .plan-perks { margin-top: 12px; display: flex; flex-direction: column; gap: 6px; }
  .plan-perk { font-size: 13px; opacity: 0.9; display: flex; align-items: center; gap: 6px; }
  .verify-plan { background: linear-gradient(135deg, var(--teal-light), #D1F0EF); border: 2px solid var(--teal); border-radius: 16px; padding: 20px; }
  .verify-plan-title { font-family: 'Playfair Display', serif; font-size: 18px; font-weight: 700; color: var(--navy); }
  .verify-plan-perks { margin-top: 12px; display: flex; flex-direction: column; gap: 6px; }
  .verify-plan-perk { font-size: 13px; color: var(--gray-800); display: flex; align-items: center; gap: 6px; }
  .verify-btn-cta { margin-top: 16px; background: linear-gradient(135deg, var(--teal), var(--teal-dark)); color: white; border: none; padding: 12px 24px; border-radius: 12px; font-family: 'DM Sans', sans-serif; font-size: 15px; font-weight: 600; cursor: pointer; width: 100%; transition: opacity 0.15s; }
  .verify-btn-cta:hover { opacity: 0.9; }
  .auth-form { display: flex; flex-direction: column; gap: 14px; }
  .auth-divider { text-align: center; font-size: 13px; color: var(--gray-600); position: relative; }
  .auth-divider::before, .auth-divider::after { content: ''; position: absolute; top: 50%; width: calc(50% - 20px); height: 1px; background: var(--gray-200); }
  .auth-divider::before { left: 0; }
  .auth-divider::after { right: 0; }

  /* ── IDENTITY VERIFY MODAL ── */
  .verify-modal { background: white; border-radius: 24px; max-width: 480px; width: 100%; padding: 0; text-align: center; box-shadow: 0 24px 80px rgba(0,0,0,0.25); animation: slideUp 0.25s; overflow: hidden; }
  .verify-modal-header { background: linear-gradient(135deg, var(--teal), var(--teal-dark)); padding: 32px 32px 24px; color: white; }
  .verify-modal-icon { font-size: 44px; margin-bottom: 12px; }
  .verify-modal-title { font-family: 'Playfair Display', serif; font-size: 24px; font-weight: 800; margin-bottom: 6px; }
  .verify-modal-subtitle { font-size: 14px; opacity: 0.9; line-height: 1.5; }
  .verify-modal-body { padding: 28px 32px 32px; }
  .verify-reason-tag { display: inline-flex; align-items: center; gap: 6px; background: rgba(14,165,160,0.1); color: var(--teal-dark); font-size: 13px; font-weight: 600; padding: 6px 14px; border-radius: 99px; margin-bottom: 20px; border: 1px solid rgba(14,165,160,0.2); }
  .verify-steps { text-align: left; display: flex; flex-direction: column; gap: 14px; margin-bottom: 24px; }
  .verify-step { display: flex; align-items: flex-start; gap: 14px; }
  .verify-step-num { width: 32px; height: 32px; border-radius: 50%; background: linear-gradient(135deg, var(--teal), var(--teal-dark)); color: white; font-size: 14px; font-weight: 700; display: flex; align-items: center; justify-content: center; flex-shrink: 0; }
  .verify-step-text { padding-top: 6px; }
  .verify-step-title { font-size: 14px; font-weight: 600; color: var(--navy); margin-bottom: 2px; }
  .verify-step-desc { font-size: 12px; color: var(--gray-600); line-height: 1.4; }
  .verify-perks { background: var(--gray-100); border-radius: 14px; padding: 16px 18px; margin-bottom: 22px; text-align: left; display: flex; flex-direction: column; gap: 8px; }
  .verify-perk { font-size: 13px; color: var(--navy); display: flex; align-items: center; gap: 8px; }
  .verify-perk-icon { color: var(--teal); font-weight: 700; }
  .verify-modal-btn { width: 100%; padding: 15px; border-radius: 14px; background: linear-gradient(135deg, var(--teal), var(--teal-dark)); color: white; border: none; font-family: 'DM Sans', sans-serif; font-size: 16px; font-weight: 700; cursor: pointer; box-shadow: 0 4px 16px rgba(14,165,160,0.35); margin-bottom: 10px; transition: opacity 0.15s; }
  .verify-modal-btn:hover { opacity: 0.92; }
  .verify-modal-dismiss { background: none; border: none; font-size: 14px; color: var(--gray-600); cursor: pointer; text-decoration: underline; }
  .verify-trust { font-size: 11px; color: var(--gray-400); margin-top: 12px; display: flex; align-items: center; justify-content: center; gap: 4px; }

  /* ── VERIFICATION FLOW (in-page) ── */
  .verify-flow-card { background: white; border-radius: 20px; box-shadow: var(--shadow); overflow: hidden; max-width: 540px; }
  .verify-flow-progress { height: 4px; background: var(--gray-200); }
  .verify-flow-progress-bar { height: 100%; background: linear-gradient(90deg, var(--teal), var(--teal-dark)); transition: width 0.4s; }
  .verify-flow-step { padding: 32px; }
  .verify-flow-step-header { text-align: center; margin-bottom: 28px; }
  .verify-flow-step-icon { font-size: 40px; margin-bottom: 12px; }
  .verify-flow-step-title { font-family: 'Playfair Display', serif; font-size: 22px; font-weight: 700; color: var(--navy); margin-bottom: 6px; }
  .verify-flow-step-desc { font-size: 14px; color: var(--gray-600); line-height: 1.5; }
  .id-upload-zone { border: 2px dashed var(--teal); border-radius: 14px; padding: 32px; text-align: center; cursor: pointer; transition: background 0.15s; background: var(--teal-light); margin-bottom: 20px; }
  .id-upload-zone:hover { background: #C8EDED; }
  .id-upload-icon { font-size: 36px; margin-bottom: 10px; }
  .id-upload-text { font-size: 14px; color: var(--teal-dark); font-weight: 600; margin-bottom: 4px; }
  .id-upload-sub { font-size: 12px; color: var(--gray-600); }
  .selfie-zone { border: 2px dashed var(--teal); border-radius: 50%; width: 180px; height: 180px; margin: 0 auto 20px; display: flex; flex-direction: column; align-items: center; justify-content: center; cursor: pointer; transition: background 0.15s; background: var(--teal-light); }
  .selfie-zone:hover { background: #C8EDED; }
  .review-item { display: flex; align-items: center; gap: 12px; padding: 14px; background: var(--gray-100); border-radius: 12px; margin-bottom: 10px; }
  .review-item-icon { font-size: 22px; flex-shrink: 0; }
  .review-item-label { font-size: 12px; color: var(--gray-600); }
  .review-item-value { font-size: 14px; font-weight: 600; color: var(--navy); margin-top: 1px; }
  .review-item-status { margin-left: auto; font-size: 11px; font-weight: 700; padding: 3px 8px; border-radius: 99px; }
  .status-ready { background: rgba(34,197,94,0.1); color: #15803D; }
  .status-pending { background: rgba(245,166,35,0.1); color: #92400E; }
  .verify-action-btn { width: 100%; padding: 14px; border-radius: 12px; background: linear-gradient(135deg, var(--teal), var(--teal-dark)); color: white; border: none; font-family: 'DM Sans', sans-serif; font-size: 15px; font-weight: 600; cursor: pointer; margin-top: 8px; transition: opacity 0.15s; }
  .verify-action-btn:hover { opacity: 0.9; }
  .verify-back-btn { width: 100%; padding: 12px; border-radius: 12px; background: var(--gray-100); color: var(--gray-600); border: none; font-family: 'DM Sans', sans-serif; font-size: 14px; font-weight: 500; cursor: pointer; margin-top: 8px; }
  .not-now-link { display: block; text-align: center; font-size: 13px; color: var(--gray-600); cursor: pointer; text-decoration: underline; margin-top: 12px; }

  /* ── VERIFY STATUS BADGE ── */
  .verify-status-card { border-radius: 14px; padding: 16px 20px; margin-bottom: 20px; display: flex; align-items: center; gap: 14px; }
  .verify-status-card.unverified { background: rgba(245,166,35,0.08); border: 1.5px solid rgba(245,166,35,0.25); }
  .verify-status-card.verified { background: rgba(14,165,160,0.08); border: 1.5px solid rgba(14,165,160,0.2); }
  .verify-status-card.pending { background: rgba(99,102,241,0.08); border: 1.5px solid rgba(99,102,241,0.2); }

  /* ── AD VIDEO BANNER ── */
  .ad-banner { background: linear-gradient(135deg, #1E2D3D, #0D1B2A); border-radius: 14px; padding: 18px 24px; display: flex; align-items: center; gap: 16px; margin-bottom: 20px; color: white; }
  .ad-banner-icon { font-size: 28px; flex-shrink: 0; }
  .ad-banner-text { flex: 1; font-size: 13px; opacity: 0.8; }
  .ad-banner-title { font-weight: 600; font-size: 14px; margin-bottom: 3px; }
  .ad-banner-close { background: rgba(255,255,255,0.1); border: none; color: white; width: 28px; height: 28px; border-radius: 50%; cursor: pointer; font-size: 14px; display: flex; align-items: center; justify-content: center; flex-shrink: 0; }
  .ad-bar { background: rgba(255,75,110,0.06); border: 1px solid rgba(255,75,110,0.15); border-radius: 10px; padding: 10px 16px; font-size: 12px; color: var(--gray-600); text-align: center; margin-bottom: 16px; }

  /* ── FOOTER ── */
  .footer { background: var(--navy); color: rgba(255,255,255,0.7); padding: 40px 20px 24px; margin-top: 60px; }
  .footer-inner { max-width: 1200px; margin: 0 auto; }
  .footer-top { display: grid; grid-template-columns: 200px 1fr; gap: 40px; padding-bottom: 32px; border-bottom: 1px solid rgba(255,255,255,0.1); }
  .footer-logo-text { font-family: 'Playfair Display', serif; font-weight: 800; font-size: 22px; color: white; }
  .footer-logo-text span { color: var(--coral); }
  .footer-tagline { font-size: 13px; margin-top: 8px; line-height: 1.5; }
  .footer-links { display: grid; grid-template-columns: repeat(3, 1fr); gap: 16px; }
  .footer-link-group h4 { color: white; font-size: 13px; font-weight: 600; text-transform: uppercase; letter-spacing: 0.5px; margin-bottom: 12px; }
  .footer-link { display: block; font-size: 13px; color: rgba(255,255,255,0.6); text-decoration: none; margin-bottom: 8px; transition: color 0.15s; cursor: pointer; }
  .footer-link:hover { color: white; }
  .footer-bottom { display: flex; align-items: center; justify-content: space-between; padding-top: 20px; font-size: 12px; flex-wrap: wrap; gap: 8px; }
  .footer-legal { display: flex; gap: 16px; }

  /* ── PAGE HEADER ── */
  .page-header { margin-bottom: 28px; }
  .page-title { font-family: 'Playfair Display', serif; font-size: 30px; font-weight: 800; color: var(--navy); }
  .page-subtitle { font-size: 15px; color: var(--gray-600); margin-top: 4px; }

  /* ── TOAST ── */
  .toast { position: fixed; bottom: 24px; left: 50%; transform: translateX(-50%); background: var(--navy); color: white; padding: 14px 22px; border-radius: 12px; font-size: 14px; font-weight: 500; z-index: 500; box-shadow: 0 8px 32px rgba(0,0,0,0.2); animation: toastIn 0.3s; display: flex; align-items: center; gap: 10px; }
  @keyframes toastIn { from { opacity: 0; transform: translateX(-50%) translateY(16px); } to { opacity: 1; transform: translateX(-50%) translateY(0); } }
  .toast-match { background: linear-gradient(135deg, var(--coral), var(--coral-dark)); }
  .toast-verified { background: linear-gradient(135deg, var(--teal), var(--teal-dark)); }

  /* ── EMPTY STATE ── */
  .empty-state { text-align: center; padding: 60px 20px; color: var(--gray-600); }
  .empty-state-icon { font-size: 52px; margin-bottom: 16px; }
  .empty-state-title { font-family: 'Playfair Display', serif; font-size: 22px; font-weight: 700; color: var(--navy); margin-bottom: 8px; }
  .empty-state-text { font-size: 15px; line-height: 1.6; max-width: 360px; margin: 0 auto 24px; }

  /* ── MOBILE NAV ── */
  .mobile-nav { display: none; position: fixed; bottom: 0; left: 0; right: 0; background: white; border-top: 1px solid var(--gray-200); z-index: 100; padding: 8px 0 env(safe-area-inset-bottom); }
  .mobile-nav-inner { display: flex; justify-content: space-around; }
  .mobile-nav-btn { background: none; border: none; cursor: pointer; display: flex; flex-direction: column; align-items: center; gap: 3px; padding: 6px 12px; color: var(--gray-600); font-family: 'DM Sans', sans-serif; font-size: 10px; font-weight: 500; transition: color 0.15s; }
  .mobile-nav-btn.active { color: var(--coral); }
  .mobile-nav-btn .icon { font-size: 20px; }

  /* ── RESPONSIVE ── */
  @media (max-width: 900px) {
    .hero-inner { grid-template-columns: 1fr; text-align: center; }
    .hero-cards { display: none; }
    .hero-actions { justify-content: center; }
    .hero-stats { justify-content: center; }
    .discovery-layout { grid-template-columns: 1fr; }
    .filter-card { position: static; }
    .profile-page-layout { grid-template-columns: 1fr; }
    .chat-layout { grid-template-columns: 1fr; height: calc(100vh - 64px - 56px); }
    .chat-sidebar { display: none; }
    .footer-top { grid-template-columns: 1fr; }
    .footer-links { grid-template-columns: repeat(2, 1fr); }
    .nav-links { display: none; }
    .hamburger { display: block; }
    .mobile-nav { display: block; }
    .main { padding-bottom: 60px; }
    .photo-grid { grid-template-columns: repeat(2, 1fr); }
  }
  @media (max-width: 480px) {
    .profile-grid { grid-template-columns: repeat(2, 1fr); }
    .matches-grid { grid-template-columns: repeat(2, 1fr); }
    .liked-grid { grid-template-columns: repeat(2, 1fr); }
    .hero-stat-num { font-size: 22px; }
    .modal-card { max-height: 95vh; }
    .footer-links { grid-template-columns: 1fr; }
    .verify-modal-body { padding: 20px; }
  }
`;

const STATES = ["AL","AK","AZ","AR","CA","CO","CT","DE","FL","GA","HI","ID","IL","IN","IA","KS","KY","LA","ME","MD","MA","MI","MN","MS","MO","MT","NE","NV","NH","NJ","NM","NY","NC","ND","OH","OK","OR","PA","RI","SC","SD","TN","TX","UT","VT","VA","WA","WV","WI","WY"];

// ─── TOAST ───────────────────────────────────────────────────────────────────
function Toast({ msg, type, onDone }) {
  useEffect(() => { const t = setTimeout(onDone, 2800); return () => clearTimeout(t); }, [onDone]);
  return <div className={`toast ${type === "match" ? "toast-match" : type === "verified" ? "toast-verified" : ""}`}>{msg}</div>;
}

// ─── IDENTITY VERIFICATION MODAL ─────────────────────────────────────────────
function VerifyModal({ reason, onClose, onStartVerify }) {
  const reasonText = {
    likes: "You've used all 10 free Likes for today.",
    messages: "You've reached your 2 free messages for today.",
    wholiked: "This feature is reserved for verified members.",
    general: "Unlock the full MeetMe experience.",
  };
  return (
    <div className="modal-overlay" onClick={e => e.target === e.currentTarget && onClose()}>
      <div className="verify-modal">
        <div className="verify-modal-header">
          <div className="verify-modal-icon">🛡️</div>
          <div className="verify-modal-title">Verify Your Identity</div>
          <div className="verify-modal-subtitle">MeetMe requires identity verification to keep our community safe and authentic.</div>
        </div>
        <div className="verify-modal-body">
          <div className="verify-reason-tag">⚠️ {reasonText[reason] || reasonText.general}</div>
          <div className="verify-steps">
            <div className="verify-step">
              <div className="verify-step-num">1</div>
              <div className="verify-step-text">
                <div className="verify-step-title">Upload a government-issued ID</div>
                <div className="verify-step-desc">Driver's license, passport, or state ID — front side only.</div>
              </div>
            </div>
            <div className="verify-step">
              <div className="verify-step-num">2</div>
              <div className="verify-step-text">
                <div className="verify-step-title">Take a quick selfie</div>
                <div className="verify-step-desc">We'll match your face to your ID using secure AI (no humans see your data).</div>
              </div>
            </div>
            <div className="verify-step">
              <div className="verify-step-num">3</div>
              <div className="verify-step-text">
                <div className="verify-step-title">Get verified in under 2 minutes</div>
                <div className="verify-step-desc">Instant approval in most cases. Your ID is never stored after verification.</div>
              </div>
            </div>
          </div>
          <div className="verify-perks">
            <div style={{ fontSize: 12, fontWeight: 700, color: "var(--gray-600)", textTransform: "uppercase", letterSpacing: "0.5px", marginBottom: 6 }}>Unlocked after verification</div>
            {["Unlimited Likes every day","Unlimited messages","See who liked you (unblurred)","✅ Verified badge on your profile","📢 Only 1 ad per day (vs 2 for unverified)"].map(p => (
              <div key={p} className="verify-perk"><span className="verify-perk-icon">✓</span>{p}</div>
            ))}
          </div>
          <button className="verify-modal-btn" onClick={onStartVerify}>🛡️ Start Verification — It's Free</button>
          <button className="verify-modal-dismiss" onClick={onClose}>Maybe later</button>
          <div className="verify-trust">🔒 256-bit encrypted · GDPR compliant · ID deleted after verification</div>
        </div>
      </div>
    </div>
  );
}

// ─── IN-PAGE VERIFICATION FLOW ────────────────────────────────────────────────
function VerificationFlow({ onComplete, onCancel }) {
  const [step, setStep] = useState(0); // 0=intro, 1=ID upload, 2=selfie, 3=review, 4=success
  const [idUploaded, setIdUploaded] = useState(false);
  const [selfieUploaded, setSelfieUploaded] = useState(false);
  const [processing, setProcessing] = useState(false);

  const progress = [0, 33, 66, 90, 100][step];

  function handleSubmit() {
    setProcessing(true);
    setTimeout(() => { setProcessing(false); setStep(4); }, 2200);
  }

  if (step === 4) return (
    <div className="verify-flow-card">
      <div className="verify-flow-step" style={{ textAlign: "center", padding: "48px 32px" }}>
        <div style={{ fontSize: 64, marginBottom: 16 }}>🎉</div>
        <div style={{ fontFamily: "'Playfair Display', serif", fontSize: 26, fontWeight: 800, color: "var(--navy)", marginBottom: 12 }}>Identity Verified!</div>
        <div style={{ fontSize: 15, color: "var(--gray-600)", lineHeight: 1.6, marginBottom: 32 }}>
          Your account is now verified. You have unlimited access and your Verified badge is live on your profile.
        </div>
        <div style={{ background: "linear-gradient(135deg,var(--teal-light),#C8EDED)", border: "2px solid var(--teal)", borderRadius: 16, padding: "20px 24px", marginBottom: 28 }}>
          <div style={{ fontFamily: "'Playfair Display', serif", fontSize: 18, fontWeight: 700, color: "var(--navy)", marginBottom: 12 }}>Your new benefits</div>
          {["♾️  Unlimited Likes every day","💌  Unlimited messages","👀  See who liked you","✅  Verified badge on your profile","📢  Only 1 ad per day"].map(p => (
            <div key={p} style={{ fontSize: 14, color: "var(--navy)", display: "flex", alignItems: "center", gap: 8, marginBottom: 7 }}>
              <span style={{ color: "var(--teal)", fontWeight: 700 }}>✓</span>{p.slice(p.indexOf(' ')+1)}
            </div>
          ))}
        </div>
        <button className="verify-action-btn" onClick={onComplete}>🚀 Start Matching</button>
      </div>
    </div>
  );

  return (
    <div className="verify-flow-card">
      <div className="verify-flow-progress"><div className="verify-flow-progress-bar" style={{ width: `${progress}%` }} /></div>
      <div className="verify-flow-step">
        {step === 0 && (
          <>
            <div className="verify-flow-step-header">
              <div className="verify-flow-step-icon">🛡️</div>
              <div className="verify-flow-step-title">Verify Your Identity</div>
              <div className="verify-flow-step-desc">This takes less than 2 minutes. Your information is encrypted and your ID is permanently deleted after the check.</div>
            </div>
            <div style={{ display: "flex", flexDirection: "column", gap: 10, marginBottom: 24 }}>
              {[["🪪","Government-issued ID","Driver's license, passport, or state ID"],["🤳","Live selfie","Matches your face to your ID securely"],["🔒","Zero data retention","Your ID is deleted immediately after verification"]].map(([icon, title, desc]) => (
                <div key={title} style={{ display: "flex", alignItems: "flex-start", gap: 12, padding: "12px 16px", background: "var(--gray-100)", borderRadius: 12 }}>
                  <div style={{ fontSize: 22, flexShrink: 0 }}>{icon}</div>
                  <div><div style={{ fontSize: 14, fontWeight: 600, color: "var(--navy)" }}>{title}</div><div style={{ fontSize: 12, color: "var(--gray-600)", marginTop: 2 }}>{desc}</div></div>
                </div>
              ))}
            </div>
            <button className="verify-action-btn" onClick={() => setStep(1)}>Begin Verification →</button>
            <button className="verify-back-btn" onClick={onCancel}>Cancel</button>
          </>
        )}
        {step === 1 && (
          <>
            <div className="verify-flow-step-header">
              <div className="verify-flow-step-icon">🪪</div>
              <div className="verify-flow-step-title">Upload Your ID</div>
              <div className="verify-flow-step-desc">Front side of a valid US government-issued ID. Photo or scan accepted.</div>
            </div>
            <div className="id-upload-zone" onClick={() => setIdUploaded(true)} style={{ background: idUploaded ? "rgba(14,165,160,0.12)" : "", borderColor: idUploaded ? "var(--teal)" : "" }}>
              {idUploaded ? (
                <><div className="id-upload-icon">✅</div><div className="id-upload-text" style={{ color: "var(--teal-dark)" }}>ID uploaded successfully</div><div className="id-upload-sub">Click to replace</div></>
              ) : (
                <><div className="id-upload-icon">📁</div><div className="id-upload-text">Click to upload or drag & drop</div><div className="id-upload-sub">JPG, PNG or PDF · Max 10MB</div></>
              )}
            </div>
            <div style={{ background: "rgba(245,166,35,0.08)", border: "1px solid rgba(245,166,35,0.25)", borderRadius: 10, padding: "10px 14px", fontSize: 12, color: "#92400E", marginBottom: 20 }}>
              ⚠️ Make sure all four corners of your ID are visible and the text is legible.
            </div>
            <button className="verify-action-btn" onClick={() => setStep(2)} style={{ opacity: idUploaded ? 1 : 0.5, pointerEvents: idUploaded ? "all" : "none" }}>Continue →</button>
            <button className="verify-back-btn" onClick={() => setStep(0)}>← Back</button>
          </>
        )}
        {step === 2 && (
          <>
            <div className="verify-flow-step-header">
              <div className="verify-flow-step-icon">🤳</div>
              <div className="verify-flow-step-title">Take a Selfie</div>
              <div className="verify-flow-step-desc">Look directly at the camera in good lighting. No glasses or hats.</div>
            </div>
            <div className="selfie-zone" onClick={() => setSelfieUploaded(true)} style={{ background: selfieUploaded ? "rgba(14,165,160,0.12)" : "", borderColor: selfieUploaded ? "var(--teal)" : "" }}>
              {selfieUploaded ? (
                <><div style={{ fontSize: 32 }}>✅</div><div style={{ fontSize: 12, color: "var(--teal-dark)", fontWeight: 600, marginTop: 6 }}>Selfie ready</div></>
              ) : (
                <><div style={{ fontSize: 32 }}>📷</div><div style={{ fontSize: 12, color: "var(--teal-dark)", fontWeight: 600, marginTop: 6 }}>Tap to open camera</div></>
              )}
            </div>
            <div style={{ fontSize: 12, color: "var(--gray-600)", textAlign: "center", marginBottom: 20 }}>Your face will be compared to your ID using on-device AI. No human reviewer involved.</div>
            <button className="verify-action-btn" onClick={() => setStep(3)} style={{ opacity: selfieUploaded ? 1 : 0.5, pointerEvents: selfieUploaded ? "all" : "none" }}>Continue →</button>
            <button className="verify-back-btn" onClick={() => setStep(1)}>← Back</button>
          </>
        )}
        {step === 3 && (
          <>
            <div className="verify-flow-step-header">
              <div className="verify-flow-step-icon">🔍</div>
              <div className="verify-flow-step-title">Review & Submit</div>
              <div className="verify-flow-step-desc">Please confirm the information below before we run the verification check.</div>
            </div>
            {[{ icon: "🪪", label: "Government ID", value: "Driver's License uploaded", status: "ready" }, { icon: "🤳", label: "Selfie", value: "Photo captured", status: "ready" }, { icon: "🔒", label: "Data handling", value: "Encrypted · Deleted after check", status: "ready" }].map(item => (
              <div key={item.label} className="review-item">
                <div className="review-item-icon">{item.icon}</div>
                <div style={{ flex: 1 }}>
                  <div className="review-item-label">{item.label}</div>
                  <div className="review-item-value">{item.value}</div>
                </div>
                <div className={`review-item-status status-${item.status}`}>{item.status === "ready" ? "✓ Ready" : "Pending"}</div>
              </div>
            ))}
            <div style={{ fontSize: 12, color: "var(--gray-600)", lineHeight: 1.5, margin: "16px 0", padding: "12px 14px", background: "var(--gray-100)", borderRadius: 10 }}>
              By submitting, you agree to our <span style={{ color: "var(--teal-dark)", cursor: "pointer" }}>Identity Verification Policy</span> and confirm that you are 18 years or older.
            </div>
            <button className="verify-action-btn" onClick={handleSubmit} style={{ opacity: processing ? 0.7 : 1 }}>
              {processing ? "⏳ Verifying..." : "🛡️ Submit for Verification"}
            </button>
            <button className="verify-back-btn" onClick={() => setStep(2)}>← Back</button>
          </>
        )}
      </div>
    </div>
  );
}

// ─── PROFILE DETAIL MODAL ─────────────────────────────────────────────────────
function ProfileModal({ user, onClose, onLike, onSkip }) {
  const [photoIdx, setPhotoIdx] = useState(0);
  return (
    <div className="modal-overlay" onClick={e => e.target === e.currentTarget && onClose()}>
      <div className="modal-card">
        <div className="modal-photos">
          <img src={user.photos[photoIdx]} alt={user.name} />
          <button className="modal-close" onClick={onClose}>✕</button>
          <div className="modal-photo-dots">
            {user.photos.map((_, i) => (
              <div key={i} className={`photo-dot ${i === photoIdx ? "active" : ""}`} onClick={() => setPhotoIdx(i)} />
            ))}
          </div>
        </div>
        <div className="modal-body">
          <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
            <div className="modal-name">{user.name}, {user.age}</div>
            {user.verified && <span className="badge-verified-icon">✅ Verified</span>}
          </div>
          <div className="modal-meta">📍 {user.city}, {user.state} · {user.distance}</div>
          <div className="modal-prompts">
            {user.prompts.map((p, i) => (
              <div key={i} className="prompt-card">
                <div className="prompt-q">{p.q}</div>
                <div className="prompt-a">{p.a}</div>
              </div>
            ))}
          </div>
          <div className="modal-actions">
            <button className="modal-btn-skip" onClick={() => { onSkip(user.id); onClose(); }}>✕</button>
            <button className="modal-btn-like" onClick={() => { onLike(user.id); onClose(); }}>
              ❤️ {user.liked ? "Liked!" : "Like"}
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}

// ─── AD BANNER ────────────────────────────────────────────────────────────────
function AdBanner({ onClose, isVerified }) {
  return (
    <div className="ad-banner">
      <div className="ad-banner-icon">📺</div>
      <div style={{ flex: 1 }}>
        <div className="ad-banner-title">Your Daily Ad {isVerified ? "(1 of 1)" : "(1 of 2)"}</div>
        <div className="ad-banner-text">{isVerified ? "As a verified member, you only see 1 ad per day." : "Watch a short video to continue using MeetMe for free."}</div>
        <button style={{ marginTop: 8, background: "rgba(255,255,255,0.15)", border: "none", color: "white", padding: "6px 14px", borderRadius: 99, fontSize: 12, fontWeight: 600, cursor: "pointer" }}>▶ Watch Now</button>
      </div>
      <button className="ad-banner-close" onClick={onClose}>✕</button>
    </div>
  );
}

// ─── MAIN APP ─────────────────────────────────────────────────────────────────
export default function App() {
  const [page, setPage] = useState("home");
  const [users, setUsers] = useState(SAMPLE_USERS);
  const [messages, setMessages] = useState(SAMPLE_MESSAGES);
  const [activeChat, setActiveChat] = useState(null);
  const [chatInput, setChatInput] = useState("");
  // identity verification states: false = unverified, "pending" = submitted, true = verified
  const [isVerified, setIsVerified] = useState(false);
  const [showVerifyFlow, setShowVerifyFlow] = useState(false);
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [currentUser, setCurrentUser] = useState({ name: "Alex", age: 28, city: "New York", state: "NY", bio: "Adventure seeker & coffee lover ☕", photos: ["https://randomuser.me/api/portraits/men/75.jpg","","",""] });
  const [likesLeft, setLikesLeft] = useState(10);
  const [msgsLeft, setMsgsLeft] = useState(2);
  const [showVerifyModal, setShowVerifyModal] = useState(null);
  const [toast, setToast] = useState(null);
  const [modalUser, setModalUser] = useState(null);
  const [filterState, setFilterState] = useState("All");
  const [filterDist, setFilterDist] = useState(50);
  const [showAd1, setShowAd1] = useState(true);
  const [showAd2, setShowAd2] = useState(true);
  const [authMode, setAuthMode] = useState("login");
  const [authForm, setAuthForm] = useState({ email: "", password: "", name: "" });
  const [editProfile, setEditProfile] = useState({ ...currentUser });
  const [filterMinAge, setFilterMinAge] = useState(18);
  const [filterMaxAge, setFilterMaxAge] = useState(40);
  const msgEndRef = useRef(null);

  const matches = users.filter(u => u.matched);
  const onlineCount = users.filter(u => u.online).length + 1;

  useEffect(() => {
    if (msgEndRef.current) msgEndRef.current.scrollIntoView({ behavior: "smooth" });
  }, [messages, activeChat]);

  function showToast(msg, type = "default") { setToast({ msg, type }); }

  function handleLike(id) {
    if (!isLoggedIn) { setPage("account"); return; }
    if (!isVerified && likesLeft <= 0) { setShowVerifyModal("likes"); return; }
    setUsers(prev => prev.map(u => {
      if (u.id !== id) return u;
      if (u.liked) return u;
      setTimeout(() => showToast(`🎉 It's a match with ${u.name}!`, "match"), 300);
      return { ...u, liked: true, matched: true };
    }));
    if (!isVerified) setLikesLeft(l => l - 1);
  }

  function handleSkip(id) {
    setUsers(prev => prev.filter(u => u.id !== id));
  }

  function handleSendMessage() {
    if (!isLoggedIn) { setPage("account"); return; }
    if (!isVerified && msgsLeft <= 0) { setShowVerifyModal("messages"); return; }
    if (!chatInput.trim() || !activeChat) return;
    const newMsg = { from: "me", text: chatInput.trim(), time: new Date().toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" }) };
    setMessages(prev => ({ ...prev, [activeChat]: [...(prev[activeChat] || []), newMsg] }));
    setChatInput("");
    if (!isVerified) setMsgsLeft(m => m - 1);
  }

  function handleVerifyComplete() {
    setIsVerified(true);
    setShowVerifyFlow(false);
    setShowVerifyModal(null);
    setLikesLeft(Infinity);
    setMsgsLeft(Infinity);
    showToast("✅ Identity verified! Enjoy unlimited access.", "verified");
    setPage("discover");
  }

  function handleStartVerify() {
    setShowVerifyModal(null);
    setShowVerifyFlow(true);
    setPage("account");
  }

  function handleLogin() {
    setIsLoggedIn(true);
    setCurrentUser(prev => ({ ...prev, name: authForm.name || "Alex" }));
    showToast("👋 Welcome back!");
    setPage("discover");
  }

  function handleLogout() {
    setIsLoggedIn(false);
    setPage("home");
    showToast("See you soon! 👋");
  }

  function handleSaveProfile() {
    setCurrentUser(editProfile);
    showToast("✅ Profile saved!");
  }

  const filteredUsers = users.filter(u => {
    if (filterState !== "All" && u.state !== filterState) return false;
    return true;
  });

  // ── PAGES ──────────────────────────────────────────────────────────────────

  function HomePage() {
    return (
      <>
        <div className="hero">
          <div className="hero-inner">
            <div>
              <div className="hero-tag">🛡️ 100% Verified Community</div>
              <h1>Meet <em>Real People</em>,<br />Make Real Connections</h1>
              <p>MeetMe verifies every member's identity — so you always know who you're talking to. Date with confidence across every city in the US.</p>
              <div className="hero-actions">
                <button className="btn-large coral" onClick={() => { if(!isLoggedIn) setPage("account"); else setPage("discover"); }}>🚀 Start Matching Free</button>
                <button className="btn-large outline" onClick={() => setPage("discover")}>Browse Profiles</button>
              </div>
              <div style={{ display: "flex", gap: 10, marginTop: 20, flexWrap: "wrap" }}>
                {["🛡️ ID Verified","🔒 End-to-end encrypted","⚡ Instant matching"].map(t => (
                  <div key={t} style={{ display: "flex", alignItems: "center", gap: 5, fontSize: 13, color: "var(--gray-600)", background: "white", padding: "5px 12px", borderRadius: 99, boxShadow: "var(--shadow)" }}>{t}</div>
                ))}
              </div>
              <div className="hero-stats">
                <div><div className="hero-stat-num">4.2M+</div><div className="hero-stat-label">Verified Members</div></div>
                <div><div className="hero-stat-num">92K</div><div className="hero-stat-label">Online Now</div></div>
                <div><div className="hero-stat-num">850K+</div><div className="hero-stat-label">Happy Couples</div></div>
              </div>
            </div>
            <div className="hero-cards">
              <div className="hero-card back"><img src="https://randomuser.me/api/portraits/women/33.jpg" alt="" /></div>
              <div className="hero-card back2"><img src="https://randomuser.me/api/portraits/men/52.jpg" alt="" /></div>
              <div className="hero-card main">
                <img src="https://randomuser.me/api/portraits/women/44.jpg" alt="" />
                <div className="hero-card-overlay">
                  <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
                    <div className="hero-card-name">Sophia, 26</div>
                    <span style={{ background: "var(--teal)", color: "white", fontSize: 10, fontWeight: 700, padding: "2px 7px", borderRadius: 99 }}>✅ Verified</span>
                  </div>
                  <div className="hero-card-loc">📍 Miami, FL</div>
                </div>
                <div className="hero-like-btn">❤️</div>
              </div>
            </div>
          </div>
        </div>
        <Footer />
      </>
    );
  }

  function DiscoverPage() {
    return (
      <div className="page">
        <div className="page-header">
          <div className="page-title">Find Matches</div>
          <div className="page-subtitle">Discover verified people near you — {filteredUsers.length} profiles found</div>
        </div>
        {!isVerified && showAd1 && <AdBanner onClose={() => setShowAd1(false)} isVerified={isVerified} />}
        {!isVerified && (
          <div className="ad-bar">
            🛡️ Unverified account — {likesLeft} Likes remaining today · <span style={{ color: "var(--teal-dark)", cursor: "pointer", fontWeight: 600 }} onClick={() => setShowVerifyModal("likes")}>Verify your identity for unlimited access</span>
          </div>
        )}
        {isVerified && (
          <div style={{ background: "rgba(14,165,160,0.06)", border: "1px solid rgba(14,165,160,0.2)", borderRadius: 10, padding: "10px 16px", fontSize: 13, color: "var(--teal-dark)", fontWeight: 500, marginBottom: 16, display: "flex", alignItems: "center", gap: 8 }}>
            ✅ Verified member — unlimited Likes & messages active
          </div>
        )}
        <div className="discovery-layout">
          <div className="filter-card">
            <div className="filter-title">🔍 Filters</div>
            <div className="filter-group">
              <div className="filter-label">State</div>
              <select className="filter-select" value={filterState} onChange={e => setFilterState(e.target.value)}>
                <option value="All">All States</option>
                {STATES.map(s => <option key={s} value={s}>{s}</option>)}
              </select>
            </div>
            <div className="filter-group">
              <div className="filter-label">City</div>
              <input className="filter-input" placeholder="e.g. Miami, Los Angeles..." />
            </div>
            <div className="filter-group">
              <div className="filter-label">Max Distance</div>
              <input type="range" min="1" max="100" value={filterDist} onChange={e => setFilterDist(+e.target.value)} />
              <div className="range-value">{filterDist} mi</div>
            </div>
            <div className="filter-group">
              <div className="filter-label">Age Range</div>
              <div style={{ display: "flex", gap: 8, alignItems: "center" }}>
                <input className="filter-input" type="number" value={filterMinAge} min={18} max={filterMaxAge} onChange={e => setFilterMinAge(+e.target.value)} style={{ width: 70 }} />
                <span style={{ color: "var(--gray-600)", fontSize: 13 }}>–</span>
                <input className="filter-input" type="number" value={filterMaxAge} min={filterMinAge} max={99} onChange={e => setFilterMaxAge(+e.target.value)} style={{ width: 70 }} />
              </div>
            </div>
            <div className="filter-group">
              <div className="filter-label">Looking For</div>
              <select className="filter-select">
                <option>Men & Women</option><option>Women</option><option>Men</option><option>Non-binary</option>
              </select>
            </div>
            <div className="filter-group">
              <div className="filter-label">Show Only</div>
              <select className="filter-select">
                <option>All profiles</option><option>Verified only ✅</option>
              </select>
            </div>
            {!isVerified && (
              <button className="btn-verify-nav" style={{ width: "100%", justifyContent: "center", marginTop: 8 }} onClick={() => setShowVerifyModal("general")}>
                🛡️ Verify to Unlock All
              </button>
            )}
          </div>
          <div>
            {filteredUsers.length === 0 ? (
              <div className="empty-state">
                <div className="empty-state-icon">🔭</div>
                <div className="empty-state-title">No profiles found</div>
                <div className="empty-state-text">Try adjusting your filters to discover more people.</div>
              </div>
            ) : (
              <div className="profile-grid">
                {filteredUsers.map(u => (
                  <div key={u.id} className="profile-card">
                    <div className="profile-card-img" onClick={() => setModalUser(u)}>
                      <img src={u.photos[0]} alt={u.name} />
                      <div className="profile-card-badges">
                        {u.online && <span className="badge-online">● Online</span>}
                        {u.verified && <span className="badge-verified-icon">✅ ID</span>}
                      </div>
                    </div>
                    <div className="profile-card-body">
                      <div className="profile-card-name">{u.name}, {u.age}</div>
                      <div className="profile-card-meta">📍 {u.city}, {u.state} · {u.distance}</div>
                      <div className="profile-card-bio">{u.bio}</div>
                      <div className="profile-card-actions">
                        <button className="btn-skip" onClick={() => handleSkip(u.id)}>✕</button>
                        <button className={`btn-like ${u.liked ? "liked" : ""}`} onClick={() => handleLike(u.id)}>
                          {u.liked ? "✓ Liked" : "❤️ Like"}
                        </button>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>
      </div>
    );
  }

  function MatchesPage() {
    return (
      <div className="page">
        <div className="page-header">
          <div className="page-title">Your Matches ❤️</div>
          <div className="page-subtitle">{matches.length} mutual matches — click to start chatting</div>
        </div>
        {!isVerified && showAd2 && <AdBanner onClose={() => setShowAd2(false)} isVerified={isVerified} />}
        {matches.length === 0 ? (
          <div className="empty-state">
            <div className="empty-state-icon">💝</div>
            <div className="empty-state-title">No matches yet</div>
            <div className="empty-state-text">Start liking profiles! When someone likes you back, they'll appear here.</div>
            <button className="btn-large coral" onClick={() => setPage("discover")}>Discover Profiles</button>
          </div>
        ) : (
          <div className="matches-grid">
            {matches.map(u => (
              <div key={u.id} className="match-card" onClick={() => { setActiveChat(u.id); setPage("messages"); }}>
                <img src={u.photos[0]} alt={u.name} />
                {!messages[u.id] && <div className="match-new-badge">NEW</div>}
                <div className="match-card-body">
                  <div style={{ display: "flex", alignItems: "center", gap: 6 }}>
                    <div className="match-card-name">{u.name}, {u.age}</div>
                    {u.verified && <span style={{ fontSize: 11 }}>✅</span>}
                  </div>
                  <div className="match-card-meta">📍 {u.city}, {u.state}</div>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    );
  }

  function MessagesPage() {
    const activeUser = users.find(u => u.id === activeChat);
    const activeMsgs = activeChat ? (messages[activeChat] || []) : [];
    return (
      <div className="page" style={{ paddingTop: 84, paddingBottom: 0, maxWidth: "100%" }}>
        <div style={{ maxWidth: 1200, margin: "0 auto", padding: "0 20px" }}>
          <div className="chat-layout">
            <div className="chat-sidebar">
              <div className="chat-sidebar-header">
                <div className="chat-sidebar-title">Messages</div>
              </div>
              <div className="chat-list">
                {matches.length === 0 && <div style={{ padding: 20, color: "var(--gray-600)", fontSize: 13, textAlign: "center" }}>No matches yet — go discover!</div>}
                {matches.map(u => (
                  <div key={u.id} className={`chat-item ${activeChat === u.id ? "active" : ""}`} onClick={() => setActiveChat(u.id)}>
                    <img className="chat-avatar" src={u.photos[0]} alt={u.name} />
                    <div style={{ flex: 1, minWidth: 0 }}>
                      <div className="chat-item-name">{u.name} {u.verified && "✅"}</div>
                      <div className="chat-item-preview">{(messages[u.id] || []).length ? messages[u.id][messages[u.id].length - 1].text : "Say hello! 👋"}</div>
                    </div>
                    <div className="chat-item-time">{(messages[u.id] || []).length ? messages[u.id][messages[u.id].length - 1].time : ""}</div>
                  </div>
                ))}
              </div>
            </div>
            <div className="chat-main">
              {!activeUser ? (
                <div className="chat-empty">
                  <div className="chat-empty-icon">💬</div>
                  <div className="chat-empty-text">Select a match to start chatting</div>
                </div>
              ) : (
                <>
                  <div className="chat-header">
                    <img className="chat-avatar" src={activeUser.photos[0]} alt={activeUser.name} />
                    <div>
                      <div className="chat-header-name">{activeUser.name} {activeUser.verified && "✅"}</div>
                      <div className="chat-header-meta">{activeUser.online ? "🟢 Online now" : `📍 ${activeUser.city}, ${activeUser.state}`}</div>
                    </div>
                  </div>
                  {!isVerified && msgsLeft === 0 && (
                    <div className="chat-limit-banner">
                      Daily message limit reached. <span style={{ cursor: "pointer", textDecoration: "underline", fontWeight: 700 }} onClick={() => setShowVerifyModal("messages")}>Verify your identity</span> for unlimited messages.
                    </div>
                  )}
                  <div className="chat-messages">
                    {activeMsgs.map((m, i) => (
                      <div key={i} className={`msg ${m.from}`}>
                        {m.text}
                        <div className="msg-time">{m.time}</div>
                      </div>
                    ))}
                    <div ref={msgEndRef} />
                  </div>
                  <div className="chat-input-bar">
                    <input className="chat-input" placeholder="Type a message…" value={chatInput} onChange={e => setChatInput(e.target.value)} onKeyDown={e => e.key === "Enter" && handleSendMessage()} />
                    <button className="chat-send-btn" onClick={handleSendMessage}>➤</button>
                  </div>
                </>
              )}
            </div>
          </div>
        </div>
      </div>
    );
  }

  function WhoLikedMePage() {
    const likedMe = users.slice(0, 4);
    return (
      <div className="page">
        <div className="page-header">
          <div className="page-title">Who Liked You 👀</div>
          <div className="page-subtitle">{isVerified ? `${likedMe.length} people liked your profile` : "Verify your identity to see who's interested"}</div>
        </div>
        {!isVerified && (
          <div style={{ background: "linear-gradient(135deg,var(--teal-light),#D1F0EF)", border: "2px solid rgba(14,165,160,0.3)", borderRadius: 16, padding: "20px 24px", marginBottom: 24, display: "flex", alignItems: "center", gap: 16 }}>
            <div style={{ fontSize: 36 }}>🔒</div>
            <div style={{ flex: 1 }}>
              <div style={{ fontFamily: "'Playfair Display', serif", fontSize: 18, fontWeight: 700, marginBottom: 4 }}>{likedMe.length} people liked you!</div>
              <div style={{ fontSize: 14, color: "var(--gray-600)" }}>Verify your identity to see their profiles and match instantly — it's free.</div>
            </div>
            <button className="btn-verify-nav" onClick={() => setShowVerifyModal("wholiked")}>🛡️ Verify Free</button>
          </div>
        )}
        <div className="liked-grid">
          {likedMe.map(u => (
            <div key={u.id} className={`liked-card ${!isVerified ? "blurred" : ""}`}>
              <img src={u.photos[0]} alt={u.name} />
              {!isVerified && (
                <button className="liked-unlock-btn" onClick={() => setShowVerifyModal("wholiked")}>🛡️ Verify to See</button>
              )}
              <div className="liked-card-body">
                <div className="match-card-name">{isVerified ? u.name : "????"}, {isVerified ? u.age : "??"}</div>
                <div className="match-card-meta">{isVerified ? `📍 ${u.city}, ${u.state}` : "📍 ???"}</div>
              </div>
            </div>
          ))}
        </div>
      </div>
    );
  }

  function MyProfilePage() {
    return (
      <div className="page">
        <div className="page-header">
          <div className="page-title">My Profile</div>
          <div className="page-subtitle">Customize how others see you</div>
        </div>
        <div className="profile-page-layout">
          <div>
            <div className="profile-sidebar-card">
              <div className="profile-avatar-wrap">
                <img className="profile-avatar" src={currentUser.photos[0]} alt={currentUser.name} />
                {isVerified && <div className="profile-verified-badge">✅</div>}
              </div>
              <div className="profile-name-row">
                <div className="profile-name">{currentUser.name}, {currentUser.age}</div>
                <div className="profile-meta">📍 {currentUser.city}, {currentUser.state}</div>
                {isVerified && (
                  <div style={{ marginTop: 8, display: "inline-flex", alignItems: "center", gap: 5, background: "linear-gradient(135deg,var(--teal),var(--teal-dark))", color: "white", fontSize: 12, fontWeight: 700, padding: "4px 12px", borderRadius: 99 }}>✅ Identity Verified</div>
                )}
                {!isVerified && (
                  <div style={{ marginTop: 8, display: "inline-flex", alignItems: "center", gap: 5, background: "rgba(245,166,35,0.1)", color: "#92400E", fontSize: 12, fontWeight: 600, padding: "4px 12px", borderRadius: 99, border: "1px solid rgba(245,166,35,0.3)" }}>⚠️ Not Verified</div>
                )}
              </div>
              <div className="profile-stats">
                <div className="profile-stat"><div className="profile-stat-num">{users.filter(u=>u.liked).length}</div><div className="profile-stat-label">Likes Sent</div></div>
                <div className="profile-stat"><div className="profile-stat-num">{matches.length}</div><div className="profile-stat-label">Matches</div></div>
                <div className="profile-stat"><div className="profile-stat-num">4</div><div className="profile-stat-label">Liked You</div></div>
              </div>
              {!isVerified && (
                <button className="btn-verify-nav" style={{ width: "100%", justifyContent: "center", marginTop: 16 }} onClick={() => { setShowVerifyFlow(true); }}>
                  🛡️ Verify Identity — Free
                </button>
              )}
            </div>
          </div>
          <div className="profile-main-card">
            <div className="section-title">📸 Photos <span style={{ fontSize: 13, fontWeight: 400, color: "var(--gray-600)" }}>(up to 4)</span></div>
            <div className="photo-grid">
              {[0,1,2,3].map(i => (
                <div key={i} className="photo-slot">
                  {currentUser.photos[i] ? <img src={currentUser.photos[i]} alt="" /> : <span className="photo-slot-add">＋</span>}
                </div>
              ))}
            </div>
            <div style={{ marginTop: 24 }}>
              <div className="section-title">✏️ About Me</div>
              <div className="form-group">
                <label className="form-label">Display Name</label>
                <input className="form-input" value={editProfile.name} onChange={e => setEditProfile(p => ({...p, name: e.target.value}))} />
              </div>
              <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 12 }}>
                <div className="form-group">
                  <label className="form-label">Age</label>
                  <input className="form-input" type="number" value={editProfile.age} onChange={e => setEditProfile(p => ({...p, age: +e.target.value}))} />
                </div>
                <div className="form-group">
                  <label className="form-label">State</label>
                  <select className="form-select" value={editProfile.state} onChange={e => setEditProfile(p => ({...p, state: e.target.value}))}>
                    {STATES.map(s => <option key={s}>{s}</option>)}
                  </select>
                </div>
              </div>
              <div className="form-group">
                <label className="form-label">City</label>
                <input className="form-input" value={editProfile.city} onChange={e => setEditProfile(p => ({...p, city: e.target.value}))} placeholder="e.g. New York" />
              </div>
              <div className="form-group">
                <label className="form-label">Bio</label>
                <textarea className="form-textarea" value={editProfile.bio} onChange={e => setEditProfile(p => ({...p, bio: e.target.value}))} />
              </div>
            </div>
            <div style={{ marginTop: 8 }}>
              <div className="section-title">💬 Profile Prompts</div>
              {[{ q: "My ideal Sunday…" }, { q: "Most spontaneous thing I've done…" }, { q: "You'll know I like you when…" }].map((p, i) => (
                <div key={i} className="form-group">
                  <label className="form-label">{p.q}</label>
                  <input className="form-input" placeholder="Your answer…" />
                </div>
              ))}
            </div>
            <button className="save-btn" onClick={handleSaveProfile}>Save Profile</button>
          </div>
        </div>
      </div>
    );
  }

  function AccountPage() {
    return (
      <div className="page" style={{ maxWidth: 600 }}>
        <div className="page-header">
          <div className="page-title">My Account</div>
        </div>

        {/* VERIFICATION FLOW */}
        {showVerifyFlow && isLoggedIn && (
          <div style={{ marginBottom: 24 }}>
            <VerificationFlow onComplete={handleVerifyComplete} onCancel={() => setShowVerifyFlow(false)} />
          </div>
        )}

        {!isLoggedIn ? (
          <div className="account-card">
            <div className="account-title">{authMode === "login" ? "Sign In to MeetMe" : "Create Your Account"}</div>
            <div className="auth-form">
              {authMode === "signup" && (
                <div className="form-group">
                  <label className="form-label">Full Name</label>
                  <input className="form-input" placeholder="Your name" value={authForm.name} onChange={e => setAuthForm(p => ({...p, name: e.target.value}))} />
                </div>
              )}
              <div className="form-group">
                <label className="form-label">Email Address</label>
                <input className="form-input" type="email" placeholder="you@example.com" value={authForm.email} onChange={e => setAuthForm(p => ({...p, email: e.target.value}))} />
              </div>
              <div className="form-group">
                <label className="form-label">Password</label>
                <input className="form-input" type="password" placeholder="••••••••" value={authForm.password} onChange={e => setAuthForm(p => ({...p, password: e.target.value}))} />
              </div>
              <button className="btn-large coral" style={{ borderRadius: 12 }} onClick={handleLogin}>
                {authMode === "login" ? "Sign In" : "Create Account"} →
              </button>
              <div className="auth-divider">or</div>
              <button className="btn-large outline" style={{ borderRadius: 12 }} onClick={handleLogin}>🔗 Continue with Google</button>
              <div style={{ textAlign: "center", fontSize: 13, color: "var(--gray-600)" }}>
                {authMode === "login" ? "New to MeetMe? " : "Already have an account? "}
                <span style={{ color: "var(--coral)", cursor: "pointer", fontWeight: 600 }} onClick={() => setAuthMode(authMode === "login" ? "signup" : "login")}>
                  {authMode === "login" ? "Sign Up Free" : "Sign In"}
                </span>
              </div>
            </div>
          </div>
        ) : (
          <>
            {!showVerifyFlow && (
              <div className="account-card">
                <div style={{ display: "flex", alignItems: "center", gap: 14, marginBottom: 20 }}>
                  <img src={currentUser.photos[0]} style={{ width: 60, height: 60, borderRadius: "50%", objectFit: "cover" }} alt="" />
                  <div>
                    <div style={{ fontFamily: "'Playfair Display', serif", fontSize: 18, fontWeight: 700 }}>{currentUser.name}</div>
                    <div style={{ fontSize: 13, color: "var(--gray-600)" }}>{authForm.email || "alex@example.com"}</div>
                    {isVerified && <div style={{ marginTop: 4, background: "linear-gradient(135deg,var(--teal),var(--teal-dark))", color: "white", fontSize: 11, fontWeight: 700, padding: "2px 8px", borderRadius: 99, display: "inline-block" }}>✅ Identity Verified</div>}
                  </div>
                </div>
                <div style={{ display: "flex", gap: 10, flexWrap: "wrap" }}>
                  <button className="btn-auth" onClick={() => setPage("profile")}>✏️ Edit Profile</button>
                  <button className="btn-auth" style={{ borderColor: "#E53E3E", color: "#E53E3E" }} onClick={handleLogout}>Sign Out</button>
                </div>
              </div>
            )}

            {!showVerifyFlow && (
              <div className="account-card">
                <div className="account-title">Identity Verification</div>
                {isVerified ? (
                  <div className="verify-status-card verified">
                    <div style={{ fontSize: 32 }}>✅</div>
                    <div style={{ flex: 1 }}>
                      <div style={{ fontWeight: 700, fontSize: 15, color: "var(--teal-dark)" }}>Identity Verified</div>
                      <div style={{ fontSize: 13, color: "var(--gray-600)", marginTop: 3 }}>Your account is fully verified. All features unlocked.</div>
                    </div>
                  </div>
                ) : (
                  <div>
                    <div className="verify-status-card unverified">
                      <div style={{ fontSize: 28 }}>⚠️</div>
                      <div style={{ flex: 1 }}>
                        <div style={{ fontWeight: 700, fontSize: 14, color: "#92400E" }}>Not Yet Verified</div>
                        <div style={{ fontSize: 13, color: "var(--gray-600)", marginTop: 2 }}>{likesLeft} Likes & {msgsLeft} messages remaining today.</div>
                      </div>
                    </div>
                    <div className="verify-plan">
                      <div className="verify-plan-title">🛡️ Verify Your Identity — Free</div>
                      <div style={{ fontSize: 13, color: "var(--gray-600)", marginTop: 4, marginBottom: 12 }}>Takes less than 2 minutes. Your ID is deleted after the check.</div>
                      <div className="verify-plan-perks">
                        {["♾️ Unlimited Likes every day","💌 Unlimited messages","👀 See who liked you","✅ Verified badge on your profile","📢 Only 1 ad per day (vs 2 for unverified)"].map(p => (
                          <div key={p} className="verify-plan-perk"><span style={{ color: "var(--teal)", fontWeight: 700 }}>✓</span> {p.slice(p.indexOf(' ')+1)}</div>
                        ))}
                      </div>
                      <button className="verify-btn-cta" onClick={() => setShowVerifyFlow(true)}>🛡️ Start Identity Verification</button>
                    </div>
                  </div>
                )}
              </div>
            )}

            {!showVerifyFlow && (
              <div className="account-card">
                <div className="account-title">Settings</div>
                <div style={{ display: "flex", flexDirection: "column", gap: 12 }}>
                  {["🔔 Notification Preferences","🔒 Privacy Settings","🆘 Help & Support","📋 Terms of Service","🛡️ Privacy Policy"].map(item => (
                    <div key={item} style={{ display: "flex", alignItems: "center", justifyContent: "space-between", padding: "12px 0", borderBottom: "1px solid var(--gray-100)", cursor: "pointer", fontSize: 14, color: "var(--navy)" }}>
                      {item}<span style={{ color: "var(--gray-400)" }}>›</span>
                    </div>
                  ))}
                </div>
              </div>
            )}
          </>
        )}
      </div>
    );
  }

  function Footer() {
    return (
      <footer className="footer">
        <div className="footer-inner">
          <div className="footer-top">
            <div>
              <div className="footer-logo-text">meet<span>me</span></div>
              <div className="footer-tagline">100% verified members. Real connections across every city in the USA. Date with total confidence.</div>
            </div>
            <div className="footer-links">
              <div className="footer-link-group">
                <h4>Product</h4>
                <span className="footer-link" onClick={() => setPage("discover")}>Find Matches</span>
                <span className="footer-link" onClick={() => setPage("matches")}>Matches</span>
                <span className="footer-link" onClick={() => setPage("wholiked")}>Who Liked Me</span>
                <span className="footer-link" onClick={() => { setShowVerifyFlow(true); setPage("account"); }}>Verify Identity</span>
              </div>
              <div className="footer-link-group">
                <h4>Company</h4>
                <span className="footer-link">About Us</span>
                <span className="footer-link">Safety</span>
                <span className="footer-link">Blog</span>
                <span className="footer-link">Careers</span>
              </div>
              <div className="footer-link-group">
                <h4>Legal</h4>
                <span className="footer-link">Terms of Service</span>
                <span className="footer-link">Privacy Policy</span>
                <span className="footer-link">Cookie Policy</span>
                <span className="footer-link">Contact Us</span>
              </div>
            </div>
          </div>
          <div className="footer-bottom">
            <div>© {new Date().getFullYear()} MeetMe, Inc. All rights reserved.</div>
            <div className="footer-legal">
              <span className="footer-link">Terms</span>
              <span className="footer-link">Privacy</span>
              <span className="footer-link">Cookies</span>
              <span className="footer-link">Contact</span>
            </div>
          </div>
        </div>
      </footer>
    );
  }

  // ── RENDER ──────────────────────────────────────────────────────────────────
  return (
    <>
      <style>{css}</style>

      {/* NAV */}
      <nav className="nav">
        <div className="nav-inner">
          <div className="nav-logo" onClick={() => setPage("home")}>
            <div className="nav-logo-icon">💘</div>
            <span className="nav-logo-text">meet<span>me</span></span>
          </div>
          <div className="nav-links">
            <button className={`nav-btn ${page==="discover"?"active":""}`} onClick={() => setPage("discover")}>🔍 Find Matches</button>
            <button className={`nav-btn ${page==="messages"?"active":""}`} onClick={() => setPage("messages")}>
              💬 Messages{matches.length > 0 && <span className="badge">{matches.length}</span>}
            </button>
            <button className={`nav-btn ${page==="matches"?"active":""}`} onClick={() => setPage("matches")}>❤️ Matches</button>
            <button className={`nav-btn ${page==="wholiked"?"active":""}`} onClick={() => setPage("wholiked")}>👀 Who Liked Me</button>
            <button className={`nav-btn ${page==="profile"?"active":""}`} onClick={() => setPage("profile")}>👤 My Profile</button>
          </div>
          <div className="nav-right">
            <div className="nav-stats"><span className="online-dot" />{onlineCount} online</div>
            {isLoggedIn && !isVerified && (
              <button className="btn-verify-nav" onClick={() => { setShowVerifyFlow(true); setPage("account"); }}>🛡️ Verify Identity</button>
            )}
            {isLoggedIn && isVerified && (
              <div style={{ display: "flex", alignItems: "center", gap: 5, background: "rgba(14,165,160,0.1)", color: "var(--teal-dark)", fontSize: 12, fontWeight: 700, padding: "6px 12px", borderRadius: 99, border: "1px solid rgba(14,165,160,0.2)" }}>✅ Verified</div>
            )}
            {!isLoggedIn ? (
              <>
                <button className="btn-auth" onClick={() => { setAuthMode("login"); setPage("account"); }}>Log In</button>
                <button className="btn-auth primary" onClick={() => { setAuthMode("signup"); setPage("account"); }}>Sign Up</button>
              </>
            ) : (
              <button className="btn-auth" onClick={() => setPage("account")}>
                <img src={currentUser.photos[0]} style={{ width: 24, height: 24, borderRadius: "50%", objectFit: "cover", marginRight: 4 }} alt="" />
                {currentUser.name}
              </button>
            )}
            <button className="hamburger" onClick={() => setPage("account")}>☰</button>
          </div>
        </div>
      </nav>

      {/* PAGES */}
      <main className="main">
        {page === "home" && <HomePage />}
        {page === "discover" && <DiscoverPage />}
        {page === "matches" && <MatchesPage />}
        {page === "messages" && <MessagesPage />}
        {page === "wholiked" && <WhoLikedMePage />}
        {page === "profile" && <MyProfilePage />}
        {page === "account" && <AccountPage />}
        {page !== "home" && page !== "messages" && <Footer />}
      </main>

      {/* MOBILE NAV */}
      <nav className="mobile-nav">
        <div className="mobile-nav-inner">
          <button className={`mobile-nav-btn ${page==="home"?"active":""}`} onClick={() => setPage("home")}><span className="icon">🏠</span>Home</button>
          <button className={`mobile-nav-btn ${page==="discover"?"active":""}`} onClick={() => setPage("discover")}><span className="icon">🔍</span>Discover</button>
          <button className={`mobile-nav-btn ${page==="matches"?"active":""}`} onClick={() => setPage("matches")}><span className="icon">❤️</span>Matches</button>
          <button className={`mobile-nav-btn ${page==="messages"?"active":""}`} onClick={() => setPage("messages")}><span className="icon">💬</span>Chat</button>
          <button className={`mobile-nav-btn ${page==="account"?"active":""}`} onClick={() => setPage("account")}><span className="icon">👤</span>Account</button>
        </div>
      </nav>

      {/* MODALS */}
      {showVerifyModal && (
        <VerifyModal reason={showVerifyModal} onClose={() => setShowVerifyModal(null)} onStartVerify={handleStartVerify} />
      )}
      {modalUser && (
        <ProfileModal user={modalUser} onClose={() => setModalUser(null)} onLike={handleLike} onSkip={handleSkip} />
      )}

      {/* TOAST */}
      {toast && <Toast msg={toast.msg} type={toast.type} onDone={() => setToast(null)} />}
    </>
  );
}
