'use client';

import Link from 'next/link';
import { useEffect, useRef, useState } from 'react';
import Icon from './Icon';
import { pricingConfig } from '@/config/pricing';
import { whatsappMessages } from '@/config/site';
import { activeDurations, formatMoney, getDiscount, getPrice, planFeatures, savingsVsShortest } from '@/lib/pricing';
import { whatsappUrl } from '@/lib/whatsapp';

const screensLabel = (n) => `${n} ${n > 1 ? 'Bildschirme' : 'Bildschirm'}`;
const audience = { 1: 'Nur ich', 2: 'Paar', 3: 'Haushalt' };

/**
 * Accessible segmented control (radiogroup, arrow keys move the choice).
 * @param {{ label: string, options: {value: any, label: string, sub?: string}[], value: any, onChange: Function, name: string }} props
 */
export function Segmented({ label, options, value, onChange, name }) {
  const idx = options.findIndex((o) => o.value === value);
  const refs = useRef([]);
  const onKey = (e) => {
    if (!['ArrowRight', 'ArrowLeft', 'ArrowUp', 'ArrowDown'].includes(e.key)) return;
    e.preventDefault();
    const dir = e.key === 'ArrowRight' || e.key === 'ArrowDown' ? 1 : -1;
    const next = (idx + dir + options.length) % options.length;
    onChange(options[next].value);
    refs.current[next]?.focus();
  };
  return (
    <div className="seg" role="radiogroup" aria-label={label} onKeyDown={onKey} style={{ '--index': idx, '--count': options.length }} data-name={name}>
      <span className="seg__thumb" aria-hidden="true" />
      {options.map((o, i) => (
        <button
          key={String(o.value)}
          ref={(el) => (refs.current[i] = el)}
          type="button"
          role="radio"
          aria-checked={value === o.value}
          tabIndex={value === o.value ? 0 : -1}
          onClick={() => onChange(o.value)}
        >
          <span className="seg__label">{o.label}</span>
          {o.sub && <span className="seg__sub">{o.sub}</span>}
        </button>
      ))}
    </div>
  );
}

function useUrlSync(enabled, devices, setDevices, duration, setDuration) {
  useEffect(() => {
    if (!enabled) return;
    const p = new URLSearchParams(window.location.search);
    const d = Number(p.get('devices'));
    const plan = p.get('plan');
    if (pricingConfig.deviceOptions.includes(d)) setDevices(d);
    if (plan && activeDurations().some((x) => x.id === plan)) setDuration?.(plan);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [enabled]);
  useEffect(() => {
    if (!enabled) return;
    const url = new URL(window.location.href);
    url.searchParams.set('devices', String(devices));
    if (duration) url.searchParams.set('plan', duration);
    window.history.replaceState(null, '', url);
  }, [enabled, devices, duration]);
}

/**
 * Plan builder: choose screens and length, get one live summary card with the
 * total, the monthly equivalent and a WhatsApp button that carries the
 * exact selection and price.
 */
export function PlanFinder({ syncUrl = false, headingLevel: H = 'h3' }) {
  const durations = activeDurations();
  const highlighted = pricingConfig.highlightedDuration;
  const [devices, setDevices] = useState(pricingConfig.defaultDevices);
  const [durationId, setDurationId] = useState(durations.some((d) => d.id === highlighted) ? highlighted : durations[0]?.id);
  const [pulse, setPulse] = useState(0);
  useUrlSync(syncUrl, devices, setDevices, durationId, setDurationId);

  const duration = durations.find((d) => d.id === durationId);
  const { price } = getPrice(devices, durationId);
  const formatted = formatMoney(price);
  const discount = getDiscount(devices, durationId);
  const saving = savingsVsShortest(devices, durationId);
  const perMonth = price != null ? formatMoney(price / duration.months) : null;
  const wa = formatted ? whatsappMessages.planPrice(duration.label, devices, formatted) : whatsappMessages.plan(duration.label, devices);

  const set = (fn) => (v) => { fn(v); setPulse((n) => n + 1); };

  return (
    <div className="builder">
      <div className="builder__controls">
        <div className="builder__group">
          <p className="builder__label"><span aria-hidden="true">1</span> Bildschirme gleichzeitig</p>
          <Segmented
            name="screens"
            label="Anzahl der Bildschirme, die gleichzeitig spielen"
            value={devices}
            onChange={set(setDevices)}
            options={pricingConfig.deviceOptions.map((n) => ({ value: n, label: `${n} Screen${n > 1 ? 's' : ''}`, sub: audience[n] }))}
          />
        </div>
        <div className="builder__group">
          <p className="builder__label"><span aria-hidden="true">2</span> Wie viele Monate?</p>
          <Segmented
            name="duration"
            label="Laufzeit des Abos"
            value={durationId}
            onChange={set(setDurationId)}
            options={durations.map((d) => ({ value: d.id, label: d.label, sub: pricingConfig.badges[d.id] || (d.months === 3 ? 'Kurz' : 'Halbjahr') }))}
          />
        </div>
        <ul className="builder__includes">
          {planFeatures().slice(0, 4).map((f) => (
            <li key={f.text}><Icon name="check" /> {f.text}</li>
          ))}
        </ul>
      </div>

      <div className="builder__ticket" aria-live="polite">
        <div key={pulse} className="builder__ticket-inner">
          <span className="builder__kicker">Ihr TVCorn-Abo</span>
          <H className="builder__title">{duration.label} · {screensLabel(devices)}</H>
          <div className="builder__price">
            {discount && <s className="builder__was">{formatMoney(discount.compareAt)}</s>}
            <span className="builder__amount">{formatted ?? 'Auf Anfrage'}</span>
            <span className="builder__once">einmalige Zahlung</span>
          </div>
          {perMonth && <p className="builder__permonth">Das sind <strong>{perMonth}</strong> pro Monat für {screensLabel(devices)}.</p>}
          <div className="builder__tags">
            {discount && <span className="tag tag--warm">10 % Rabatt, Sie sparen {formatMoney(discount.saved)}</span>}
            {saving && <span className="tag">{saving.pct} % günstiger als das {saving.baseMonths}-Monats-Abo</span>}
            {pricingConfig.badges[durationId] && <span className="tag tag--warm">{pricingConfig.badges[durationId]}</span>}
          </div>
          <div className="builder__perf" aria-hidden="true" />
          <a className="btn btn--wa btn--lg btn--block" href={whatsappUrl(wa)} target="_blank" rel="noopener noreferrer">
            <Icon name="whatsapp" /> Dieses Abo per WhatsApp bestellen<span className="sr-only"> (öffnet in neuem Tab)</span>
          </a>
          <Link href={`/bestellen/?plan=${durationId}&devices=${devices}`} className="btn btn--ghost btn--block">
            Lieber ein Formular? Online bestellen <Icon name="arrow" />
          </Link>
          <p className="builder__note">Diese Website nimmt keine Zahlungen entgegen. Zahlung und Freischaltung klärt das Team direkt mit Ihnen auf WhatsApp.</p>
        </div>
      </div>
    </div>
  );
}

const lengthName = { 3: 'Quartal', 6: 'Halbjahr', 12: 'Jahr' };

function PlanCard({ duration, devices, highlighted, badge, heading: H = 'h3' }) {
  const { price } = getPrice(devices, duration.id);
  const discount = getDiscount(devices, duration.id);
  const formatted = formatMoney(price);
  const perMonth = price != null ? formatMoney(price / duration.months) : null;
  const saving = savingsVsShortest(devices, duration.id);
  const wa = formatted ? whatsappMessages.planPrice(duration.label, devices, formatted) : whatsappMessages.plan(duration.label, devices);
  const perks = planFeatures();

  return (
    <article className={`plan-card${highlighted ? ' plan-card--star' : ''}`} aria-label={`Abo ${duration.label}, ${screensLabel(devices)}`}>
      <div className="plan-card__top">
        <span className="plan-card__kind">{lengthName[duration.months] || 'Abo'}</span>
        {badge && <span className="plan-card__badge">{badge}</span>}
      </div>
      <H className="plan-card__name">{duration.label}</H>
      <p className="plan-card__screens"><Icon name={devices > 1 ? 'screens' : 'tv'} /> {screensLabel(devices)} gleichzeitig</p>
      <div className="plan-card__price">
        <span className="plan-card__amount">{formatted ?? 'Auf Anfrage'}</span>
        {discount && <s className="plan-card__was">{formatMoney(discount.compareAt)}</s>}
      </div>
      {perMonth && <p className="plan-card__pm">Umgerechnet <strong>{perMonth}</strong> im Monat</p>}
      <p className="plan-card__save">
        {discount ? `10 % Rabatt, Sie sparen ${formatMoney(discount.saved)}` : saving ? `${saving.pct} % günstiger als das ${saving.baseMonths}-Monats-Abo` : 'Geringster Einstiegspreis'}
      </p>
      <ul className="plan-card__perks">
        {perks.map((f) => (
          <li key={f.text}><Icon name="check" /> {f.text}</li>
        ))}
      </ul>
      <div className="plan-card__actions">
        <a className={`btn ${highlighted ? 'btn--primary' : 'btn--secondary'} btn--block`} href={whatsappUrl(wa)} target="_blank" rel="noopener noreferrer">
          <Icon name="whatsapp" /> {duration.label} bestellen<span className="sr-only"> für {screensLabel(devices)} auf WhatsApp (öffnet in neuem Tab)</span>
        </a>
        <Link href={`/bestellen/?plan=${duration.id}&devices=${devices}`} className="plan-card__order">
          Bestellformular nutzen<span className="sr-only"> für {duration.label}, {screensLabel(devices)}</span>
        </Link>
      </div>
    </article>
  );
}

/** Three plan cards side by side with a screens switch above. */
export default function Pricing({ syncUrl = false, planHeading = 'h3' }) {
  const [devices, setDevices] = useState(pricingConfig.defaultDevices);
  const durations = activeDurations();
  useUrlSync(syncUrl, devices, setDevices);

  return (
    <div className="cards-wrap">
      <div className="cards-switch">
        <span className="cards-switch__label"><Icon name="screens" /> Preise für wie viele Bildschirme?</span>
        <Segmented
          name="plan-screens"
          label="Preise anzeigen für"
          value={devices}
          onChange={setDevices}
          options={pricingConfig.deviceOptions.map((n) => ({ value: n, label: `${n} Screen${n > 1 ? 's' : ''}` }))}
        />
      </div>
      <p className="sr-only" aria-live="polite">Preise angezeigt für {screensLabel(devices)}.</p>
      <div className="plan-cards">
        {durations.map((d) => (
          <PlanCard
            key={d.id}
            duration={d}
            devices={devices}
            highlighted={pricingConfig.highlightedDuration === d.id}
            badge={pricingConfig.badges[d.id]}
            heading={planHeading}
          />
        ))}
      </div>
    </div>
  );
}
