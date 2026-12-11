'use client';

import Link from 'next/link';
import { useEffect, useState } from 'react';
import Icon from './Icon';
import { pricingConfig } from '@/config/pricing';
import { facts } from '@/config/site';
import { supportedDevices } from '@/data/devices';
import { activeDurations, formatMoney, getPrice } from '@/lib/pricing';
import { whatsappUrl } from '@/lib/whatsapp';

/**
 * Order request form. Collects plan, devices, device type and name, then opens
 * a prefilled WhatsApp message. It does NOT take payment or activate anything.
 */
export default function OrderForm() {
  const durations = activeDurations();
  const deviceList = supportedDevices();
  const [plan, setPlan] = useState(durations[0]?.id);
  const [devices, setDevices] = useState(pricingConfig.defaultDevices);
  const [deviceType, setDeviceType] = useState('');
  const [name, setName] = useState('');
  const [note, setNote] = useState('');
  const [errors, setErrors] = useState({});
  const [opened, setOpened] = useState(false);

  useEffect(() => {
    const p = new URLSearchParams(window.location.search);
    const qp = p.get('plan');
    const qd = Number(p.get('devices'));
    if (durations.some((d) => d.id === qp)) setPlan(qp);
    if (pricingConfig.deviceOptions.includes(qd)) setDevices(qd);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const duration = durations.find((d) => d.id === plan);
  const price = formatMoney(getPrice(devices, plan).price);

  const onSubmit = (e) => {
    e.preventDefault();
    const errs = {};
    if (!deviceType) errs.deviceType = 'Wählen Sie das Gerät, auf dem Sie schauen.';
    if (name.trim().length < 2) errs.name = 'Bitte geben Sie Ihren Namen an.';
    setErrors(errs);
    if (Object.keys(errs).length) {
      document.getElementById(errs.deviceType ? 'order-device-legend' : 'order-name')?.focus();
      return;
    }
    const msg = [
      'Hallo TVCorn, ich möchte ein IPTV-Abo bestellen.',
      '',
      `Abo: ${duration.label}`,
      `Gleichzeitige Bildschirme: ${devices}`,
      `Hauptgerät: ${deviceType}`,
      price ? `Angezeigter Preis: ${price}` : null,
      `Name: ${name.trim()}`,
      note.trim() ? `Hinweis: ${note.trim()}` : null,
      '',
      'Bitte bestätigen Sie den Gesamtpreis, wie ich bezahlen kann und wie es weitergeht.',
    ]
      .filter((l) => l !== null)
      .join('\n');
    window.open(whatsappUrl(msg), '_blank', 'noopener,noreferrer');
    setOpened(true);
  };

  return (
    <form className="order-layout" onSubmit={onSubmit} noValidate>
      <div>
        <fieldset className="card order-step">
          <legend className="order-step__head">
            <span className="step__n" aria-hidden="true">1</span>
            <h2>Wie lange soll Ihr Abo laufen?</h2>
          </legend>
          <div className="option-grid">
            {durations.map((d) => {
              const p = formatMoney(getPrice(devices, d.id).price);
              return (
                <label key={d.id} className="option">
                  <input type="radio" name="plan" value={d.id} checked={plan === d.id} onChange={() => setPlan(d.id)} />
                  <span className="option__title">{d.label}</span>
                  <span className="option__sub">{p ?? 'Preis auf Anfrage'}</span>
                </label>
              );
            })}
          </div>
        </fieldset>

        <fieldset className="card order-step">
          <legend className="order-step__head">
            <span className="step__n" aria-hidden="true">2</span>
            <h2>Wie viele Bildschirme gleichzeitig?</h2>
          </legend>
          <div className="option-grid">
            {pricingConfig.deviceOptions.map((n) => (
              <label key={n} className="option">
                <input type="radio" name="devices" value={n} checked={devices === n} onChange={() => setDevices(n)} />
                <span className="option__title">{n} {n > 1 ? 'Bildschirme' : 'Bildschirm'}</span>
                <span className="option__sub">{n} {n > 1 ? 'gleichzeitige Verbindungen' : 'gleichzeitige Verbindung'}</span>
              </label>
            ))}
          </div>
        </fieldset>

        <fieldset className="card order-step" aria-describedby={errors.deviceType ? 'order-device-err' : undefined}>
          <legend className="order-step__head" id="order-device-legend" tabIndex={-1}>
            <span className="step__n" aria-hidden="true">3</span>
            <h2>Welches Gerät nutzen Sie am meisten?</h2>
          </legend>
          <div className="option-grid">
            {deviceList.map((d) => (
              <label key={d.slug} className="option">
                <input type="radio" name="deviceType" value={d.name} checked={deviceType === d.name} onChange={() => setDeviceType(d.name)} />
                <span className="option__title">{d.short}</span>
              </label>
            ))}
            <label className="option">
              <input type="radio" name="deviceType" value="Anderes Gerät" checked={deviceType === 'Anderes Gerät'} onChange={() => setDeviceType('Anderes Gerät')} />
              <span className="option__title">Anderes</span>
            </label>
          </div>
          {errors.deviceType && <p id="order-device-err" className="field__error" style={{ marginTop: 12 }}>{errors.deviceType}</p>}
        </fieldset>

        <fieldset className="card order-step">
          <legend className="order-step__head">
            <span className="step__n" aria-hidden="true">4</span>
            <h2>Ihre Angaben</h2>
          </legend>
          <div className="form">
            <div className="field">
              <label htmlFor="order-name">Ihr Name <span className="req" aria-hidden="true">*</span></label>
              <input
                id="order-name"
                autoComplete="name"
                value={name}
                onChange={(e) => setName(e.target.value)}
                aria-invalid={!!errors.name}
                aria-describedby={errors.name ? 'order-name-err' : undefined}
                required
              />
              {errors.name && <span id="order-name-err" className="field__error">{errors.name}</span>}
            </div>
            <div className="field">
              <label htmlFor="order-note">Gibt es etwas, das wir wissen sollten? (optional)</label>
              <textarea id="order-note" value={note} onChange={(e) => setNote(e.target.value)} maxLength={500} placeholder="z. B. Sender, die Sie prüfen möchten, Ihr Fernsehermodell" />
            </div>
          </div>
        </fieldset>
      </div>

      <aside className="card order-summary" aria-label="Bestellübersicht">
        <h2 style={{ fontSize: '1.2rem' }}>Ihre Bestellung</h2>
        <dl>
          <dt>Abo</dt>
          <dd>{duration?.label}</dd>
          <dt>Bildschirme</dt>
          <dd>{devices}</dd>
          <dt>Hauptgerät</dt>
          <dd>{deviceType ? deviceList.find((d) => d.name === deviceType)?.short || 'Anderes' : '—'}</dd>
          <dt>Preis</dt>
          <dd>{price ?? 'Auf Anfrage'}</dd>
        </dl>
        <button type="submit" className="btn btn--wa btn--lg btn--block">
          <Icon name="whatsapp" /> Per WhatsApp bestellen
        </button>
        <p className="form__note" style={{ marginTop: 14 }} aria-live="polite">
          {opened
            ? 'WhatsApp ist mit Ihrer Bestellung geöffnet. Senden Sie die Nachricht ab, dann sagt Ihnen ein TVCorn-Teammitglied, wie es weitergeht.'
            : `Auf dieser Website wird nichts abgebucht. TVCorn bestätigt den Preis${facts.paymentMethods.length ? '' : ', die Zahlungsweise'} und die Freischaltung mit Ihnen auf WhatsApp.`}
        </p>
        {facts.paymentMethods.length > 0 && <p className="form__note">Akzeptierte Zahlungsarten: {facts.paymentMethods.join(', ')}.</p>}
        <p className="form__note">
          Lesen Sie vor der Bestellung die <Link href="/erstattung/">Erstattungsregeln</Link> und die <Link href="/agb/">AGB</Link>.
        </p>
      </aside>
    </form>
  );
}
