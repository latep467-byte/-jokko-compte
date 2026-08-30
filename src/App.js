import React, { useState } from "react";

const F = "'Helvetica Neue', Arial, sans-serif";
const C = {
  page: "#050A1A",
  screen: "#0B1330",
  header1: "#0A1442",
  header2: "#123A8F",
  card: "#101B42",
  cardBorder: "rgba(255,255,255,0.08)",
  text: "#F3F6FF",
  textDim: "#8C9BC7",
  blue: "#2F7DFF",
  blueLight: "#63A9FF",
  blueDark: "#0F4FCC",
};

const categories = [
  { key: "efootball", label: "eFootball", icon: "⚽" },
  { key: "freefire", label: "Free Fire", icon: "🔥" },
  { key: "pubg", label: "PUBG Mobile", icon: "🎯" },
  { key: "clash", label: "Clash of Clans", icon: "🛡️" },
];

const initialListings = [
  {
    id: 1,
    game: "efootball",
    gameLabel: "eFootball",
    title: "Compte niveau 32",
    detail: "45 joueurs légendaires, ID Konami vérifié, jamais banni",
    price: 25000,
    seller: "Modou F.",
    rating: 4.8,
    sales: 12,
    photos: ["#123A8F", "#2F7DFF", "#0F4FCC", "#63A9FF"],
  },
  {
    id: 2,
    game: "freefire",
    gameLabel: "Free Fire",
    title: "Compte VIP · Skins rares",
    detail: "Grade Héroïque, 40+ skins, Elite Pass complets",
    price: 15000,
    seller: "Aissatou D.",
    rating: 4.5,
    sales: 6,
    photos: ["#0F4FCC", "#123A8F", "#2F7DFF"],
  },
  {
    id: 3,
    game: "pubg",
    gameLabel: "PUBG Mobile",
    title: "Compte niveau 68",
    detail: "Conqueror saison passée, skins d'armes légendaires",
    price: 18000,
    seller: "Cheikh N.",
    rating: 5.0,
    sales: 3,
    photos: ["#2F7DFF", "#0F4FCC"],
  },
];

const sampleChat = [
  { from: "buyer", text: "Bonjour, le compte est-il toujours disponible ?" },
  { from: "seller", text: "Oui il est disponible, tu peux voir toutes les photos dans l'annonce." },
  { from: "buyer", text: "D'accord, je passe au paiement via Jokko Compte." },
];

const steps = [
  { key: "paid", label: "Paiement reçu, fonds bloqués par Jokko", icon: "✓" },
  { key: "sent", label: "Identifiants transmis à l'acheteur", icon: "✉" },
  { key: "secured", label: "Compte sécurisé par l'acheteur", icon: "⛨" },
  { key: "wait", label: "Délai de vérification · 48h", icon: "◷" },
  { key: "released", label: "Fonds libérés au vendeur", icon: "₣" },
];

function Logo({ size = 26 }) {
  return (
    <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
      <div
        style={{
          width: size,
          height: size,
          borderRadius: 8,
          background: `linear-gradient(135deg, ${C.blueLight}, ${C.blueDark})`,
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          fontFamily: F,
          fontWeight: 800,
          fontSize: size * 0.46,
          color: "#fff",
          flexShrink: 0,
        }}
      >
        JC
      </div>
      <div style={{ fontFamily: F, lineHeight: 1.1 }}>
        <div style={{ fontSize: 12.5, fontWeight: 700, color: C.text, letterSpacing: 0.3 }}>JOKKO</div>
        <div style={{ fontSize: 12.5, fontWeight: 700, color: C.blueLight, letterSpacing: 0.3 }}>COMPTE</div>
      </div>
    </div>
  );
}

function Chain({ filled }) {
  return (
    <div style={{ display: "flex", alignItems: "center", gap: 4, margin: "18px 0" }}>
      {steps.map((s, i) => (
        <React.Fragment key={s.key}>
          <div
            title={s.label}
            style={{
              width: 30,
              height: 30,
              borderRadius: "50%",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              fontSize: 13,
              fontWeight: 700,
              flexShrink: 0,
              background: i <= filled ? C.blue : "rgba(255,255,255,0.06)",
              color: i <= filled ? "#fff" : C.textDim,
              transition: "background 0.4s",
            }}
          >
            {i < filled ? "✓" : i + 1}
          </div>
          {i < steps.length - 1 && (
            <div
              style={{
                flex: 1,
                height: 3,
                borderRadius: 2,
                background: i < filled ? C.blue : "rgba(255,255,255,0.06)",
                transition: "background 0.4s",
              }}
            />
          )}
        </React.Fragment>
      ))}
    </div>
  );
}

function Screen({ children }) {
  return (
    <div
      style={{
        maxWidth: 400,
        margin: "0 auto",
        background: C.screen,
        minHeight: 760,
        borderRadius: 32,
        overflow: "hidden",
        border: "1px solid rgba(255,255,255,0.06)",
        boxShadow: "0 20px 60px rgba(0,0,20,0.5)",
        fontFamily: F,
        color: C.text,
        display: "flex",
        flexDirection: "column",
        position: "relative",
      }}
    >
      {children}
    </div>
  );
}

function TopBar({ title, onBack }) {
  return (
    <div
      style={{
        padding: "18px 20px 14px",
        borderBottom: `1px solid ${C.cardBorder}`,
        display: "flex",
        alignItems: "center",
        gap: 10,
        background: C.header1,
      }}
    >
      {onBack && (
        <button
          onClick={onBack}
          style={{ border: "none", background: "none", fontSize: 18, color: C.blueLight, cursor: "pointer", padding: 0 }}
        >
          ←
        </button>
      )}
      <span style={{ fontSize: 15, fontWeight: 700 }}>{title}</span>
    </div>
  );
}

function Badge({ children }) {
  return (
    <span
      style={{
        background: "rgba(47,125,255,0.15)",
        color: C.blueLight,
        fontSize: 11,
        fontWeight: 700,
        padding: "3px 9px",
        borderRadius: 20,
        letterSpacing: 0.3,
      }}
    >
      {children}
    </span>
  );
}

function NavBar({ route, setRoute }) {
  const items = [
    { key: "home", icon: "⌂", label: "Accueil" },
    { key: "search", icon: "⌕", label: "Rechercher" },
    { key: "publish", icon: "⊕", label: "Publier" },
    { key: "messages", icon: "✉", label: "Messages" },
    { key: "profile", icon: "◍", label: "Profil" },
  ];
  return (
    <div
      style={{
        display: "flex",
        borderTop: `1px solid ${C.cardBorder}`,
        background: C.header1,
        padding: "8px 4px 12px",
      }}
    >
      {items.map((it) => {
        const isActive = route === it.key;
        return (
          <button
            key={it.key}
            onClick={() => setRoute(it.key)}
            style={{
              flex: 1,
              display: "flex",
              flexDirection: "column",
              alignItems: "center",
              gap: 3,
              border: "none",
              background: "none",
              cursor: "pointer",
              padding: "6px 0",
              color: isActive ? C.blueLight : C.textDim,
            }}
          >
            <span style={{ fontSize: 17 }}>{it.icon}</span>
            <span style={{ fontSize: 9.5, fontWeight: 600 }}>{it.label}</span>
          </button>
        );
      })}
    </div>
  );
}

const inputStyle = {
  width: "100%",
  border: `1px solid ${C.cardBorder}`,
  background: "rgba(255,255,255,0.04)",
  borderRadius: 10,
  padding: "10px 12px",
  fontFamily: F,
  fontSize: 13,
  color: C.text,
  outline: "none",
  boxSizing: "border-box",
  marginBottom: 10,
};

export default function JokkoCompte() {
  const [listings, setListings] = useState(initialListings);
  const [route, setRoute] = useState("home");
  const [active, setActive] = useState(null);
  const [txStep, setTxStep] = useState(0);
  const [paying, setPaying] = useState(false);
  const [messages, setMessages] = useState(sampleChat);
  const [draft, setDraft] = useState("");
  const [creds, setCreds] = useState({ email: "", password: "" });
  const [notifs, setNotifs] = useState([]);
  const [toast, setToast] = useState(null);
  const [search, setSearch] = useState("");
  const [filterGame, setFilterGame] = useState(null);
  const [newListing, setNewListing] = useState({ game: "", level: "", description: "", photos: [] });

  function notify(text) {
    setNotifs((n) => [{ text, time: "à l'instant" }, ...n]);
    setToast(text);
    setTimeout(() => setToast(null), 2600);
  }

  function sendMessage() {
    const text = draft.trim();
    if (!text) return;
    const blocked = /@|motdepasse|password|\d{4,}/i.test(text);
    setMessages((m) => [
      ...m,
      blocked
        ? { from: "system", text: "Message bloqué : ne partage jamais d'email, mot de passe ou identifiant dans le chat." }
        : { from: "buyer", text },
    ]);
    setDraft("");
  }

  function openListing(l) {
    setActive(l);
    setRoute("detail");
  }

  function pay() {
    setPaying(true);
    setTimeout(() => {
      setPaying(false);
      setTxStep(0);
      setCreds({ email: "", password: "" });
      setRoute("status");
      notify(`${active.seller} a été notifié : paiement de ${active.price.toLocaleString("fr-FR")} F reçu et bloqué en séquestre.`);
    }, 900);
  }

  function saveCreds() {
    if (!creds.email.trim() || !creds.password.trim()) return;
    setTxStep(1);
    notify("L'acheteur a été notifié : les identifiants du compte sont disponibles.");
  }

  function advance() {
    setTxStep((s) => Math.min(s + 1, steps.length - 1));
  }

  function addPhoto() {
    const swatches = [C.blue, C.blueDark, C.blueLight, "#123A8F"];
    setNewListing((n) => ({ ...n, photos: [...n.photos, swatches[n.photos.length % swatches.length]] }));
  }

  function publish() {
    if (!newListing.game || !newListing.level.trim()) return;
    const cat = categories.find((c) => c.key === newListing.game);
    const listing = {
      id: Date.now(),
      game: newListing.game,
      gameLabel: cat ? cat.label : newListing.game,
      title: `Compte niveau ${newListing.level}`,
      detail: newListing.description || "Aucune description fournie",
      price: 0,
      seller: "Toi",
      rating: 5.0,
      sales: 0,
      photos: newListing.photos.length ? newListing.photos : [C.blue],
    };
    setListings((l) => [listing, ...l]);
    setNewListing({ game: "", level: "", description: "", photos: [] });
    notify("Ton annonce a été publiée et est en attente de modération.");
    setRoute("home");
  }

  const filtered = listings.filter((l) => {
    const matchGame = !filterGame || l.game === filterGame;
    const matchSearch = !search.trim() || l.title.toLowerCase().includes(search.toLowerCase()) || l.gameLabel.toLowerCase().includes(search.toLowerCase());
    return matchGame && matchSearch;
  });

  return (
    <div style={{ background: C.page, padding: 24, minHeight: 820 }}>
      <Screen>
        {(route === "home" || route === "search") && (
          <>
            <div
              style={{
                padding: "16px 20px",
                background: `linear-gradient(160deg, ${C.header2}, ${C.header1})`,
              }}
            >
              <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
                <Logo />
                <div style={{ position: "relative", cursor: "pointer" }} onClick={() => setRoute("notifs")}>
                  <span style={{ fontSize: 17 }}>🔔</span>
                  {notifs.length > 0 && (
                    <span
                      style={{
                        position: "absolute",
                        top: -5,
                        right: -7,
                        background: C.blue,
                        color: "#fff",
                        borderRadius: 10,
                        fontSize: 9,
                        fontWeight: 700,
                        padding: "1px 5px",
                        minWidth: 14,
                        textAlign: "center",
                      }}
                    >
                      {notifs.length}
                    </span>
                  )}
                </div>
              </div>
              <div
                style={{
                  marginTop: 14,
                  borderRadius: 14,
                  padding: "16px 16px",
                  background: "rgba(255,255,255,0.06)",
                  border: `1px solid ${C.cardBorder}`,
                }}
              >
                <div style={{ fontSize: 17, fontWeight: 700, lineHeight: 1.3 }}>
                  Échange en toute <span style={{ color: C.blueLight }}>confiance</span>
                </div>
                <div style={{ fontSize: 11.5, color: C.textDim, marginTop: 4 }}>
                  Paiement bloqué en séquestre jusqu'à confirmation
                </div>
              </div>
              <input
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                placeholder="Rechercher un compte, un jeu…"
                style={{ ...inputStyle, marginTop: 14, marginBottom: 0 }}
              />
            </div>

            {toast && (
              <div
                style={{
                  position: "absolute",
                  top: 12,
                  left: "50%",
                  transform: "translateX(-50%)",
                  background: "#000",
                  color: "#fff",
                  fontSize: 11.5,
                  padding: "8px 14px",
                  borderRadius: 20,
                  maxWidth: "85%",
                  textAlign: "center",
                  zIndex: 10,
                  boxShadow: "0 4px 12px rgba(0,0,0,0.4)",
                }}
              >
                {toast}
              </div>
            )}

            <div style={{ padding: "16px 20px", flex: 1, overflowY: "auto" }}>
              <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 10 }}>
                <span style={{ fontSize: 13, fontWeight: 700 }}>Catégories de jeux</span>
                {filterGame && (
                  <button
                    onClick={() => setFilterGame(null)}
                    style={{ border: "none", background: "none", color: C.blueLight, fontSize: 11.5, cursor: "pointer" }}
                  >
                    Réinitialiser
                  </button>
                )}
              </div>
              <div style={{ display: "flex", gap: 10, overflowX: "auto", paddingBottom: 6, marginBottom: 16 }}>
                {categories.map((c) => (
                  <button
                    key={c.key}
                    onClick={() => setFilterGame(filterGame === c.key ? null : c.key)}
                    style={{
                      minWidth: 76,
                      flexShrink: 0,
                      display: "flex",
                      flexDirection: "column",
                      alignItems: "center",
                      gap: 6,
                      padding: "12px 8px",
                      borderRadius: 14,
                      border: `1px solid ${filterGame === c.key ? C.blue : C.cardBorder}`,
                      background: filterGame === c.key ? "rgba(47,125,255,0.15)" : C.card,
                      cursor: "pointer",
                    }}
                  >
                    <span style={{ fontSize: 20 }}>{c.icon}</span>
                    <span style={{ fontSize: 10, fontWeight: 600, color: C.text, textAlign: "center" }}>{c.label}</span>
                  </button>
                ))}
              </div>

              <div style={{ fontSize: 13, fontWeight: 700, marginBottom: 10 }}>Comptes populaires</div>
              {filtered.length === 0 && (
                <div style={{ fontSize: 12.5, color: C.textDim, textAlign: "center", marginTop: 30 }}>
                  Aucun compte ne correspond à ta recherche.
                </div>
              )}
              {filtered.map((l) => (
                <div
                  key={l.id}
                  style={{
                    display: "flex",
                    gap: 10,
                    alignItems: "center",
                    border: `1px solid ${C.cardBorder}`,
                    borderRadius: 14,
                    padding: 10,
                    marginBottom: 10,
                    background: C.card,
                  }}
                >
                  <div
                    style={{
                      width: 48,
                      height: 48,
                      borderRadius: 10,
                      background: l.photos[0],
                      flexShrink: 0,
                    }}
                  />
                  <div style={{ flex: 1, minWidth: 0 }}>
                    <div style={{ display: "flex", alignItems: "center", gap: 6 }}>
                      <span style={{ fontSize: 13, fontWeight: 700 }}>{l.title}</span>
                      <Badge>{l.gameLabel}</Badge>
                    </div>
                    <div style={{ fontSize: 11, color: C.textDim, marginTop: 2 }}>
                      {l.seller} · {l.rating}★ · {l.price ? l.price.toLocaleString("fr-FR") + " F" : "prix à venir"}
                    </div>
                  </div>
                  <button
                    onClick={() => openListing(l)}
                    style={{
                      border: "none",
                      background: C.blue,
                      color: "#fff",
                      borderRadius: 10,
                      padding: "8px 14px",
                      fontSize: 12,
                      fontWeight: 700,
                      cursor: "pointer",
                      flexShrink: 0,
                    }}
                  >
                    Voir
                  </button>
                </div>
              ))}
            </div>
            <NavBar route={route} setRoute={setRoute} />
          </>
        )}

        {route === "publish" && (
          <>
            <TopBar title="Publier un compte" onBack={() => setRoute("home")} />
            <div style={{ padding: 20, flex: 1, overflowY: "auto" }}>
              <button
                onClick={addPhoto}
                style={{
                  width: "100%",
                  border: `1.5px dashed ${C.cardBorder}`,
                  borderRadius: 14,
                  background: "rgba(255,255,255,0.03)",
                  padding: "22px 12px",
                  display: "flex",
                  flexDirection: "column",
                  alignItems: "center",
                  gap: 6,
                  cursor: "pointer",
                  marginBottom: 14,
                }}
              >
                <span style={{ fontSize: 24, color: C.blueLight }}>⤒</span>
                <span style={{ fontSize: 12, color: C.textDim }}>Ajouter des images</span>
              </button>
              {newListing.photos.length > 0 && (
                <div style={{ display: "flex", gap: 8, marginBottom: 16 }}>
                  {newListing.photos.map((c, i) => (
                    <div key={i} style={{ width: 44, height: 44, borderRadius: 8, background: c }} />
                  ))}
                </div>
              )}

              <div style={{ fontSize: 11.5, color: C.textDim, marginBottom: 6 }}>Jeu</div>
              <select
                value={newListing.game}
                onChange={(e) => setNewListing((n) => ({ ...n, game: e.target.value }))}
                style={{ ...inputStyle, color: newListing.game ? C.text : C.textDim }}
              >
                <option value="">Sélectionner un jeu</option>
                {categories.map((c) => (
                  <option key={c.key} value={c.key}>{c.label}</option>
                ))}
              </select>

              <div style={{ fontSize: 11.5, color: C.textDim, marginBottom: 6 }}>Niveau du compte</div>
              <input
                value={newListing.level}
                onChange={(e) => setNewListing((n) => ({ ...n, level: e.target.value }))}
                placeholder="Ex : 65"
                style={inputStyle}
              />

              <div style={{ fontSize: 11.5, color: C.textDim, marginBottom: 6 }}>Description</div>
              <textarea
                value={newListing.description}
                onChange={(e) => setNewListing((n) => ({ ...n, description: e.target.value }))}
                placeholder="Décris ton compte…"
                rows={3}
                style={{ ...inputStyle, resize: "vertical" }}
              />
            </div>
            <div style={{ padding: 20, borderTop: `1px solid ${C.cardBorder}` }}>
              <button
                onClick={publish}
                style={{
                  width: "100%",
                  height: 46,
                  borderRadius: 12,
                  border: "none",
                  background: C.blue,
                  color: "#fff",
                  fontSize: 14.5,
                  fontWeight: 700,
                  cursor: "pointer",
                }}
              >
                Publier
              </button>
            </div>
            <NavBar route={route} setRoute={setRoute} />
          </>
        )}

        {route === "messages" && (
          <>
            <TopBar title="Messages" />
            <div style={{ padding: 20, flex: 1, overflowY: "auto" }}>
              {active ? (
                <button
                  onClick={() => setRoute("chat")}
                  style={{
                    width: "100%",
                    textAlign: "left",
                    display: "flex",
                    gap: 10,
                    alignItems: "center",
                    border: `1px solid ${C.cardBorder}`,
                    borderRadius: 14,
                    padding: 12,
                    background: C.card,
                    cursor: "pointer",
                  }}
                >
                  <div style={{ width: 40, height: 40, borderRadius: "50%", background: C.blue, flexShrink: 0 }} />
                  <div style={{ flex: 1, minWidth: 0 }}>
                    <div style={{ fontSize: 13, fontWeight: 700 }}>{active.seller}</div>
                    <div style={{ fontSize: 11.5, color: C.textDim, overflow: "hidden", textOverflow: "ellipsis", whiteSpace: "nowrap" }}>
                      {messages[messages.length - 1]?.text}
                    </div>
                  </div>
                </button>
              ) : (
                <div style={{ fontSize: 12.5, color: C.textDim, textAlign: "center", marginTop: 30 }}>
                  Ouvre une annonce pour démarrer une conversation.
                </div>
              )}
            </div>
            <NavBar route={route} setRoute={setRoute} />
          </>
        )}

        {route === "profile" && (
          <>
            <TopBar title="Profil" />
            <div style={{ padding: 20, flex: 1, overflowY: "auto" }}>
              <div style={{ display: "flex", alignItems: "center", gap: 12, marginBottom: 20 }}>
                <div
                  style={{
                    width: 56,
                    height: 56,
                    borderRadius: "50%",
                    background: `linear-gradient(135deg, ${C.blueLight}, ${C.blueDark})`,
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    fontWeight: 700,
                    fontSize: 18,
                  }}
                >
                  T
                </div>
                <div>
                  <div style={{ fontSize: 15, fontWeight: 700 }}>Toi</div>
                  <div style={{ fontSize: 11.5, color: C.textDim }}>Membre depuis 2026 · 5.0★</div>
                </div>
              </div>
              <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 10 }}>
                {[
                  ["Annonces publiées", listings.filter((l) => l.seller === "Toi").length],
                  ["Transactions", 0],
                ].map(([label, val]) => (
                  <div key={label} style={{ background: C.card, borderRadius: 14, padding: 14, border: `1px solid ${C.cardBorder}` }}>
                    <div style={{ fontSize: 20, fontWeight: 700 }}>{val}</div>
                    <div style={{ fontSize: 11, color: C.textDim, marginTop: 2 }}>{label}</div>
                  </div>
                ))}
              </div>
            </div>
            <NavBar route={route} setRoute={setRoute} />
          </>
        )}

        {route === "detail" && active && (
          <>
            <TopBar title="Détail de l'annonce" onBack={() => setRoute("home")} />
            <div style={{ padding: 20, flex: 1, overflowY: "auto" }}>
              <div style={{ display: "flex", gap: 8, overflowX: "auto", marginBottom: 16, paddingBottom: 2 }}>
                {active.photos.map((c, i) => (
                  <div
                    key={i}
                    style={{
                      minWidth: 108,
                      height: 78,
                      borderRadius: 12,
                      background: c,
                      flexShrink: 0,
                      display: "flex",
                      alignItems: "center",
                      justifyContent: "center",
                      color: "#fff",
                      fontSize: 11,
                      opacity: 0.9,
                    }}
                  >
                    Capture {i + 1}
                  </div>
                ))}
              </div>
              <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 10 }}>
                <Badge>{active.gameLabel}</Badge>
                <button
                  onClick={() => setRoute("chat")}
                  style={{
                    border: `1px solid ${C.cardBorder}`,
                    background: C.card,
                    borderRadius: 20,
                    padding: "6px 12px",
                    fontSize: 12,
                    color: C.blueLight,
                    cursor: "pointer",
                  }}
                >
                  ✉ Discuter avec {active.seller.split(" ")[0]}
                </button>
              </div>
              <h2 style={{ fontSize: 19, margin: "10px 0 6px" }}>{active.title}</h2>
              <p style={{ fontSize: 13, color: C.textDim, lineHeight: 1.6 }}>{active.detail}</p>
              <div style={{ fontSize: 12, color: C.blueLight, margin: "10px 0 18px" }}>
                Vendu par {active.seller} · {active.rating}★ ({active.sales} ventes)
              </div>
              <div
                style={{
                  background: "rgba(47,125,255,0.12)",
                  border: `1px solid ${C.cardBorder}`,
                  borderRadius: 14,
                  padding: "12px 14px",
                  fontSize: 12.5,
                  color: C.blueLight,
                  lineHeight: 1.6,
                  marginBottom: 20,
                }}
              >
                ⛨ Ton paiement reste bloqué par Jokko Compte jusqu'à ce que tu confirmes avoir reçu et sécurisé le compte.
              </div>
              <div style={{ display: "flex", justifyContent: "space-between", alignItems: "baseline", borderTop: `1px solid ${C.cardBorder}`, paddingTop: 16, marginBottom: 16 }}>
                <span style={{ fontSize: 12, color: C.textDim }}>Montant à déposer</span>
                <span style={{ fontSize: 22, fontWeight: 700 }}>{active.price.toLocaleString("fr-FR")} F</span>
              </div>
            </div>
            <div style={{ padding: 20, borderTop: `1px solid ${C.cardBorder}` }}>
              <button
                onClick={pay}
                disabled={paying}
                style={{
                  width: "100%",
                  height: 46,
                  borderRadius: 12,
                  border: "none",
                  background: C.blue,
                  color: "#fff",
                  fontSize: 14.5,
                  fontWeight: 700,
                  cursor: "pointer",
                  opacity: paying ? 0.7 : 1,
                }}
              >
                {paying ? "Dépôt en cours…" : "Payer via Wave / Orange Money"}
              </button>
            </div>
          </>
        )}

        {route === "status" && active && (
          <>
            <TopBar title="Suivi de la transaction" onBack={() => setRoute("home")} />
            <div style={{ padding: 20, flex: 1, overflowY: "auto" }}>
              <div style={{ fontSize: 15, fontWeight: 700, marginBottom: 2 }}>{active.title}</div>
              <div style={{ fontSize: 12, color: C.textDim, marginBottom: 4 }}>
                {active.price.toLocaleString("fr-FR")} F · en séquestre
              </div>

              <Chain filled={txStep} />

              {txStep === 0 && (
                <div style={{ border: `1px solid ${C.cardBorder}`, borderRadius: 14, padding: 14, marginBottom: 14, background: C.card }}>
                  <div style={{ fontSize: 12.5, fontWeight: 700, color: C.text, marginBottom: 8 }}>
                    Espace vendeur · transmettre les identifiants
                  </div>
                  <input
                    value={creds.email}
                    onChange={(e) => setCreds((c) => ({ ...c, email: e.target.value }))}
                    placeholder="Email du compte de jeu"
                    style={inputStyle}
                  />
                  <input
                    value={creds.password}
                    onChange={(e) => setCreds((c) => ({ ...c, password: e.target.value }))}
                    placeholder="Mot de passe du compte de jeu"
                    type="password"
                    style={inputStyle}
                  />
                  <div style={{ fontSize: 11, color: C.textDim, marginBottom: 10, lineHeight: 1.5 }}>
                    Chiffrés et visibles par l'acheteur uniquement après confirmation de ton envoi.
                  </div>
                  <button
                    onClick={saveCreds}
                    style={{ width: "100%", height: 40, borderRadius: 10, border: "none", background: C.blue, color: "#fff", fontSize: 13, fontWeight: 700, cursor: "pointer" }}
                  >
                    Transmettre les identifiants à l'acheteur
                  </button>
                </div>
              )}

              {txStep >= 1 && txStep < steps.length - 1 && (
                <div style={{ border: `1px solid ${C.cardBorder}`, borderRadius: 14, padding: 14, marginBottom: 14, background: "rgba(47,125,255,0.08)" }}>
                  <div style={{ fontSize: 12.5, fontWeight: 700, color: C.blueLight, marginBottom: 6 }}>
                    Espace acheteur · identifiants reçus
                  </div>
                  <div style={{ fontSize: 12.5, marginBottom: 2 }}>Email : {creds.email || "compte@exemple.com"}</div>
                  <div style={{ fontSize: 12.5 }}>Mot de passe : {"•".repeat(Math.max(creds.password.length, 8))}</div>
                </div>
              )}

              <div style={{ marginTop: 10 }}>
                {steps.map((s, i) => (
                  <div
                    key={s.key}
                    style={{
                      display: "flex",
                      alignItems: "center",
                      gap: 10,
                      padding: "9px 0",
                      borderBottom: i < steps.length - 1 ? `1px solid ${C.cardBorder}` : "none",
                      opacity: i <= txStep ? 1 : 0.4,
                    }}
                  >
                    <span style={{ fontSize: 15, color: C.blueLight }}>{s.icon}</span>
                    <span style={{ fontSize: 13 }}>{s.label}</span>
                  </div>
                ))}
              </div>

              {txStep >= 1 && txStep < steps.length - 1 ? (
                <button
                  onClick={advance}
                  style={{ marginTop: 22, width: "100%", height: 44, borderRadius: 12, border: `1px solid ${C.blue}`, background: "transparent", color: C.blueLight, fontSize: 13.5, fontWeight: 700, cursor: "pointer" }}
                >
                  Simuler l'étape suivante →
                </button>
              ) : txStep === steps.length - 1 ? (
                <div style={{ marginTop: 22, textAlign: "center", fontSize: 13, color: C.blueLight, fontWeight: 700 }}>
                  Transaction conclue · fonds versés au vendeur ✓
                </div>
              ) : null}
            </div>
          </>
        )}

        {route === "chat" && active && (
          <>
            <TopBar title={`Discussion · ${active.seller}`} onBack={() => setRoute("detail")} />
            <div style={{ padding: "14px 20px", flex: 1, overflowY: "auto", display: "flex", flexDirection: "column", gap: 10 }}>
              <div style={{ background: "rgba(47,125,255,0.12)", color: C.blueLight, fontSize: 11.5, borderRadius: 10, padding: "8px 12px", lineHeight: 1.5 }}>
                ⛨ Ne partage jamais tes identifiants ici. Ils sont transmis uniquement après paiement, via Jokko Compte.
              </div>
              {messages.map((m, i) => (
                <div
                  key={i}
                  style={{
                    alignSelf: m.from === "buyer" ? "flex-end" : m.from === "system" ? "center" : "flex-start",
                    maxWidth: "80%",
                    background: m.from === "buyer" ? C.blue : m.from === "system" ? "rgba(255,255,255,0.06)" : C.card,
                    color: m.from === "system" ? C.textDim : "#fff",
                    fontSize: 13,
                    padding: "9px 13px",
                    borderRadius: 14,
                    lineHeight: 1.5,
                    fontStyle: m.from === "system" ? "italic" : "normal",
                  }}
                >
                  {m.text}
                </div>
              ))}
            </div>
            <div style={{ display: "flex", gap: 8, padding: 14, borderTop: `1px solid ${C.cardBorder}` }}>
              <input
                value={draft}
                onChange={(e) => setDraft(e.target.value)}
                onKeyDown={(e) => e.key === "Enter" && sendMessage()}
                placeholder="Écrire un message…"
                style={{ ...inputStyle, marginBottom: 0, borderRadius: 20 }}
              />
              <button
                onClick={sendMessage}
                style={{ border: "none", background: C.blue, color: "#fff", borderRadius: 20, padding: "0 16px", fontSize: 13, fontWeight: 700, cursor: "pointer" }}
              >
                Envoyer
              </button>
            </div>
          </>
        )}

        {route === "notifs" && (
          <>
            <TopBar title="Notifications" onBack={() => setRoute("home")} />
            <div style={{ padding: 20, flex: 1, overflowY: "auto" }}>
              {notifs.length === 0 ? (
                <div style={{ fontSize: 13, color: C.textDim, textAlign: "center", marginTop: 40 }}>
                  Aucune notification pour l'instant.
                </div>
              ) : (
                notifs.map((n, i) => (
                  <div key={i} style={{ display: "flex", gap: 10, padding: "12px 0", borderBottom: `1px solid ${C.cardBorder}` }}>
                    <span style={{ fontSize: 15 }}>🔔</span>
                    <div>
                      <div style={{ fontSize: 13, lineHeight: 1.5 }}>{n.text}</div>
                      <div style={{ fontSize: 11, color: C.textDim, marginTop: 2 }}>{n.time}</div>
                    </div>
                  </div>
                ))
              )}
            </div>
          </>
        )}
      </Screen>
    </div>
  );
}
