import { site, facts } from '@/config/site';

/** Rechtliche Seiten: beschreiben, wie diese Website wirklich arbeitet (keine Kundenkonten, keine Tracking-Cookies, keine Zahlungen auf der Seite; Formulare bereiten nur eine WhatsApp-Nachricht vor). */
export const legalUpdated = '2026-12-11';

const domain = site.url.replace('https://', '');
const operator = site.legalName ? `${site.legalName} („TVCorn“, „wir“, „uns“)` : 'TVCorn („wir“, „uns“)';
const emailLine = site.contact.email ? ` oder per E-Mail an ${site.contact.email}` : '';

export const legalPages = {
  terms: {
    path: '/agb/',
    title: 'Allgemeine Geschäftsbedingungen',
    seoTitle: 'TVCorn AGB: Bestellung, Bildschirme & Haushaltsnutzung',
    metaDescription: 'TVCorn AGB für das beste IPTV Abo: wie Bestellungen bestätigt werden, wie viele Bildschirme ein Abo erlaubt, Haushaltsnutzung, Erstattung und Support-Regeln.',
    description: 'Die Regeln, die gelten, wenn Sie diese Website nutzen oder ein TVCorn-Abo abschließen.',
    sections: [
      { h: '1. Für wen diese Bedingungen gelten', p: [`Diese Bedingungen gelten für alle, die ${domain} besuchen, und für jedes Abo, das ${operator} liefert. Mit einer Bestellung erkennen Sie sie an.`, 'Den Betreiber und seine Kontaktmöglichkeiten erreichen Sie jederzeit über die [Kontaktseite](/kontakt/) und per WhatsApp.'] },
      { h: '2. Der Dienst', p: ['TVCorn gibt Ihnen Zugang zu einem Internet-Fernsehdienst. Nach bestätigter Bestellung senden wir Ihnen Zugangsdaten, die Sie in eine kompatible Player-App eines Drittanbieters eintippen. Diese Apps entwickeln, verkaufen oder kontrollieren wir nicht.', 'Das Angebot an Sendern und Videothek-Titeln ändert sich mit der Zeit. Ist Ihnen ein bestimmter Sender wichtig, fragen Sie vor der Zahlung [das Team](/kontakt/) oder fordern Sie einen [Gratis-Test](/gratis-test/) an.'] },
      { h: '3. Bestellung und Zahlung', p: ['Bestellungen erfolgen per Nachricht an uns auf WhatsApp, entweder direkt oder über die [Preisseite](/preise/) und das [Bestellformular](/bestellen/), die diese Nachricht nur vorbereiten. Die Website nimmt keine Zahlungen entgegen.', facts.paymentMethods.length ? `Akzeptierte Zahlungsarten: ${facts.paymentMethods.join(', ')}.` : 'Das Team nennt Ihnen die Zahlungsmöglichkeiten im Chat bei der Bestellung.'] },
      { h: '4. Bildschirme und Haushaltsnutzung', p: ['Jedes Abo erlaubt eine feste Zahl gleichzeitig laufender Bildschirme. Sie dürfen den Player auf mehr Geräten installieren, es können aber nur so viele gleichzeitig streamen.', 'Ihr Zugang ist für Ihren eigenen Haushalt bestimmt. Die Weitergabe an Personen außerhalb Ihres Haushalts, der Weiterverkauf oder die Veröffentlichung im Internet sind nicht erlaubt, und solche Zugänge können gesperrt werden. Weiterverkauf ist nur über das offizielle [Reseller-Programm](/reseller/) möglich.'] },
      { h: '5. Zulässige Nutzung', p: ['Sie verpflichten sich, den Dienst nicht für Rechtswidriges zu nutzen, ihn nicht zu stören, Streams nicht aufzuzeichnen oder weiterzuverbreiten und technische Grenzen nicht zu umgehen.'] },
      { h: '6. Erstattung', p: ['Erstattungsanfragen richten sich nach unseren [Erstattungsregeln](/erstattung/).'] },
      { h: '7. Verfügbarkeit', p: ['Wir bemühen uns um einen reibungslosen Betrieb, das Ergebnis hängt aber auch von Ihrer Internetleitung, Ihrem Gerät und Apps von Drittanbietern ab, auf die wir keinen Einfluss haben. Einen unterbrechungsfreien Dienst können wir nicht zusagen.'] },
      { h: '8. Urheberrecht', p: ['Wir achten die Rechte der Rechteinhaber. Unsere Seite zum [Urheberrecht](/urheberrecht/) erklärt, wie Sie ein Anliegen melden.'] },
      { h: '9. Haftung', p: ['Soweit das Gesetz es erlaubt, haftet TVCorn nicht für mittelbare Schäden oder Folgeschäden im Zusammenhang mit der Nutzung des Dienstes. Ihre gesetzlichen Verbraucherrechte bleiben unberührt.'] },
      { h: '10. Änderungen', p: ['Wir können diese Bedingungen von Zeit zu Zeit aktualisieren. Das Datum am Seitenanfang zeigt die aktuelle Fassung.'] },
      { h: '11. Anwendbares Recht', p: [facts.jurisdiction ? `Für diese Bedingungen gilt das Recht von ${facts.jurisdiction}.` : 'Es gilt das Recht, das nach den gesetzlichen Vorschriften für Verbraucherverträge anwendbar ist; zwingende Verbraucherrechte an Ihrem Wohnort bleiben unberührt.'] },
      { h: '12. Kontakt', p: [`Fragen zu diesen Bedingungen können Sie uns per [WhatsApp](/kontakt/) senden${emailLine}.`] },
    ],
  },

  privacy: {
    path: '/datenschutz/',
    title: 'Datenschutzerklärung',
    seoTitle: 'TVCorn Datenschutz: Keine Konten, keine Tracking-Cookies',
    metaDescription: 'TVCorn Datenschutzerklärung: keine Nutzerkonten, keine Tracking-Cookies, Formulare, die nur WhatsApp öffnen, wenige gespeicherte Abodaten und Ihre Rechte.',
    description: 'Was diese Website und das TVCorn-Team erheben, warum, und was Sie dagegen tun können.',
    sections: [
      { h: '1. Wer verantwortlich ist', p: [`Diese Erklärung beschreibt, wie ${operator} personenbezogene Daten verarbeitet, wenn Sie ${domain} besuchen oder uns kontaktieren. Fragen dazu beantwortet das Team über die [Kontaktseite](/kontakt/) und per WhatsApp.`] },
      { h: '2. Was die Website erhebt', p: ['Die Website hat keine Kundenkonten und speichert nicht, was Sie in Formulare eintippen. Das Formular für den [Gratis-Test](/gratis-test/), das [Kontaktformular](/kontakt/) und das [Bestellformular](/bestellen/) arbeiten in Ihrem Browser und öffnen WhatsApp mit einer vorbereiteten Nachricht. Nichts verlässt Ihr Gerät, bevor Sie in WhatsApp auf Senden tippen.', 'Unser Hosting-Anbieter kann übliche technische Daten wie IP-Adresse, Browsertyp und aufgerufene Seiten verarbeiten, um die Seite sicher auszuliefern.'] },
      { h: '3. Cookies und Speicherung', p: ['Wir verwenden keine Werbe- oder Analyse-Cookies. Die Seite speichert in Ihrem Browser nur ein Sitzungskennzeichen, damit der WhatsApp-Hinweis geschlossen bleibt, nachdem Sie ihn weggeklickt haben. Ändert sich das, aktualisieren wir diese Erklärung und holen, wo nötig, Ihre Einwilligung ein.'] },
      { h: '4. WhatsApp-Unterhaltungen', p: ['Wenn Sie uns auf WhatsApp schreiben, sehen wir Ihre Nummer, Ihren Profilnamen und Ihre Nachrichten. Wir nutzen sie, um zu antworten, Ihre Bestellung abzuwickeln und Support zu leisten. WhatsApp wird von WhatsApp Ireland / Meta betrieben, und deren Datenschutzerklärung regelt die Verarbeitung der Nachrichten.'] },
      { h: '5. Abodaten', p: ['Zur Abwicklung Ihres Abos speichern wir nur das Nötige: Ihre Kontaktnummer, Ihr Abo mit Start- und Enddatum und bei MAG-Boxen die MAC-Adresse des Geräts.'] },
      { h: '6. Wie lange wir Daten aufbewahren', p: ['Abo- und Support-Daten werden aufbewahrt, solange sie zum Betrieb des Dienstes und zur Erfüllung gesetzlicher Pflichten nötig sind, und danach gelöscht.'] },
      { h: '7. Weitergabe', p: ['Wir verkaufen keine personenbezogenen Daten. Wir geben sie nur an Dienstleister weiter, die für den Betrieb nötig sind, oder wenn das Gesetz es verlangt.'] },
      { h: '8. Ihre Rechte', p: [`Um Ihre Daten einzusehen, zu berichtigen oder löschen zu lassen, kontaktieren Sie uns per [WhatsApp](/kontakt/)${emailLine}. Nach der DSGVO haben Sie außerdem das Recht auf Einschränkung der Verarbeitung, Datenübertragbarkeit, Widerspruch und Beschwerde bei einer Datenschutzaufsichtsbehörde.`] },
      { h: '9. Aktualisierungen', p: ['Diese Erklärung kann sich ändern. Das Datum „Zuletzt aktualisiert“ oben zeigt die aktuelle Fassung.'] },
    ],
  },

  refund: {
    path: '/erstattung/',
    title: 'Erstattungsregeln',
    seoTitle: 'TVCorn Erstattung: 5 Tage bei technischen Fehlern',
    metaDescription: 'TVCorn Erstattungsregeln: Melden Sie einen technischen Fehler innerhalb von 5 Tagen nach dem Kauf. Kann der Support ihn nicht beheben, erstatten wir.',
    description: 'Wann ein TVCorn-Abo erstattet werden kann und wie Sie die Erstattung beantragen.',
    sections: [
      { h: '1. Vor dem Kauf prüfen', p: ['Lesen Sie die [Anleitung](/anleitungen/) für Ihr Gerät und fragen Sie das Team vor der Zahlung nach Kompatibilität oder bestimmten Sendern. Ein [Gratis-Test](/gratis-test/) ist auf Anfrage möglich und nimmt die meisten Überraschungen vorweg.'] },
      { h: `2. ${facts.refundWindowDays ? `Das ${facts.refundWindowDays}-Tage-Fenster` : 'Lösungsfrist'}`, p: [facts.refundWindowDays ? `Verhindert ein technischer Fehler nach der Freischaltung die Nutzung des Dienstes, melden Sie das dem Team innerhalb von ${facts.refundWindowDays} Tagen nach dem Kauf. Können wir ihn in dieser Zeit nicht beheben, dürfen Sie eine Erstattung beantragen.` : 'Das Team bestätigt die Erstattungsfrist schriftlich bei der Bestellung.', 'Für eine Erstattung schreiben Sie uns per [WhatsApp](/kontakt/) mit Ihren Bestelldaten und einer kurzen Beschreibung des Fehlers.'] },
      { h: '3. Wann keine Erstattung gilt', p: ['Erstattungen decken Fehler auf unserer Seite, die der Support nicht lösen kann. Sie gelten in der Regel nicht, wenn die Ursache eine Internetleitung unter der empfohlenen Geschwindigkeit ist, ein Gerät, das keinen geeigneten Player ausführen kann, oder ein Meinungswechsel, nachdem der Dienst wie beschrieben funktioniert hat.'] },
      { h: '4. Lassen Sie uns zuerst helfen', p: ['Die meisten Probleme, etwa [Anmeldefehler](/hilfe/stoerungen/#anmeldung-abgelehnt), die Wahl eines Players oder [Ruckeln](/blog/iptv-ruckelt-beheben/), lassen sich schnell lösen. Bitte lassen Sie das Team helfen, bevor eine Erstattung bearbeitet wird.'] },
      { h: '5. Wie Erstattungen ausgezahlt werden', p: ['Genehmigte Erstattungen gehen, soweit möglich, über die ursprüngliche Zahlungsart zurück. Die Dauer hängt von dieser Zahlungsart ab.'] },
      { h: '6. Ihre gesetzlichen Rechte', p: ['Diese Regeln schränken keine Rechte ein, die Ihnen nach dem Verbraucherschutzrecht zustehen.'] },
    ],
  },

  dmca: {
    path: '/urheberrecht/',
    title: 'Urheberrecht und Rechtsverletzungen',
    seoTitle: 'TVCorn Urheberrecht: Meldung von Rechtsverletzungen',
    metaDescription: 'TVCorn Urheberrecht: wie Rechteinhaber eine Meldung einreichen, was sie enthalten muss, wie Gegendarstellungen laufen und wie wir Wiederholungstäter behandeln.',
    description: 'Wie Rechteinhaber ein Urheberrechtsanliegen bei TVCorn melden können und wie Gegendarstellungen bearbeitet werden.',
    sections: [
      { h: '1. Unsere Haltung', p: ['TVCorn achtet die Rechte der Rechteinhaber und erwartet das auch von seinen Kunden. Wir prüfen jede Urheberrechtsmeldung und handeln bei berechtigten Meldungen, was bedeuten kann, den betroffenen Inhalt zu entfernen oder den Zugang dazu zu sperren.'] },
      { h: '2. Eine Meldung einreichen', p: [`Senden Sie Meldungen per [WhatsApp](/kontakt/)${emailLine} an uns. Meldungen werden vom Team gelesen und beantwortet. Eine Meldung sollte enthalten:`], list: ['Eine Unterschrift (physisch oder elektronisch) des Rechteinhabers oder einer bevollmächtigten Person', 'Eine Beschreibung des urheberrechtlich geschützten Werks, das Ihrer Ansicht nach verletzt wurde', 'Den betreffenden Inhalt oder Sender, so genau beschrieben, dass wir ihn finden können', 'Ihren vollständigen Namen, Ihre Postanschrift, Telefonnummer und E-Mail-Adresse', 'Die Erklärung, dass Sie in gutem Glauben davon ausgehen, dass die Nutzung vom Rechteinhaber, seinem Vertreter oder dem Gesetz nicht gestattet ist', 'Die Erklärung, dass Ihre Angaben richtig sind und dass Sie für den Rechteinhaber handeln dürfen'] },
      { h: '3. Gegendarstellungen', p: ['Glauben Sie, dass Inhalte irrtümlich entfernt wurden, können Sie eine Gegendarstellung senden, mit Ihren Kontaktdaten, einer Beschreibung des Inhalts und der Erklärung, dass er irrtümlich entfernt wurde.'] },
      { h: '4. Wiederholte Verstöße', p: ['Wir können Abos von Nutzern sperren oder beenden, die mehr als einmal Urheberrechte verletzen.'] },
      { h: '5. Marken', p: ['Namen von Geräten, Apps und Sendern auf dieser Website gehören ihren Inhabern und erscheinen nur zur Beschreibung der [Kompatibilität](/geraete/). Ihre Nennung bedeutet keine Billigung.'] },
    ],
  },
};
