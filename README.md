# 🌿 GreenMind AI – Nachhaltige Pflanzenpflege

Eine interaktive Next.js Landing Page, die KI-gestützte Pflanzenkrankheitserkennung mit einem nachhaltigen Ansatz präsentiert.

## 📋 Projektbeschreibung

GreenMind AI ist eine Web-Anwendung im Rahmen des Moduls "Nachhaltigkeit und KI" an der LMU München. Die Website demonstriert ein innovatives Konzept zur Erkennung von Pflanzenkrankheiten mittels Machine Learning (MobileNet V3), das komplett offline funktioniert und ökologische Behandlungsempfehlungen bietet.

### ✨ Highlights

- **Scrollytelling-Animation**: Immersive Bildsequenz mit Crossfade-Effekten
- **Scroll-verknüpfte Animationen**: Smooth Framer Motion Übergänge
- **Premium Dark-Mode Design**: Glasmorphism UI mit Neon-Akzenten
- **Responsives Layout**: Optimiert für Desktop und Mobile

## 🚀 Schnellstart

### Voraussetzungen

- **Node.js** (Version 18 oder höher empfohlen)
- **npm** (wird mit Node.js mitgeliefert)

### Installation

1. **Repository klonen**

   ```bash
   git clone https://gitlab.lrz.de/nachhaltigkeit-und-ki-gruppe-3/nachhaltigkeit-und-ki-gruppe-3.git
   cd nachhaltigkeit-und-ki-gruppe-3
   ```

2. **Abhängigkeiten installieren**

   ```bash
   npm install
   ```

3. **Entwicklungsserver starten**

   ```bash
   npm run dev
   ```

4. **Im Browser öffnen**
   
   Navigiere zu [http://localhost:3000](http://localhost:3000)

## 📁 Projektstruktur

```
plant-website/
├── app/
│   ├── globals.css        # Globale Styles & Tailwind Konfiguration
│   ├── layout.tsx         # Root Layout mit Metadata
│   └── page.tsx           # Hauptseite mit Scrollytelling Content
├── components/
│   └── PlantEvolutionCanvas.tsx  # Scroll-Animation Komponente
├── public/
│   ├── plant_sick.png     # Bild: Kranke Pflanze
│   ├── plant_healthy.png  # Bild: Gesunde Pflanze
│   ├── phone_app.png      # Bild: App Mockup
│   ├── cursor-drop.svg    # Futuristischer Custom Cursor
│   └── sequence/          # Animationssequenz (192 Frames)
├── package.json           # Projekt-Abhängigkeiten
├── tailwind.config.ts     # Tailwind CSS Konfiguration
├── tsconfig.json          # TypeScript Konfiguration
└── README.md              # Diese Datei
```

## 🛠️ Verfügbare Scripts

| Befehl | Beschreibung |
|--------|--------------|
| `npm run dev` | Startet den Entwicklungsserver auf Port 3000 |
| `npm run build` | Erstellt einen optimierten Production Build |
| `npm run start` | Startet den Production Server |
| `npm run lint` | Führt ESLint Code-Analyse durch |

## 🧰 Technologie-Stack

- **Framework**: [Next.js 14](https://nextjs.org/) (App Router)
- **Sprache**: [TypeScript](https://www.typescriptlang.org/)
- **Styling**: [Tailwind CSS](https://tailwindcss.com/)
- **Animationen**: [Framer Motion](https://www.framer.com/motion/)
- **UI**: React 18

## 🎨 Features

### Scrollytelling Experience

Die Website nutzt scroll-verknüpfte Animationen mit drei Hauptbildern:

1. **Kranke Pflanze** (0-33% Scroll) – Visualisiert das Problem
2. **Gesunde Pflanze** (33-66% Scroll) – Zeigt die Lösung
3. **App Mockup** (66-100% Scroll) – Präsentiert das Produkt

### Text-Overlays

Jeder Scroll-Abschnitt enthält narrative Texte:
- "STILLE GEFAHR" – Das Problem
- "MOBILE NET V3" – Die KI-Lösung
- "NACHHALTIGE HEILUNG" – Der ökologische Ansatz
- "PURE LIFE" – Die Vision

## 🌐 Externe Links

- **GitLab Repository**: [nachhaltigkeit-und-ki-gruppe-3](https://gitlab.lrz.de/nachhaltigkeit-und-ki-gruppe-3/nachhaltigkeit-und-ki-gruppe-3)
- **Pflanzen-Lexikon**: [Royal Brinkman Wissensdatenbank](https://royalbrinkman.de/wissensdatenbank/pflanzenschutz-desinfektion/pflanzenkrankheiten)

## 👥 Team

Gruppe 3 – Nachhaltigkeit und KI  
LMU München, Wintersemester 2025/26

## 📄 Lizenz

Dieses Projekt wurde im Rahmen eines Universitätskurses erstellt.

---

**Made with 💚 for sustainable plant care**
