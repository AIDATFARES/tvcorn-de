'use client';

import Link from 'next/link';
import { useId, useState } from 'react';
import Icon from './Icon';
import { supportedDevices } from '@/data/devices';
import { whatsappUrl } from '@/lib/whatsapp';

const regions = ['Deutschland', 'Österreich', 'Schweiz', 'Luxemburg', 'Belgien', 'Niederlande', 'Frankreich', 'Italien', 'Spanien', 'Polen', 'Anderes europäisches Land', 'Woanders'];
const players = ['Noch unsicher, bitte eine empfehlen', 'IPTV Smarters Pro', 'TiviMate', 'IBO Player', 'XCIPTV', 'Smart IPTV', 'GSE Smart IPTV', 'VLC (M3U-Playlist)', 'MAG-Box (Portal)', 'Andere'];
const loginTypes = [
  { id: 'xtream', label: 'Xtream Codes', sub: 'Server, Benutzer und Passwort' },
  { id: 'm3u', label: 'M3U-Link', sub: 'Ein Link, läuft in den meisten Apps' },
  { id: 'mag', label: 'MAG-Portal', sub: 'Nur für MAG-Boxen' },
  { id: 'unsure', label: 'Weiß ich nicht', sub: 'Wir empfehlen eine Variante' },
];

function openWhatsApp(lines) {
  const msg = lines.filter((l) => l !== null && l !== undefined).join('\n');
  window.open(whatsappUrl(msg), '_blank', 'noopener,noreferrer');
}

function Field({ id, label, required, error, hint, children }) {
  return (
    <div className="field">
      <label htmlFor={id}>
        {label} {required ? <span className="req" aria-hidden="true">*</span> : <span className="field__opt">(optional)</span>}
      </label>
      {children}
      {hint && !error && <span className="field__hint" id={`${id}-hint`}>{hint}</span>}
      {error && <span className="field__error" id={`${id}-err`}>{error}</span>}
    </div>
  );
}

/** Free-trial request. Validates, then opens WhatsApp with every answer filled in. */
export function TrialForm() {
  const id = useId();
  const devices = supportedDevices();
  const [v, setV] = useState({ name: '', region: '', device: '', player: players[0], login: 'unsure', note: '' });
  const [errors, setErrors] = useState({});
  const [sent, setSent] = useState(false);
  const set = (k) => (e) => setV((s) => ({ ...s, [k]: e.target.value }));

  const submit = (e) => {
    e.preventDefault();
    const errs = {};
    if (v.name.trim().length < 2) errs.name = 'Bitte geben Sie Ihren Vornamen an.';
    if (!v.region) errs.region = 'Sagen Sie uns, aus welchem Land Sie schauen.';
    if (!v.device) errs.device = 'Wählen Sie das Gerät, auf dem Sie hauptsächlich schauen.';
    setErrors(errs);
    const first = Object.keys(errs)[0];
    if (first) { document.getElementById(`${id}-${first}`)?.focus(); return; }
    openWhatsApp([
      'Hallo TVCorn, ich möchte einen Gratis-Test starten.',
      '',
      `Name: ${v.name.trim()}`,
      `Ich schaue aus: ${v.region}`,
      `Hauptgerät: ${v.device}`,
      `Player-App: ${v.player}`,
      `Gewünschte Anmeldeart: ${loginTypes.find((l) => l.id === v.login)?.label}`,
      v.note.trim() ? `Sender, die ich prüfen möchte: ${v.note.trim()}` : null,
    ]);
    setSent(true);
  };

  const err = (k) => (errors[k] ? { 'aria-invalid': true, 'aria-describedby': `${id}-${k}-err` } : {});

  return (
    <form className="card form-card" onSubmit={submit} noValidate>
      <h2 className="form-card__title">Ihren kostenlosen TVCorn-Test anfordern</h2>
      <p className="form__note">Mit <span className="req">*</span> markierte Felder sind Pflicht. Beim Absenden öffnet sich WhatsApp mit Ihren Angaben. Diese Website speichert nichts.</p>
      <div className="form">
        <div className="form-row">
          <Field id={`${id}-name`} label="Vorname" required error={errors.name}>
            <input id={`${id}-name`} autoComplete="given-name" value={v.name} onChange={set('name')} {...err('name')} />
          </Field>
          <Field id={`${id}-region`} label="Aus welchem Land schauen Sie?" required error={errors.region}>
            <select id={`${id}-region`} value={v.region} onChange={set('region')} {...err('region')}>
              <option value="">Land auswählen</option>
              {regions.map((r) => <option key={r}>{r}</option>)}
            </select>
          </Field>
        </div>
        <div className="form-row">
          <Field id={`${id}-device`} label="Hauptgerät" required error={errors.device}>
            <select id={`${id}-device`} value={v.device} onChange={set('device')} {...err('device')}>
              <option value="">Gerät auswählen</option>
              {devices.map((d) => <option key={d.slug}>{d.name}</option>)}
              <option>Anderes Gerät</option>
            </select>
          </Field>
          <Field id={`${id}-player`} label="Ihre Player-App (falls vorhanden)" hint="Noch keine App? Lassen Sie die erste Option stehen, wir empfehlen Ihnen eine.">
            <select id={`${id}-player`} value={v.player} onChange={set('player')} aria-describedby={`${id}-player-hint`}>
              {players.map((p) => <option key={p}>{p}</option>)}
            </select>
          </Field>
        </div>
        <fieldset className="field">
          <legend>Gewünschte Anmeldeart</legend>
          <div className="option-grid">
            {loginTypes.map((l) => (
              <label key={l.id} className="option">
                <input type="radio" name={`${id}-login`} value={l.id} checked={v.login === l.id} onChange={set('login')} />
                <span className="option__title">{l.label}</span>
                <span className="option__sub">{l.sub}</span>
              </label>
            ))}
          </div>
        </fieldset>
        <Field id={`${id}-note`} label="Sender, Ligen oder Serien, die Sie im Test prüfen möchten">
          <textarea id={`${id}-note`} value={v.note} onChange={set('note')} maxLength={400} placeholder="z. B. Bundesliga am Samstag, Nachrichten, Kindersender" />
        </Field>
        <button type="submit" className="btn btn--wa btn--lg btn--block">
          <Icon name="whatsapp" /> Test per WhatsApp anfordern
        </button>
        <p className="form__note" aria-live="polite">
          {sent ? 'Ihre Anfrage wartet in WhatsApp. Senden Sie sie ab, wir antworten mit Ihrem Testzugang.' : <>Mit dem Absenden stimmen Sie den <Link href="/agb/">AGB</Link> und der <Link href="/datenschutz/">Datenschutzerklärung</Link> zu.</>}
        </p>
      </div>
    </form>
  );
}

const topics = ['Abo auswählen', 'Gratis-Test', 'Einrichtung auf einem Gerät', 'Wiedergabe- oder Ruckelproblem', 'Verlängern oder erweitern', 'Reseller werden', 'Andere Frage'];

/** Contact form → prefilled WhatsApp message. */
export function ContactForm() {
  const id = useId();
  const [v, setV] = useState({ name: '', topic: '', device: '', message: '' });
  const [errors, setErrors] = useState({});
  const [sent, setSent] = useState(false);
  const set = (k) => (e) => setV((s) => ({ ...s, [k]: e.target.value }));

  const submit = (e) => {
    e.preventDefault();
    const errs = {};
    if (v.name.trim().length < 2) errs.name = 'Bitte geben Sie Ihren Namen an.';
    if (!v.topic) errs.topic = 'Bitte wählen Sie ein Thema.';
    if (v.message.trim().length < 10) errs.message = 'Schreiben Sie mindestens einen kurzen Satz (ab 10 Zeichen).';
    setErrors(errs);
    const first = Object.keys(errs)[0];
    if (first) { document.getElementById(`${id}-${first}`)?.focus(); return; }
    openWhatsApp([
      `Hallo TVCorn, mein Name ist ${v.name.trim()}.`,
      `Thema: ${v.topic}`,
      v.device.trim() ? `Gerät: ${v.device.trim()}` : null,
      '',
      v.message.trim(),
    ]);
    setSent(true);
  };
  const err = (k) => (errors[k] ? { 'aria-invalid': true, 'aria-describedby': `${id}-${k}-err` } : {});

  return (
    <form className="card form-card" onSubmit={submit} noValidate>
      <h2 className="form-card__title">Schreiben Sie dem TVCorn-Team</h2>
      <div className="form">
        <div className="form-row">
          <Field id={`${id}-name`} label="Ihr Name" required error={errors.name}>
            <input id={`${id}-name`} autoComplete="name" value={v.name} onChange={set('name')} {...err('name')} />
          </Field>
          <Field id={`${id}-topic`} label="Thema" required error={errors.topic}>
            <select id={`${id}-topic`} value={v.topic} onChange={set('topic')} {...err('topic')}>
              <option value="">Thema auswählen</option>
              {topics.map((t) => <option key={t}>{t}</option>)}
            </select>
          </Field>
        </div>
        <Field id={`${id}-device`} label="Gerät und App">
          <input id={`${id}-device`} value={v.device} onChange={set('device')} placeholder="z. B. Fire TV Stick 4K, TiviMate" />
        </Field>
        <Field id={`${id}-message`} label="Nachricht" required error={errors.message}>
          <textarea id={`${id}-message`} value={v.message} onChange={set('message')} maxLength={800} {...err('message')} />
        </Field>
        <button type="submit" className="btn btn--wa btn--lg btn--block">
          <Icon name="whatsapp" /> Per WhatsApp senden
        </button>
        <p className="form__note" aria-live="polite">
          {sent ? 'Ihre Nachricht wartet in WhatsApp. Senden Sie sie ab, um uns zu erreichen.' : 'Beim Absenden öffnet sich WhatsApp mit Ihrer Nachricht. Auf dieser Website wird nichts gespeichert.'}
        </p>
      </div>
    </form>
  );
}
