# REPQORA — Workout Tracker & Planner

<p align="center">
  <a href="https://comorpetros-projects.github.io/REPQORA/"><strong>OPEN REPQORA — LIVE APP</strong></a>
</p>

REPQORA is a personal workout tracker and training planner. It brings your training program, active workout logging, exercise library, weekly planning, progress overview, and achievements together in one responsive web app.

**Live app:** https://comorpetros-projects.github.io/REPQORA/

---

## Install REPQORA on your phone

REPQORA is a Progressive Web App (PWA). You can add it to your phone's Home Screen and open it like an app, without installing it from an app store.

### Android — Google Chrome

1. Open Google Chrome on your Android phone.
2. Visit **https://comorpetros-projects.github.io/REPQORA/**.
3. Wait for the app to finish loading.
4. Open Chrome's menu (the three dots).
5. Tap **Install app**. If that option is not shown, look for **Add to Home screen**.
6. Confirm the installation.
7. Open REPQORA from the new Home Screen icon.

### iPhone or iPad — Safari

1. Open Safari.
2. Visit **https://comorpetros-projects.github.io/REPQORA/**.
3. Tap the **Share** button.
4. Choose **Add to Home Screen**.
5. Confirm by tapping **Add**.
6. Open REPQORA from the Home Screen.

### Desktop — Chrome or Edge

1. Open the live app in Chrome or Microsoft Edge.
2. Look for the install icon in the address bar, or open the browser menu.
3. Choose **Install REPQORA** (the wording may vary by browser).
4. Confirm the installation.

> **Installation note:** Open the live website over HTTPS and allow it to finish loading before trying to install. If the install option does not appear, refresh the page and check again after the latest GitHub Pages deployment has completed. Browser menus and PWA installation support can vary by device and browser.

---

## What REPQORA does

### Dashboard
- Gives you a central overview of your training workspace.
- Helps you get to the main training and planning sections.

### Training Program
- Organizes your training into a weekly program with training days.
- Displays the exercises assigned to each day.
- Supports exercise and set details such as reps and weight.
- Lets you work with your program's exercise list.

### Active Workout
- Start and finish a workout session.
- Mark exercises or sets as completed, skipped, or reset where available.
- Record set details, including reps and weight.
- Add or remove sets and remove exercises from a session.
- Add workout or exercise notes.
- Save completed sessions to your workout history.

### Exercise Library
- Browse and search the available exercise collection.
- Filter exercises by muscle group and equipment.
- Add your own custom exercises.
- Use exercise information when building or editing your training program.

### Planner
- View and manage your weekly training schedule.
- Keep your planned training days organized.

### Analytics
- Review basic training and progress summaries.
- Use the available charts and statistics to get an overview of your activity.

### Achievements
- View the app's available training achievements and milestones.
- Track the achievement feedback provided by REPQORA.

### Settings and data
- Adjust available appearance preferences, including themes and text sizing.
- Choose available weight-unit preferences.
- Export your app data as a JSON backup.
- Import a previously exported JSON backup.

### Account and cloud saving
- REPQORA includes account sign-in connected to Supabase.
- The app saves workout and program information in the browser and queues supported cloud saves.
- Cloud saving depends on a working internet connection and the account/session being available.

---

## Data, backups, and offline behavior

- REPQORA uses browser storage to keep app data on the device.
- Supported cloud saves use Supabase.
- Use the JSON export option in Settings to create a backup you can keep separately.
- Use JSON import to restore a compatible backup.

**Important:** Installing REPQORA as a PWA does not mean every feature works fully offline. The service worker provides an offline fallback page for navigation when the network is unavailable; the app's data sync and account features require connectivity. For the most reliable experience, open REPQORA while connected to the internet.

Keep your own backup of important training data. Do not rely on a browser or device as the only copy.

---

## Getting started

1. Open REPQORA using the live app link at the top of this page.
2. Sign in if prompted.
3. Open **Training Program** and review your training days and exercises.
4. Open **Exercise Library** to search for exercises or add a custom exercise.
5. Use **Planner** to review your weekly schedule.
6. Start a session from **Active Workout** when you are ready to train.
7. Record your sets, reps, weights, and notes.
8. Finish the workout to save it to your history.
9. Visit **Analytics** and **Achievements** to review the available progress information.
10. Export a JSON backup from **Settings** from time to time.

---

## Run the project locally

REPQORA is built with Vite and JavaScript.

### Requirements
- Node.js (current LTS version recommended)
- npm

### Setup

```bash
git clone https://github.com/ComorPetros-Projects/REPQORA.git
cd REPQORA
npm install
npm run dev
```

Vite will show a local development URL in the terminal. Open that URL in your browser.

### Production build

```bash
npm run build
```

The production build is generated in the `dist/` directory.

To preview the production build locally:

```bash
npm run preview
```

---

## Technology

- JavaScript
- Vite
- Supabase for account and supported cloud-save functionality
- Browser storage for local app data
- Chart.js for charts
- FullCalendar for calendar-related UI components
- Exercise data library and supporting utility packages

---

## Project and deployment

- **Repository:** https://github.com/ComorPetros-Projects/REPQORA
- **Live application:** https://comorpetros-projects.github.io/REPQORA/
- **Deployment:** GitHub Pages via GitHub Actions

---

## Notes

REPQORA is an evolving project. The sections above describe the functionality available in the current active application. Features represented by separate source modules but not yet connected to the active app are not described as released features here.

If you find a problem, please report it through the repository's Issues section.
