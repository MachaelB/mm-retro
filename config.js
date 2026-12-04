// M&M Retro configuratie
//
// Drie manieren om een retro aan te passen, van snel naar blijvend:
//  1. Ad-hoc via de link:   ?team=Team%20X&klant=Klant&sprint=Sprint%203&datum=11-12-2026
//     (of via het formulier op het startscherm; niets committen nodig)
//  2. Een retro in `retros` hieronder, te openen met ?retro=<id>
//     Retro's met echte team- of klantnamen horen versleuteld in retros.enc.json (zie README),
//     want deze repo is openbaar. Wat hieronder staat, kan iedereen lezen.
//  3. De standaarden in `defaults` aanpassen (geldt voor alle retro's)
//
// In elke tekst kun je placeholders gebruiken:
//   {team} {klant} {sprint} {datum} {facilitator}
// Alles uit `defaults` kun je per retro overschrijven (zelfde veldnaam).

window.MM_CONFIG = {
  defaults: {
    facilitator: "Machael",
    title: "{team} M&M Retrospective",
    subtitle: "{klant} · {sprint} · {datum}",
    goalsTitle: "Deze retro is",
    goals: ["Leuk!", "Leerzaam", "Focus op verbetering"],
    notGoal: "Death by PowerPoint",
    agreementsTitle: "Tijdens deze retro is er ruimte voor",
    agreements: [
      "Discussie",
      "Vragen",
      "Opbouwende kritiek",
      "Ook meepraten als het niet over jou gaat, maar je wel iets toe te voegen hebt",
      "Het eten van M&M's"
    ],
    thanksTitle: "Dank!",
    thanks: "Bedankt {team}. Tot de volgende retro.",

    // Kleuren, in de volgorde van de kleurendia's. Per retro te overschrijven via `questions`, `flavours` en `weights`
    // (objecten met kleur-id als sleutel). `redraw: true` = opeten en opnieuw pakken.
    colors: [
      { id: "groen",  name: "Groen",  hex: "#2fa84f", question: "Wat vind je positief aan het team?",
        flavour: "Groen ligt nergens wakker van: vallen en weer opstaan." },
      { id: "rood",   name: "Rood",   hex: "#d7262e", question: "Welk verbeterpunt zie je voor het werk, de komende sprint of het team?",
        flavour: "Rood is een perfectionist: alles moet tiptop." },
      { id: "bruin",  name: "Bruin",  hex: "#6b3e26", question: "Geef een tip aan het team of aan een teamlid.",
        flavour: "Bruin doet alsof ze geen slechte eigenschappen heeft." },
      { id: "oranje", name: "Oranje", hex: "#f37a1f", question: "Wat heb je de afgelopen sprint geleerd?",
        flavour: "Oranje weet zeker dat er elk moment iets mis kan gaan." },
      { id: "blauw",  name: "Blauw",  hex: "#1f6fd1", question: "Opeten en een nieuwe pakken!",
        flavour: "Blauw wil gewoon blij zijn.", redraw: true },
      { id: "geel",   name: "Geel",   hex: "#f5c400", question: "Wat vond je de afgelopen sprint positief aan het werk?",
        flavour: "Geel vindt alles aan vandaag leuk." }
    ],
    // Achtergrond van start-, doel-, afspraken- en dankdia
    themeColor: "#f5b800",
    // Verdeling in de virtuele schaal (relatief gewicht per kleur, 0 = zit er niet in)
    weights: { groen: 3, geel: 3, rood: 3, bruin: 2, oranje: 3, blauw: 1 }
  },

  retros: [
    // Voorbeeld met overrides:
    // { id: "team-a-s1", team: "Team A", klant: "Klant", sprint: "Sprint 1", datum: "11-12-2026",
    //   weights: { blauw: 0 },
    //   questions: { rood: "Wat houdt ons tegen?" },
    //   thanks: "Dank allemaal, op naar {sprint}+1!" }
  ]
};
