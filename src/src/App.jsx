import { useState } from "react";

export default function App() {
  const [view, setView] = useState("home");

  return (
    <main className="app">
      <nav className="nav">
        <div className="brand">
          <span className="brand-mark">DCE</span>
          <span>Digital Card Evolution</span>
        </div>

        <div className="nav-actions">
          <button onClick={() => setView("home")}>Home</button>
          <button onClick={() => setView("login")}>Accedi</button>
          <button className="primary" onClick={() => setView("register")}>
            Crea la tua esperienza
          </button>
        </div>
      </nav>

      {view === "home" && <Home setView={setView} />}
      {view === "login" && <Auth mode="login" />}
      {view === "register" && <Auth mode="register" />}
    </main>
  );
}

function Home({ setView }) {
  return (
    <section className="hero">
      <div className="eyebrow">DCE Platform by jd|studios</div>

      <h1>Non mostrare solo chi sei. Raccontalo.</h1>

      <p className="lead">
        Crea una presenza digitale elegante, interattiva e memorabile:
        una card evoluta che diventa profilo, portfolio, invito, brochure
        e racconto professionale.
      </p>

      <div className="hero-actions">
        <button className="primary large" onClick={() => setView("register")}>
          Inizia ora
        </button>
        <button className="ghost large" onClick={() => setView("login")}>
          Accedi
        </button>
      </div>

      <div className="preview-card">
        <div className="preview-top">
          <div>
            <p className="small-label">Experience preview</p>
            <h2>Jacopo Doris</h2>
            <p>Art Director / Visual Designer</p>
          </div>
          <div className="avatar">JD</div>
        </div>

        <div className="story-block">
          <span>01</span>
          <strong>Identità</strong>
          <p>Una presentazione essenziale, elegante e immediata.</p>
        </div>

        <div className="story-block">
          <span>02</span>
          <strong>Portfolio</strong>
          <p>Progetti, immagini, contenuti e casi studio in sequenza.</p>
        </div>

        <div className="story-block">
          <span>03</span>
          <strong>Azione</strong>
          <p>Contatto, invito, brochure, questionario o appuntamento.</p>
        </div>
      </div>
    </section>
  );
}

function Auth({ mode }) {
  const isRegister = mode === "register";

  return (
    <section className="auth-page">
      <div className="auth-card">
        <p className="small-label">
          {isRegister ? "Nuovo account" : "Accesso"}
        </p>

        <h1>{isRegister ? "Crea il tuo account" : "Accedi a DCE"}</h1>

        <p className="muted">
          {isRegister
            ? "Questa è la prima base tecnica. Il collegamento Supabase verrà aggiunto nel prossimo passaggio."
            : "Inserisci le credenziali per accedere alla dashboard."}
        </p>

        <label>Email</label>
        <input type="email" placeholder="nome@email.com" />

        <label>Password</label>
        <input type="password" placeholder="Minimo 6 caratteri" />

        <button className="primary full">
          {isRegister ? "Registrati" : "Accedi"}
        </button>

        <p className="notice">
          Stato attuale: interfaccia pronta. Supabase non ancora collegato.
        </p>
      </div>
    </section>
  );
}
