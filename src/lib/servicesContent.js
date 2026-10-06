import { IMG } from "./siteData";

const PROCESS = [
  { title: "Beratung", text: "Wir besprechen Ihr Vorhaben – gern direkt in unserer Ausstellung, wo Sie Materialien und Formate vergleichen können." },
  { title: "Aufmaß und Planung", text: "Vor Ort nehmen wir Maße und Untergrund auf und klären Aufbau, Anschlüsse und Details, bevor Angebot und Zeitplan entstehen." },
  { title: "Materialauswahl", text: "Fliesen, Naturstein, Fugenfarbe und Zubehör werden gemeinsam festgelegt und bemustert." },
  { title: "Umsetzung", text: "Die Arbeiten werden fachgerecht ausgeführt – mit sauberer Baustelle und einer gemeinsamen Abnahme am Ende." },
];

const t = (title, text) => ({ title, text });
const g = (src, alt) => ({ src, alt });
const q = (question, answer) => ({ q: question, a: answer });

export const SERVICE_PAGES = {
  baeder: {
    seoTitle: "Badsanierung & Badgestaltung in Recklinghausen | Fliesen Stöcker",
    seoDescription: "Bäder planen, sanieren und fliesen: 3D-Planung, Großformatfliesen, Naturstein und barrierefreie Umbauten vom Meisterbetrieb in Recklinghausen.",
    heroTitle: "Bäder, die geplant sind – nicht nur gefliest.",
    heroText: "Von der Teilsanierung bis zum vollständig neuen Bad: Wir planen Aufteilung, Material und Ablauf und setzen fachgerecht um.",
    image: IMG.baeder,
    intro: [
      "Heutzutage ist ein Bad keine „Nasszelle“ mehr, sondern der Raum, in dem Sie gerne in den Tag starten möchten. Umso wichtiger ist, dass Aufteilung, Materialien und Details vor der Umsetzung geklärt sind. Wir nehmen uns dafür Zeit – in der Beratung, in der Planung und in der Ausstellung.",
      "Ob Sie nur die Dusche erneuern oder das komplette Bad neu denken: Wir zeigen, was in Ihrem Raum möglich ist, und begleiten das Projekt von der ersten Skizze bis zur Abnahme.",
    ],
    featureImage: IMG.badsanierung,
    featureAlt: "Barrierefreies Bad mit bodengleicher Dusche und großformatigen Fliesen",
    topics: [
      t("Badgestaltung", "Raumaufteilung, Fliesenspiegel, Nischen und Ablagen – abgestimmt auf Nutzung und Licht."),
      t("Großformatfliesen", "Wenige Fugen, ruhige Flächen: Großformate lassen auch kleine Bäder großzügiger wirken."),
      t("3D-Planung", "Das neue Bad vorab räumlich sehen, Varianten vergleichen und sicher entscheiden."),
      t("Komplettsanierung", "Rückbau, Abdichtung, Fliesen und Koordination der weiteren Gewerke in fester Reihenfolge."),
      t("Teilsanierung", "Dusche, Wanne oder einzelne Wandflächen erneuern – ohne das gesamte Bad zu öffnen."),
      t("Barrierefreie Umbauten", "Bodengleiche Duschen, rutschhemmende Böden und durchdachte Wege für langfristig sicheres Wohnen."),
      t("Naturstein", "Marmor, Travertin oder Kalkstein – sorgfältig verlegt und für den Nassbereich geschützt."),
      t("Wand- und Bodenflächen", "Saubere Fugenbilder, präzise Anschlüsse und eine dauerhafte Abdichtung."),
    ],
    process: [
      t("Beratung in der Ausstellung", "Wir sprechen über Wünsche, Budget und den Zustand des vorhandenen Bades und zeigen passende Materialien."),
      t("Aufmaß und 3D-Planung", "Nach dem Aufmaß entsteht ein Planungsvorschlag, den wir gemeinsam anpassen."),
      t("Angebot und Zeitplan", "Sie erhalten ein nachvollziehbares Angebot mit klarer Reihenfolge der Arbeiten."),
      t("Umsetzung und Abnahme", "Wir koordinieren die Gewerke, halten die Baustelle sauber und übergeben das fertige Bad."),
    ],
    materials: [
      t("Feinsteinzeug", "Robust, pflegeleicht und in nahezu jeder Optik – von Beton bis Stein."),
      t("Großformate", "Formate bis 120 × 120 cm und größer für ruhige Flächen mit wenigen Fugen."),
      t("Naturstein", "Echte Materialien mit eigener Zeichnung – hochwertig, langlebig, individuell."),
      t("Mosaik und Dekor", "Gezielte Akzente in Nischen, Duschböden oder auf einzelnen Wandflächen."),
    ],
    gallery: [
      g(IMG.projektBad, "Bad mit Wandfliesen in Marmoroptik und gefliester Wanne"),
      g(IMG.baeder, "Bad mit großformatigen Fliesen und bodengleicher Dusche"),
      g(IMG.badsanierung, "Saniertes Bad mit bodengleicher Dusche in Marmoroptik"),
    ],
    faq: [
      q("Muss für eine neue Dusche das ganze Bad raus?", "Nein. Bei einer Teilsanierung erneuern wir gezielt Dusche, Wanne oder einzelne Wandflächen. Ob das sinnvoll ist, klären wir nach einem Blick auf Abdichtung und Untergrund."),
      q("Was bedeutet barrierefreies Bad?", "Vor allem eine bodengleiche Dusche, rutschhemmende Fliesen und ausreichend Bewegungsfläche. Wir planen das so, dass das Bad heute gut aussieht und auch im Alter funktioniert."),
      q("Kann ich mein neues Bad vorher sehen?", "Ja. Auf Wunsch planen wir Ihr Bad in 3D, damit Sie Aufteilung, Formate und Farben vor dem ersten Handgriff vergleichen können."),
    ],
  },
  wohnraum: {
    seoTitle: "Fliesen im Wohnraum – Böden, Estrich & Fußbodenheizung | Fliesen Stöcker",
    seoDescription: "Großformatfliesen, Holzoptik und Naturstein für Wohnraum, Küche und Flur. Planung, Estrich und Fußbodenheizung aus einer Hand in Recklinghausen.",
    heroTitle: "Böden, die Räume verbinden.",
    heroText: "Wohnraum, Küche, Flur und Essbereich mit einem durchgehenden Belag – geplant bis zum Untergrund.",
    image: IMG.wohnraum,
    intro: [
      "Ein Fliesenboden im Wohnbereich ist eine Entscheidung für Jahrzehnte. Er muss zu Licht, Möbeln und Nutzung passen, angenehm sein und mit der Fußbodenheizung zusammenspielen.",
      "Wir planen den gesamten Aufbau: vom Estrich über die Heizung bis zum sichtbaren Belag. So entstehen fugenarme Flächen, die vom Flur bis zur Terrassentür durchlaufen.",
    ],
    featureImage: IMG.holzoptik,
    featureAlt: "Wohnraum mit großformatigen Fliesen in heller Holzoptik",
    topics: [
      t("Fliesen im Wohnbereich", "Durchgehende Böden für Wohnen, Küche, Essen und Flur – mit sauberen Übergängen."),
      t("Estrich", "Der richtige Untergrund entscheidet über Ebenheit und Haltbarkeit des Belags."),
      t("Fußbodenheizung", "Fliesen leiten Wärme besonders gut – wir stimmen Aufbau und Verlegung darauf ab."),
      t("Planung", "Verlegerichtung, Fugenbild und Anschlüsse werden vor Beginn festgelegt."),
      t("Großformatfliesen", "Große Formate für ruhige, großzügige Flächen mit wenigen Fugen."),
      t("Holzoptik", "Die Wirkung von Holz mit der Robustheit von Feinsteinzeug – auch in Küche und Flur."),
      t("Naturstein", "Kalkstein, Travertin oder Schiefer für Böden mit Charakter."),
    ],
    process: PROCESS,
    materials: [
      t("Holzoptik", "Dielen- und Parkettoptiken in vielen Farbtönen, unempfindlich gegen Feuchtigkeit und Kratzer."),
      t("Betonoptik", "Ruhige, moderne Flächen – gut kombinierbar mit Holz und warmen Farben."),
      t("Großformate", "Formate ab 60 × 120 cm, auf Wunsch fugenarm bis in den Flur durchgezogen."),
      t("Naturstein", "Echte Steinböden für repräsentative Wohnbereiche."),
    ],
    gallery: [
      g(IMG.projektWohnraum, "Küche und Essbereich mit Fliesen in Holzoptik"),
      g(IMG.wohnraum, "Wohnraum mit großformatigen Fliesen in Betonoptik"),
      g(IMG.holzoptik, "Helle Fliesen in Holzoptik mit Blick in den Garten"),
    ],
    faq: [
      q("Passen Fliesen zur Fußbodenheizung?", "Sehr gut, denn Fliesen leiten Wärme besonders effizient. Wir stimmen Estrich, Heizung und Verlegung aufeinander ab."),
      q("Wirken Fliesen in Holzoptik im Wohnzimmer nicht kalt?", "Moderne Holzoptiken sehen Holz sehr ähnlich, sind aber unempfindlich gegen Feuchtigkeit und Kratzer. Mit Fußbodenheizung sind sie angenehm warm."),
      q("Kann der Boden durchgehend vom Flur bis zur Küche laufen?", "Ja, gerade mit Großformaten entstehen ruhige Flächen ohne Übergänge. Verlegerichtung und Fugenbild planen wir vorab."),
    ],
  },
  treppen: {
    seoTitle: "Treppen fliesen & renovieren | Fliesen Stöcker Recklinghausen",
    seoDescription: "Treppen mit Fliesen, Großformaten oder Naturstein in Blockstufenoptik – Renovierung und Neubelag vom Meisterbetrieb.",
    heroTitle: "Treppen, die täglich benutzt werden – und gut aussehen.",
    heroText: "Ob Renovierung oder Neubau: Wir belegen Treppen mit Fliesen, Großformaten und Naturstein – sauber, sicher und passend zum Boden.",
    image: IMG.treppen,
    intro: [
      "Eine Treppe ist eine der am stärksten beanspruchten Flächen im Haus. Sie muss trittsicher sein, Kanten müssen halten, und die Optik soll zum angrenzenden Boden passen.",
      "Wir belegen Innen- und Außentreppen – vom klassischen Fliesenformat bis zur Blockstufenoptik aus Naturstein oder Großformat.",
    ],
    featureImage: IMG.projektTreppe,
    featureAlt: "Sanierte Treppe mit anthrazitfarbenen Großformatfliesen",
    topics: [
      t("Klassische Fliesen", "Bewährte Formate mit passenden Stufenkanten und Sockeln."),
      t("Fugenbild", "Fugen laufen von der Stufe in den Boden durch – ein Detail, das man sieht."),
      t("Großformate", "Stufen aus einem Stück für eine ruhige, moderne Wirkung."),
      t("Naturstein", "Granit, Kalkstein oder Schiefer als Massivstufe oder Belag."),
      t("Blockstufenoptik", "Die Wirkung massiver Stufen, umgesetzt mit Fliesen oder Naturstein."),
      t("Renovierung", "Bestehende Treppen neu belegen – auch über vorhandenen Belägen."),
    ],
    process: PROCESS,
    materials: [
      t("Feinsteinzeug", "Rutschhemmende Oberflächen, passend zum Bodenbelag der angrenzenden Räume."),
      t("Naturstein", "Massive Stufen oder Belag mit gerundeter oder gerader Kante."),
      t("Stufenprofile", "Kanten aus Metall oder Stein für Sicherheit und Haltbarkeit."),
    ],
    gallery: [
      g(IMG.treppen, "Treppe in Blockstufenoptik aus Naturstein"),
      g(IMG.projektTreppe, "Gefliester Eingang mit Treppenstufen"),
      g(IMG.eingang, "Eingangsbereich mit Treppenanschluss"),
    ],
    faq: [
      q("Kann eine bestehende Treppe neu belegt werden?", "In vielen Fällen ja, auch über vorhandenen Belägen. Wir prüfen vor Ort Untergrund, Aufbauhöhen und Stufenmaße."),
      q("Was ist Blockstufenoptik?", "Die Stufen wirken wie massive Blöcke aus einem Stück. Umgesetzt wird das mit Fliesen oder Naturstein und passenden Kanten."),
    ],
  },
  bodenaufbereitung: {
    seoTitle: "Bodenaufbereitung – Reinigung, Versiegelung & Auffrischung | Fliesen Stöcker",
    seoDescription: "Bestehende Fliesen- und Natursteinböden reinigen, auffrischen, versiegeln und Schäden beseitigen – professionell aus Recklinghausen.",
    heroTitle: "Bestehende Böden wieder in Form bringen.",
    heroText: "Nicht jeder Boden muss raus. Viele Fliesen- und Natursteinflächen lassen sich reinigen, auffrischen und dauerhaft schützen.",
    image: IMG.boden,
    intro: [
      "Fliesen und Naturstein verlieren mit den Jahren ihren Glanz, Fugen verfärben sich, einzelne Fliesen sind beschädigt. Oft ist das kein Grund für einen neuen Boden.",
      "Mit der passenden Reinigung, Oberflächenbehandlung und Versiegelung bringen wir bestehende Beläge wieder in einen guten Zustand – schneller und günstiger als ein Austausch.",
    ],
    featureImage: IMG.naturstein,
    featureAlt: "Natursteinmuster aus Travertin, Kalkstein und Schiefer",
    topics: [
      t("Reinigung", "Grund- und Intensivreinigung von Fliesen, Fugen und Naturstein mit materialgerechten Mitteln."),
      t("Beläge auffrischen", "Matte oder fleckige Oberflächen wieder gleichmäßig und ansehnlich machen."),
      t("Versiegelung", "Schutz vor Flecken und Feuchtigkeit – für Naturstein und unglasierte Fliesen."),
      t("Oberflächenbehandlung", "Schleifen, Kristallisieren oder Imprägnieren, je nach Material und Zustand."),
      t("Schäden beseitigen", "Einzelne Fliesen austauschen, Fugen erneuern, Risse fachgerecht schließen."),
    ],
    process: [
      t("Begutachtung", "Wir sehen uns den Boden vor Ort an und bewerten Material, Zustand und Aufwand."),
      t("Probefläche", "An einer kleinen Stelle zeigen wir, welches Ergebnis erreichbar ist."),
      t("Bearbeitung", "Reinigung, Ausbesserung und Oberflächenbehandlung in der passenden Reihenfolge."),
      t("Schutz und Pflege", "Versiegelung oder Imprägnierung und Hinweise zur richtigen Pflege."),
    ],
    materials: [
      t("Naturstein", "Marmor, Travertin, Granit, Schiefer – jedes Material braucht ein eigenes Verfahren."),
      t("Feinsteinzeug und Steingut", "Reinigung von Belag und Fugen, Austausch beschädigter Fliesen."),
      t("Fugen", "Fugen reinigen, auffrischen oder komplett erneuern."),
    ],
    gallery: [
      g(IMG.boden, "Frisch versiegelter Natursteinboden"),
      g(IMG.naturstein, "Natursteinmuster in verschiedenen Oberflächen"),
      g(IMG.projektTerrasse, "Terrasse mit großformatigen Platten"),
    ],
    faq: [
      q("Lohnt sich die Aufbereitung statt eines neuen Bodens?", "Oft ja. Viele Naturstein- und Fliesenböden lassen sich reinigen, auffrischen und versiegeln – schneller und günstiger als ein Austausch."),
      q("Woher weiß ich vorher, wie das Ergebnis aussieht?", "Wir legen auf Wunsch eine kleine Probefläche an, damit Sie das erreichbare Ergebnis sehen."),
    ],
  },
  balkone: {
    seoTitle: "Balkon fliesen & sanieren | Fliesen Stöcker Recklinghausen",
    seoDescription: "Balkonsanierung mit frostsicheren Fliesen, klassischen Formaten oder Großformaten – inklusive Abdichtung und Anschlüssen.",
    heroTitle: "Balkone, die Wetter aushalten.",
    heroText: "Frostsichere Beläge, funktionierende Abdichtung und saubere Anschlüsse – die Grundlage für einen Balkon ohne Folgeschäden.",
    image: IMG.balkone,
    intro: [
      "Balkone sind Wind, Regen und Frost ausgesetzt. Schäden entstehen meist nicht am Belag, sondern darunter: an Abdichtung, Gefälle und Anschlüssen.",
      "Deshalb betrachten wir bei jeder Balkonsanierung den gesamten Aufbau und wählen Fliesen, die dauerhaft frostsicher und rutschhemmend sind.",
    ],
    featureImage: IMG.balkone,
    featureAlt: "Sanierter Balkon mit großformatigen Feinsteinzeugfliesen",
    topics: [
      t("Fliesen für außen", "Frostsicheres Feinsteinzeug mit rutschhemmender Oberfläche."),
      t("Klassische Formate", "Bewährte Formate mit ausreichenden Fugen für Bewegungen im Untergrund."),
      t("Großformate", "Ruhige Flächen mit wenigen Fugen – auch auf dem Balkon möglich."),
      t("Sanierung", "Rückbau, Abdichtung, Gefälle und neuer Belag in einem Ablauf."),
    ],
    process: PROCESS,
    materials: [
      t("Feinsteinzeug 2 cm", "Stabile Außenplatten, verlegt im Verbund oder auf Stelzlagern."),
      t("Frostsichere Fliesen", "Klassische Formate in Stein-, Beton- oder Holzoptik."),
      t("Randprofile und Entwässerung", "Saubere Abschlüsse und ein funktionierender Wasserablauf."),
    ],
    gallery: [
      g(IMG.balkone, "Balkon mit großformatigen Außenfliesen"),
      g(IMG.terrassen, "Terrasse mit Natursteinplatten"),
      g(IMG.eingang, "Außenbereich mit anthrazitfarbenen Großformaten"),
    ],
    faq: [
      q("Warum ist die Abdichtung beim Balkon so wichtig?", "Schäden entstehen meist unter dem Belag. Deshalb betrachten wir Abdichtung, Gefälle und Anschlüsse immer mit."),
      q("Gehen Großformate auch auf dem Balkon?", "Ja, mit frostsicherem Feinsteinzeug und dem passenden Verlegesystem."),
    ],
  },
  terrassen: {
    seoTitle: "Terrassen mit Naturstein & Großformat | Fliesen Stöcker Recklinghausen",
    seoDescription: "Terrassen aus Feinsteinzeug, Naturstein und Großformatplatten – fachgerecht geplant und verlegt für dauerhafte Außenflächen.",
    heroTitle: "Terrassen, die den Wohnraum nach außen fortsetzen.",
    heroText: "Naturstein und Großformatplatten für Außenflächen, die zum Haus passen und viele Sommer überstehen.",
    image: IMG.terrassen,
    intro: [
      "Eine gute Terrasse beginnt mit der Frage, wie sie genutzt wird: als Fortsetzung des Wohnraums, als Sitzplatz am Garten oder als Fläche am Pool.",
      "Daraus ergeben sich Material, Format und Aufbau. Wir verlegen Feinsteinzeug und Naturstein auf Splitt, auf Stelzlagern oder im festen Verbund – je nach Untergrund und Anspruch.",
    ],
    featureImage: IMG.projektTerrasse,
    featureAlt: "Gartenterrasse aus hellen Natursteinplatten",
    topics: [
      t("Fliesen für Außenflächen", "Frostsicher, rutschhemmend und farbecht – auch bei direkter Sonne."),
      t("Naturstein", "Kalkstein, Granit oder Quarzit mit natürlicher Oberfläche."),
      t("Großformat", "Platten ab 60 × 60 cm für ruhige, großzügige Flächen."),
      t("Außenflächen", "Terrasse, Gartenweg und Poolumrandung aus einem Material."),
    ],
    process: PROCESS,
    materials: [
      t("Feinsteinzeug 2 cm", "Die robuste Lösung für Terrassen – in Stein-, Holz- oder Betonoptik."),
      t("Naturstein", "Echte Oberflächen, die mit den Jahren schöner werden."),
      t("Verlegearten", "Lose auf Splitt, auf Stelzlagern oder fest im Drainmörtel."),
    ],
    gallery: [
      g(IMG.projektTerrasse, "Terrasse mit Plattenbelag am Backsteinhaus"),
      g(IMG.terrassen, "Gartenterrasse mit Großformatplatten"),
      g(IMG.holzoptik, "Übergang von Wohnraum zur Terrasse"),
    ],
    faq: [
      q("Welche Verlegearten gibt es?", "Lose auf Splitt, auf Stelzlagern oder fest im Drainmörtel. Welche passt, hängt vom Untergrund und von der Nutzung ab."),
      q("Naturstein oder Feinsteinzeug?", "Naturstein wirkt individuell und altert schön, Feinsteinzeug ist besonders pflegeleicht. In der Ausstellung können Sie beides direkt vergleichen."),
    ],
  },
  eingangsbereiche: {
    seoTitle: "Eingangsbereiche fliesen | Fliesen Stöcker Recklinghausen",
    seoDescription: "Robuste und repräsentative Eingangsbereiche mit Fliesen, Naturstein und Großformaten – für Wohnhäuser und Geschäftsräume.",
    heroTitle: "Der erste Eindruck hält lange.",
    heroText: "Eingangsbereiche brauchen Oberflächen, die Schmutz, Nässe und Frequenz vertragen – und trotzdem hochwertig wirken.",
    image: IMG.eingang,
    intro: [
      "Hauseingang, Flur und Treppenhaus werden täglich beansprucht: nasse Schuhe, Kies, Kinderwagen, Einkäufe. Der Belag muss das aushalten und leicht zu reinigen sein.",
      "Gleichzeitig ist der Eingang das Erste, was Besucher sehen. Wir kombinieren robuste Materialien mit einer klaren, hochwertigen Gestaltung.",
    ],
    featureImage: IMG.eingang,
    featureAlt: "Eingangsbereich mit anthrazitfarbenen Großformatfliesen",
    topics: [
      t("Fliesen", "Strapazierfähiges Feinsteinzeug mit rutschhemmender Oberfläche."),
      t("Naturstein", "Granit, Basalt oder Schiefer für repräsentative Eingänge."),
      t("Großformate", "Wenige Fugen, weniger Schmutzkanten, ruhige Wirkung."),
      t("Robuste Oberflächen", "Abriebfest, frostsicher außen, pflegeleicht innen."),
      t("Hochwertige Gestaltung", "Sockel, Übergänge und Treppenanschlüsse als durchgängiges Bild."),
    ],
    process: PROCESS,
    materials: [
      t("Feinsteinzeug", "In Stein- und Betonoptik, innen und außen aus einer Serie."),
      t("Naturstein", "Hart und langlebig – ideal für stark genutzte Bereiche."),
      t("Sauberlaufzonen", "Integrierte Matten und Roste, sauber in den Belag eingefasst."),
    ],
    gallery: [
      g(IMG.eingang, "Eingangsbereich mit Großformatfliesen"),
      g(IMG.projektTreppe, "Gefliester Hauseingang mit Stufen"),
      g(IMG.wohnraum, "Übergang vom Flur in den Wohnraum"),
    ],
    faq: [
      q("Welche Fliesen eignen sich für den Hauseingang?", "Abriebfeste, rutschhemmende Beläge, außen frostsicher. Innen und außen lässt sich oft dieselbe Serie verwenden."),
      q("Lassen sich Schmutzfangmatten integrieren?", "Ja, Sauberlaufzonen fassen wir sauber in den Belag ein."),
    ],
  },
};