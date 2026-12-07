import { translateDOM, applyLanguageDirection, observeTranslations } from "./i18n.js";
import { iso6393 } from "iso-639-3";
import { initializeRepqoraAuth } from "./services/auth/repqora-auth.js";
import { supabase } from "./services/supabase.js";
import { DATABASE_EXERCISES, getDatabaseExercises } from "./data/exercise-database.js";
const DAYS = [
  {
    name: "Back and Biceps",
    exercises: [
      "Lat pull down", "High row machine", "Pulley row",
      "Circular row", "Peck back", "Alternate bicep curls machine",
      "Hammer curls seated"
    ]
  },
  {
    name: "Legs",
    exercises: [
      "Leg extension", "Leg press quads", "Bulgarian split squat",
      "Hip thrust", "Leg curl seated", "Leg curl lying",
      "Standing calf raise"
    ]
  },
  {
    name: "Chest and Triceps",
    exercises: [
      "Vertical chest press", "Incline chest press machine",
      "Peck deck", "Panatta flies", "Side laterals dumbbells",
      "Dips machine", "Barbell push down"
    ]
  },
  {
    name: "Shoulders and Arms",
    exercises: [
      "Shoulder press machine", "Side laterals machine",
      "Face pulls", "Barbell bicep curls", "Rope hammer curls",
      "Rope tricep extension", "Overhead tricep extension machine"
    ]
  },
  {
    name: "Legs",
    exercises: [
      "Single leg extension", "Adductors", "Hack squat machine",
      "Abductors", "Single leg curl", "Goblet squat dumbbell",
      "Calf press"
    ]
  }
];

const EXTRA_EXERCISES = [
  ["Bench press", "Chest"], ["Incline dumbbell press", "Chest"],
  ["Decline bench press", "Chest"], ["Cable crossover", "Chest"],
  ["Push ups", "Chest"], ["Chest fly machine", "Chest"],
  ["Pull ups", "Back"], ["Seated cable row", "Back"],
  ["Barbell row", "Back"], ["One arm dumbbell row", "Back"],
  ["Straight arm pulldown", "Back"], ["Deadlift", "Back"],
  ["Dumbbell shoulder press", "Shoulders"],
  ["Arnold press", "Shoulders"], ["Front raises", "Shoulders"],
  ["Reverse fly", "Shoulders"], ["Upright row", "Shoulders"],
  ["Barbell curl", "Biceps"], ["Dumbbell curl", "Biceps"],
  ["Preacher curl", "Biceps"], ["Concentration curl", "Biceps"],
  ["Tricep pushdown", "Triceps"], ["Skull crushers", "Triceps"],
  ["Close grip bench press", "Triceps"],
  ["Squat", "Legs"], ["Romanian deadlift", "Legs"],
  ["Lunges", "Legs"], ["Leg press", "Legs"],
  ["Leg curl", "Legs"], ["Calf raises", "Legs"],
  ["Glute bridge", "Glutes"], ["Cable kickback", "Glutes"],
  ["Plank", "Abs"], ["Crunches", "Abs"],
  ["Hanging leg raises", "Abs"]
];

const LIBRARY_EXERCISES = [
  ["Barbell Bench Press","Chest","Barbell"],
  ["Dumbbell Bench Press","Chest","Dumbbells"],
  ["Incline Barbell Press","Chest","Barbell"],
  ["Incline Dumbbell Press","Chest","Dumbbells"],
  ["Decline Bench Press","Chest","Barbell"],
  ["Machine Chest Press","Chest","Machine"],
  ["Incline Chest Press Machine","Chest","Machine"],
  ["Pec Deck","Chest","Machine"],
  ["Cable Chest Fly","Chest","Cable"],
  ["Low Cable Fly","Chest","Cable"],
  ["High Cable Fly","Chest","Cable"],
  ["Push Up","Chest","Bodyweight"],
  ["Wide Push Up","Chest","Bodyweight"],
  ["Close Grip Push Up","Chest","Bodyweight"],
  ["Dips","Chest","Bodyweight"],
  ["Assisted Dips","Chest","Machine"],
  ["Landmine Press","Chest","Barbell"],
  ["Svend Press","Chest","Plate"],
  ["Floor Press","Chest","Dumbbells"],
  ["Single Arm Cable Fly","Chest","Cable"],

  ["Pull Up","Back","Bodyweight"],
  ["Chin Up","Back","Bodyweight"],
  ["Lat Pulldown","Back","Cable"],
  ["Close Grip Lat Pulldown","Back","Cable"],
  ["Wide Grip Lat Pulldown","Back","Cable"],
  ["Neutral Grip Pulldown","Back","Cable"],
  ["Seated Cable Row","Back","Cable"],
  ["Chest Supported Row","Back","Machine"],
  ["Barbell Bent Over Row","Back","Barbell"],
  ["Pendlay Row","Back","Barbell"],
  ["One Arm Dumbbell Row","Back","Dumbbells"],
  ["T Bar Row","Back","Machine"],
  ["Machine High Row","Back","Machine"],
  ["Machine Low Row","Back","Machine"],
  ["Straight Arm Pulldown","Back","Cable"],
  ["Face Pull","Back","Cable"],
  ["Rack Pull","Back","Barbell"],
  ["Back Extension","Back","Bodyweight"],
  ["Inverted Row","Back","Bodyweight"],
  ["Dumbbell Pullover","Back","Dumbbells"],

  ["Overhead Press","Shoulders","Barbell"],
  ["Seated Dumbbell Shoulder Press","Shoulders","Dumbbells"],
  ["Machine Shoulder Press","Shoulders","Machine"],
  ["Arnold Press","Shoulders","Dumbbells"],
  ["Dumbbell Lateral Raise","Shoulders","Dumbbells"],
  ["Cable Lateral Raise","Shoulders","Cable"],
  ["Machine Lateral Raise","Shoulders","Machine"],
  ["Front Raise","Shoulders","Dumbbells"],
  ["Cable Front Raise","Shoulders","Cable"],
  ["Reverse Pec Deck","Shoulders","Machine"],
  ["Bent Over Reverse Fly","Shoulders","Dumbbells"],
  ["Upright Row","Shoulders","Barbell"],
  ["Landmine Shoulder Press","Shoulders","Barbell"],

  ["Barbell Bicep Curl","Biceps","Barbell"],
  ["EZ Bar Curl","Biceps","EZ Bar"],
  ["Dumbbell Bicep Curl","Biceps","Dumbbells"],
  ["Hammer Curl","Biceps","Dumbbells"],
  ["Cable Bicep Curl","Biceps","Cable"],
  ["Preacher Curl","Biceps","Machine"],
  ["Concentration Curl","Biceps","Dumbbells"],
  ["Incline Dumbbell Curl","Biceps","Dumbbells"],
  ["Spider Curl","Biceps","Dumbbells"],
  ["Reverse Curl","Biceps","Barbell"],
  ["Bayesian Cable Curl","Biceps","Cable"],

  ["Tricep Pushdown","Triceps","Cable"],
  ["Rope Pushdown","Triceps","Cable"],
  ["Straight Bar Pushdown","Triceps","Cable"],
  ["Overhead Cable Extension","Triceps","Cable"],
  ["Overhead Dumbbell Extension","Triceps","Dumbbells"],
  ["Skull Crusher","Triceps","EZ Bar"],
  ["Close Grip Bench Press","Triceps","Barbell"],
  ["Tricep Kickback","Triceps","Dumbbells"],
  ["Assisted Tricep Dip","Triceps","Machine"],
  ["Diamond Push Up","Triceps","Bodyweight"],

  ["Barbell Squat","Legs","Barbell"],
  ["Goblet Squat","Legs","Dumbbells"],
  ["Hack Squat","Legs","Machine"],
  ["Leg Press","Legs","Machine"],
  ["Leg Extension","Legs","Machine"],
  ["Seated Leg Curl","Legs","Machine"],
  ["Lying Leg Curl","Legs","Machine"],
  ["Romanian Deadlift","Legs","Barbell"],
  ["Dumbbell Romanian Deadlift","Legs","Dumbbells"],
  ["Bulgarian Split Squat","Legs","Dumbbells"],
  ["Walking Lunges","Legs","Dumbbells"],
  ["Reverse Lunge","Legs","Dumbbells"],
  ["Step Up","Legs","Bodyweight"],
  ["Front Squat","Legs","Barbell"],
  ["Smith Machine Squat","Legs","Machine"],
  ["Sissy Squat","Legs","Bodyweight"],
  ["Standing Calf Raise","Legs","Machine"],
  ["Seated Calf Raise","Legs","Machine"],
  ["Calf Press","Legs","Machine"],
  ["Adductor Machine","Legs","Machine"],
  ["Abductor Machine","Glutes","Machine"],

  ["Hip Thrust","Glutes","Barbell"],
  ["Glute Bridge","Glutes","Bodyweight"],
  ["Cable Glute Kickback","Glutes","Cable"],
  ["Dumbbell Glute Bridge","Glutes","Dumbbells"],
  ["Single Leg Hip Thrust","Glutes","Bodyweight"],
  ["Frog Pump","Glutes","Bodyweight"],
  ["Cable Pull Through","Glutes","Cable"],
  ["Step Up Glute Focus","Glutes","Bodyweight"],

  ["Plank","Abs","Bodyweight"],
  ["Side Plank","Abs","Bodyweight"],
  ["Crunch","Abs","Bodyweight"],
  ["Cable Crunch","Abs","Cable"],
  ["Reverse Crunch","Abs","Bodyweight"],
  ["Hanging Knee Raise","Abs","Bodyweight"],
  ["Hanging Leg Raise","Abs","Bodyweight"],
  ["Dead Bug","Abs","Bodyweight"],
  ["Bird Dog","Abs","Bodyweight"],
  ["Ab Wheel Rollout","Abs","Ab Wheel"],
  ["Russian Twist","Abs","Bodyweight"],
  ["Mountain Climbers","Abs","Bodyweight"]
].map(([name, muscle, equipment]) => ({
  name, muscle, equipment, source: "REPQORA Library"
}));
const KEY = "repqora_complete_v1";

function freshState() {
  return {
    activeDay: 0,
    selectedPage: "dashboard",
    days: DAYS.map((day, i) => ({
      id: "day-" + (i + 1),
      name: day.name,
      exercises: day.exercises.map((name, j) => ({
        id: "ex-" + i + "-" + j,
        name,
        sets: Array.from({ length: 4 }, (_, n) => ({
          reps: [12, 10, 8, 6][n],
          weight: "",
          done: false
        })),
        status: "pending"
      })),
      status: "pending",
      notes: ""
    })),
    history: [],
    schedule: {},
    customExercises: [],
    workoutStarted: null
  };
}

let state;
try {
  const saved = JSON.parse(localStorage.getItem(KEY));
  state = saved && Array.isArray(saved.days) ? saved : freshState();
} catch {
  state = freshState();
}

function save() {
  localStorage.setItem(KEY, JSON.stringify(state));
  queueRepqoraCloudSave();
}

function escapeHTML(value) {
  return String(value ?? "").replace(/[&<>"']/g, c => ({
    "&": "&amp;", "<": "&lt;", ">": "&gt;",
    '"': "&quot;", "'": "&#39;"
  })[c]);
}

function allExercises() {
  const personal = state.days.flatMap(d => d.exercises.map(e => ({
    name: e.name,
    muscle: muscleFor(e.name),
    muscles: [muscleFor(e.name)]
  })));

  const extras = EXTRA_EXERCISES.map(([name, muscle]) => ({
    name, muscle, muscles: [muscle]
  }));

  const legacy = LIBRARY_EXERCISES.map(item => {
    if (Array.isArray(item)) {
      return {
        name: item[0],
        muscle: item[1],
        muscles: [item[1]],
        equipment: item[2] || "Not specified",
        equipmentList: item[2] ? [item[2]] : []
      };
    }
    return item;
  });

  const combined = [
    ...personal,
    ...extras,
    ...legacy,
    ...getDatabaseExercises(getPreferences().language),
    ...state.customExercises
  ];

  return [
    ...new Map(
      combined.map(e => [e.name.toLowerCase(), e])
    ).values()
  ];
}
function muscleFor(name) {
  const n = name.toLowerCase();
  if (/curl|bicep|hammer/.test(n)) return "Biceps";
  if (/tricep|push down|extension/.test(n)) return /leg|calf|single/.test(n) ? "Legs" : "Triceps";
  if (/leg|squat|calf|adductor|abductor|hip thrust|bulgarian|hack/.test(n)) return "Legs";
  if (/row|pulldown|pull down|back|lat|deadlift|pull up/.test(n)) return "Back";
  if (/shoulder|lateral|face pull|arnold/.test(n)) return "Shoulders";
  if (/glute|kickback|hip thrust/.test(n)) return "Glutes";
  if (/plank|crunch|abs/.test(n)) return "Abs";
  return "Chest";
}

function page(title, subtitle, content) {
  return `
    <div class="page-heading">
      <div><div class="eyebrow">REPQORA / WORKSPACE</div>
      <h1>${title}</h1><p>${subtitle}</p></div>
    </div>${content}`;
}

function button(label, action, cls = "") {
  return `<button class="btn ${cls}" data-action="${action}">${label}</button>`;
}

function renderDashboard() {
  const total = state.history.length;
  const completed = state.days.filter(d => d.status === "completed").length;
  const exercises = state.days.reduce((n, d) => n + d.exercises.length, 0);
  const recent = state.history.map((entry, index) => ({ ...entry, historyIndex: index })).slice(-5).reverse();

  return page("Dashboard", "Your training overview.", `
    <div class="welcome-panel">
      <div><span class="eyebrow">YOUR FITNESS WORKSPACE</span>
      <h2>Build consistency.<br><span>Track every session.</span></h2>
      <p>Your training progress, organized in one place.</p></div>
      <div class="welcome-mark">R<span>.</span></div>
    </div>
    <div class="stats-grid">
      ${stat("WORKOUTS COMPLETED", total)}
      ${stat("TRAINING DAYS", completed + " / 5")}
      ${stat("PERSONAL EXERCISES", exercises)}
      ${stat("EXERCISE LIBRARY", allExercises().length)}
    </div>
    <div class="content-grid">
      <section class="panel">
        <div class="section-head"><div><h2>Your ${state.days.length}-Day Program</h2><p>Choose a training day to begin.</p></div>
        ${button("View all", "workouts", "btn-quiet")}</div>
        <div class="day-list">${state.days.map((d, i) => `
          <div class="day-row">
            <div class="day-number">${String(i + 1).padStart(2, "0")}</div>
            <div class="grow"><strong>${escapeHTML(d.name)}</strong>
            <small>${d.exercises.length} exercises · 4 sets each</small></div>
            <span class="status ${d.status}">${d.status}</span>
            <div style="display:flex;align-items:center;gap:8px;">
              <button class="icon-btn" data-action="open-day" data-day="${i}">→</button>
              <button class="icon-btn day-delete-btn" data-action="delete-training-day" data-day="${i}" title="Delete day" aria-label="Delete training day">×</button>
            </div>
          </div>`).join("")}</div>
      </section>
      <section class="panel">
        <div class="section-head"><div><h2>Recent Activity</h2><p>Your completed sessions.</p></div>${state.history.length ? button("Clear All", "clear-history", "btn-quiet") : ""}</div>
        ${recent.length ? recent.map(h => `
          <div class="activity-row" style="cursor:pointer" data-action="open-history" data-history-index="${h.historyIndex}">
          <span class="activity-dot"></span>
          <div class="grow"><strong>${escapeHTML(h.name)}</strong><small>${escapeHTML(h.date)}</small></div>
          <b>${h.exercises} ex.</b>
          <button class="activity-delete" data-action="delete-history" data-history-index="${h.historyIndex}" title="Delete activity" aria-label="Delete activity">×</button>
        </div>`).join("") :
          `<div class="empty"><div class="empty-icon">—·</div><strong>No workouts yet</strong><p>Complete your first session to see your activity here.</p></div>`}
      </section>
    </div>`);
}

function stat(label, value) {
  return `<div class="stat-card"><span>${label}</span><strong>${value}</strong><i>REPQORA</i></div>`;
}

function renderWorkouts() {
  return page("Your Training Program", "Build your routine. Track your progress.", `
    <div class="section-head" style="margin-bottom:20px;">
      <div><h2>Your training split</h2><p>Create and manage your training days.</p></div>
      ${button("+ Add Day", "add-training-day", "btn-primary")}
    </div>
    <div class="day-grid">${state.days.map((d, i) => `
      <article class="day-card">
        <div class="day-card-top"><span>DAY ${String(i + 1).padStart(2, "0")}</span>
        <span class="status ${d.status}">${d.status}</span></div>
        <h2>${escapeHTML(d.name)}</h2>
        <p>${d.exercises.length} exercises · 4 sets · 60 sec rest</p>
        <div class="mini-progress"><span style="width:${progress(d)}%"></span></div>
        <div class="day-card-bottom"><small>${progress(d)}% completed</small>
        <div class="toolbar-actions">
          <button class="btn btn-primary" data-action="open-day" data-day="${i}">Open</button>
          <button class="btn btn-quiet" data-action="rename-training-day" data-day="${i}">Rename</button>
          <button class="btn btn-quiet" data-action="duplicate-training-day" data-day="${i}">Duplicate</button>
          <button class="btn btn-quiet" data-action="delete-training-day" data-day="${i}" title="Delete day">Delete</button>
        </div></div>
      </article>`).join("")}</div>`);
}

function progress(day) {
  const all = day.exercises.reduce((n, e) => n + e.sets.length, 0);
  const done = day.exercises.reduce((n, e) => n + e.sets.filter(s => s.done).length, 0);
  return all ? Math.round(done / all * 100) : 0;
}

function renderActiveDay(index) {
  const day = state.days[index];
  state.activeDay = index;
  const exercises = day.exercises.map((e, ei) => `
    <article class="exercise-card">
      <div class="exercise-title">
        <div class="exercise-index">${String(ei + 1).padStart(2, "0")}</div>
        <div class="grow"><h3>${escapeHTML(e.name)}</h3>
        <small>${muscleFor(e.name)} · 4 sets · 60 sec rest</small></div>
        <span class="status ${e.status}">${e.status}</span>
      </div>
      <div class="sets-table">
        <div class="set-head"><span>SET</span><span>TARGET REPS</span><span>WEIGHT</span><span>DONE</span></div>
        ${e.sets.map((s, si) => `
          <div class="set-row"><span>${si + 1}</span><b>${s.reps}</b>
          <input type="number" min="0" step="0.5" placeholder="kg"
          value="${escapeHTML(s.weight)}" data-weight="${ei}" data-set="${si}">
          <input type="checkbox" ${s.done ? "checked" : ""}
          data-setdone="${ei}" data-set="${si}" aria-label="Set completed"></div>`).join("")}
      </div>
      <div class="exercise-actions">
        <button class="text-btn" data-action="exercise-done" data-ex="${ei}">Mark done</button>
        <button class="text-btn" data-action="exercise-skip" data-ex="${ei}">Skip</button>
        <button class="text-btn" data-action="exercise-reset" data-ex="${ei}">Reset</button>
        <button class="text-btn" data-action="add-set" data-ex="${ei}">+ Add set</button>
        <button class="text-btn" data-action="remove-set" data-ex="${ei}">Remove last set</button>
        <button class="text-btn" data-action="remove-exercise" data-ex="${ei}">Remove exercise</button>
        <button class="text-btn" data-action="exercise-info" data-name="${escapeHTML(e.name)}">Instructions ↗</button>
      </div>
    </article>`).join("");

  return page("Active Workout", `Day ${index + 1} · ${escapeHTML(day.name)}`, `
    <div class="workout-toolbar panel">
      <div><span class="eyebrow">CURRENT SESSION</span><h2>${escapeHTML(day.name)}</h2>
      <p>${day.exercises.length} exercises · 4 sets · 12 / 10 / 8 / 6 reps · 60 sec rest</p></div>
      <div class="toolbar-actions">
        ${button("Add exercise", "add-program-exercise", "btn-primary")}
        ${button("Start", "start-workout", "btn-primary")}
        ${button("Skip Day", "skip-day", "btn-quiet")}
        ${button("Reset Day", "reset-day", "btn-quiet")}
        ${button("Finish Workout", "finish-workout", "btn-success")}
      </div>
    </div>
    <div class="progress-panel"><div class="progress-label"><span>SESSION PROGRESS</span><b>${progress(day)}%</b></div>
    <div class="progress-track"><span style="width:${progress(day)}%"></span></div></div>
    <div class="exercise-stack">${exercises}</div>
    <div class="panel notes-panel"><label for="workout-notes">WORKOUT NOTES</label>
    <textarea id="workout-notes" placeholder="Add notes about this session...">${escapeHTML(day.notes)}</textarea>
    <div class="notes-actions">${button("Save notes", "save-notes", "btn-primary")}</div></div>`);
}

function renderLibrary(filter = "", selectedMuscle = "All", selectedEquipment = "All") {
  const all = allExercises();

  const muscles = [
    "All",
    ...new Set(all.flatMap(e => e.muscles || [e.muscle]).filter(Boolean))
  ].sort((a, b) => a.localeCompare(b));

  muscles.splice(muscles.indexOf("All"), 1);
  muscles.unshift("All");

  const equipment = [
    "All",
    ...new Set(all.flatMap(e => e.equipmentList || [e.equipment])
      .filter(Boolean)
      .flatMap(value => String(value).split(",").map(x => x.trim()))
      .filter(Boolean))
  ].sort((a, b) => a.localeCompare(b));

  equipment.splice(equipment.indexOf("All"), 1);
  equipment.unshift("All");

  const list = all.filter(e => {
    const searchText = [
      e.name,
      e.muscle,
      ...(e.muscles || []),
      e.equipment,
      ...(e.equipmentList || []),
      e.category
    ].join(" ").toLowerCase();

    const searchMatch = searchText.includes(filter.toLowerCase());

    const muscleMatch =
      selectedMuscle === "All" ||
      (e.muscles || [e.muscle]).includes(selectedMuscle);

    const equipmentMatch =
      selectedEquipment === "All" ||
      (e.equipmentList || [e.equipment])
        .some(item => String(item).toLowerCase() === selectedEquipment.toLowerCase());

    return searchMatch && muscleMatch && equipmentMatch;
  });

  return page("Exercise Library", "Search, filter and explore your exercises.", `
    <div class="library-tools panel library-filter-panel">
      <input id="exercise-search" class="search-input"
        placeholder="Search exercise, muscle or equipment..."
        value="${escapeHTML(filter)}">

      <select id="library-muscle">
        ${muscles.map(m => `<option value="${escapeHTML(m)}" ${selectedMuscle === m ? "selected" : ""}>${m === "All" ? "All muscles" : escapeHTML(m)}</option>`).join("")}
      </select>

      <select id="library-equipment">
        ${equipment.map(e => `<option value="${escapeHTML(e)}" ${selectedEquipment === e ? "selected" : ""}>${e === "All" ? "All equipment" : escapeHTML(e)}</option>`).join("")}
      </select>

      <span>${list.length} / ${all.length} exercises</span>
    </div>

    <div class="library-grid">
      ${list.map(e => `
        <button class="library-item" data-action="exercise-info" data-name="${escapeHTML(e.name)}">
          <span class="library-muscle">${escapeHTML(e.muscle || "Other")}</span>
          <strong>${escapeHTML(e.name)}</strong>
          <small class="library-equipment">${escapeHTML(e.equipment || "Custom")}</small>
          <span class="library-arrow">→</span>
        </button>
      `).join("") || `<div class="empty">No exercises found. Try another search or filter.</div>`}
    </div>

    <div class="panel custom-exercise">
      <h2>Add your own exercise</h2>
      <p>Your custom exercises are saved in your REPQORA data.</p>
      <div class="inline-form">
        <input id="custom-name" placeholder="Exercise name">
        <select id="custom-muscle">
          ${muscles.filter(m => m !== "All").map(m => `<option>${escapeHTML(m)}</option>`).join("")}
        </select>
        ${button("Add exercise", "add-exercise", "btn-primary")}
      </div>
    </div>
  `);
}
function renderPlanner() {
  const weekdays = ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday", "Sunday"];
  return page("Planner", "Organize your weekly training schedule.", `
    <div class="panel"><div class="section-head"><div><h2>Weekly Schedule</h2>
    <p>Assign a training day or a rest day.</p></div></div>
    <div class="schedule-list">${weekdays.map((day, i) => `
      <div class="schedule-row"><strong>${day}</strong>
      <select data-schedule="${day}">
        <option value="Rest" ${(state.schedule[day] || "Rest") === "Rest" ? "selected" : ""}>Rest Day</option>
        ${state.days.map((d, j) => `<option value="${j}" ${String(state.schedule[day]) === String(j) ? "selected" : ""}>Day ${j + 1} · ${escapeHTML(d.name)}</option>`).join("")}
      </select></div>`).join("")}</div>
      <p class="muted">Your five training days are kept separate from the calendar so you can arrange your week as needed.</p>
    </div>`);
}

function renderAnalytics() {
  const history = [...state.history].reverse();
  const unit = getPreferences().units || "kg";

  const completedSets = history.reduce((total, workout) => {
    return total + (workout.details || []).reduce((count, exercise) => {
      return count + (exercise.sets || []).filter(set => set.done).length;
    }, 0);
  }, 0);

  const records = {};

  for (const workout of state.history) {
    for (const exercise of workout.details || []) {
      if (!exercise.name) continue;

      for (const set of exercise.sets || []) {
        const weight = Number(set.weight);

        if (!set.done || !Number.isFinite(weight) || weight <= 0) continue;

        if (!records[exercise.name] || weight > records[exercise.name].weight) {
          records[exercise.name] = {
            name: exercise.name,
            weight,
            reps: Number(set.reps) || 0,
            date: workout.date || workout.completedAt || ""
          };
        }
      }
    }
  }

  const personalRecords = Object.values(records)
    .sort((a, b) => b.weight - a.weight);

  const totalGymSeconds = history.reduce((total, workout) => {
    return total + Math.max(0, Number(workout.durationSeconds) || 0);
  }, 0);

  const totalGymHours = Math.floor(totalGymSeconds / 3600);
  const totalGymMinutes = Math.floor((totalGymSeconds % 3600) / 60);
  const totalGymTime = totalGymHours + "h " + totalGymMinutes + "m";

  return page("Analytics", "Your recorded training progress.", `
    <div class="stats-grid">
      ${stat("WORKOUTS", state.history.length)}
      ${stat("SETS COMPLETED", completedSets)}
      ${stat("PERSONAL RECORDS", personalRecords.length)}
      ${stat("TOTAL GYM TIME", totalGymTime)}
    </div>

    <div class="panel">
      <div class="section-head">
        <div><h2>Personal Records</h2><p>Your highest recorded completed-set weights.</p></div>
      </div>
      ${personalRecords.length ? personalRecords.map(record => `
        <div class="activity-row">
          <div class="grow">
            <strong>${escapeHTML(record.name)}</strong>
            <small>${record.reps} reps · ${escapeHTML(record.date)}</small>
          </div>
          <b>${record.weight} ${escapeHTML(unit)}</b>
        </div>
      `).join("") : `<div class="empty">Complete sets with recorded weights to build your Personal Records.</div>`}
    </div>

    <div class="panel">
      <div class="section-head">
        <div><h2>Workout History</h2><p>Your completed training sessions.</p></div>
      </div>
      ${history.length ? history.map(workout => {
        const exerciseCount = typeof workout.exercises === "number"
          ? workout.exercises
          : (workout.details || []).length;

        const setCount = (workout.details || []).reduce((count, exercise) => {
          return count + (exercise.sets || []).filter(set => set.done).length;
        }, 0);

        return `
          <div class="activity-row">
            <span class="activity-dot"></span>
            <div class="grow">
              <strong>${escapeHTML(workout.name || "Workout")}</strong>
              <small>${escapeHTML(workout.date || workout.completedAt || "Date unavailable")}</small>
            </div>
            <b>${exerciseCount} exercises · ${setCount} sets</b>
          </div>
        `;
      }).join("") : `<div class="empty">Your workout history will appear here after your first completed session.</div>`}
    </div>
  `);
}
function renderAchievements() {
  const count = state.history.length;
  const items = [
    ["First Session", "Complete your first workout.", count >= 1],
    ["Consistency", "Complete five workouts.", count >= 5],
    ["Dedicated", "Complete ten workouts.", count >= 10],
    ["Explorer", "Browse the exercise library.", false]
  ];
  return page("Achievements", "Milestones earned through your recorded activity.", `
    <div class="achievement-grid">${items.map(([name, desc, unlocked]) => `
      <div class="achievement-card ${unlocked ? "unlocked" : ""}">
      <div class="achievement-icon">${unlocked ? "✦" : "—‡"}</div>
      <h3>${name}</h3><p>${desc}</p><span>${unlocked ? "UNLOCKED" : "LOCKED"}</span></div>`).join("")}</div>`);
}

const REPQORA_LANGUAGES = [
  { code: "en", name: "English", nativeName: "English" },
  { code: "el", name: "Greek", nativeName: "Ελληνικά" },
  { code: "es", name: "Spanish", nativeName: "Español" },
  { code: "fr", name: "French", nativeName: "Français" },
  { code: "de", name: "German", nativeName: "Deutsch" },
  { code: "pt", name: "Portuguese", nativeName: "Português" },
  { code: "zh", name: "Chinese", nativeName: "中文" },
  { code: "ar", name: "Arabic", nativeName: "العربية" }
];
let repqoraLanguageLimit = 120;

function escapeLanguageHTML(value) {
  return String(value).replace(/[&<>"']/g, char => ({
    "&": "&amp;",
    "<": "&lt;",
    ">": "&gt;",
    '"': "&quot;",
    "'": "&#39;"
  })[char]);
}

function getRepqoraLanguageLabel(code) {
  const language = REPQORA_LANGUAGES.find(item =>
    item.code === code || item.iso6393 === code
  );

  if (!language) return "English";

  if (
    language.nativeName &&
    language.nativeName !== language.name
  ) {
    return language.nativeName + " — " + language.name;
  }

  return language.name;
}

function renderRepqoraLanguageOptions(query = "") {
  const search = String(query).trim().toLocaleLowerCase();

  const matches = REPQORA_LANGUAGES.filter(language => {
    const searchable = [
      language.name,
      language.nativeName,
      language.code,
      language.iso6393
    ].join(" ").toLocaleLowerCase();

    return searchable.includes(search);
  });

  const selected = getPreferences().language || "en";
  const visible = matches.slice(0, repqoraLanguageLimit);

  const items = visible.map(language => {
    const isSelected =
      language.code === selected ||
      language.iso6393 === selected;

    return `
      <button
        type="button"
        class="language-option"
        data-language-choice
        data-language-code="${escapeLanguageHTML(language.code)}"
        style="
          width:100%;
          display:flex;
          align-items:center;
          justify-content:space-between;
          gap:12px;
          padding:11px 12px;
          border:0;
          border-radius:9px;
          background:${isSelected ? "#30203f" : "transparent"};
          color:#eee4f7;
          text-align:left;
          cursor:pointer;
        "
      >
        <span>
          <strong>${escapeLanguageHTML(language.nativeName)}</strong>
          <small style="display:block;color:#a99bb5;margin-top:3px">
            ${escapeLanguageHTML(language.name)}
            · ${escapeLanguageHTML(language.iso6393)}
          </small>
        </span>
        ${isSelected ? "✓" : ""}
      </button>
    `;
  }).join("");

  const more = matches.length > visible.length
    ? `<button type="button" data-language-more
         style="width:100%;padding:12px;border:0;border-radius:8px;
         background:#30203f;color:#eee4f7;cursor:pointer;margin-top:8px">
         Show more (${matches.length - visible.length} remaining)
       </button>`
    : "";

  const empty = matches.length === 0
    ? '<p class="muted" style="padding:12px">No languages found.</p>'
    : "";

  return items + more + empty;
}
function renderSettings() {
  const prefs = getPreferences();

  return page("Settings", "Control the look and feel of your REPQORA workspace.", `
    <div class="settings-grid">
      <section class="panel settings-panel">
            <section class="panel settings-panel">
        <span class="eyebrow">LANGUAGE</span>
        <h2>App Language</h2>

        <div class="language-picker" style="position:relative">
          <button
            type="button"
            class="setting-control"
            data-language-toggle
            style="
              width:100%;
              display:flex;
              align-items:center;
              justify-content:space-between;
              text-align:left;
              cursor:pointer;
              padding:13px;
            "
          >
            <span>${escapeLanguageHTML(getRepqoraLanguageLabel(prefs.language || "en"))}</span>
            <span>⌄</span>
          </button>

          <div
            data-language-menu
            hidden
            style="
              position:absolute;
              top:calc(100% + 8px);
              left:0;
              right:0;
              z-index:1000;
              padding:12px;
              background:#17121f;
              border:1px solid #49345d;
              border-radius:13px;
              box-shadow:0 15px 40px rgba(0,0,0,.4);
            "
          >
            <input
              id="repqora-language-search"
              class="setting-control"
              type="search"
              placeholder="Search all languages..."
              autocomplete="off"
              style="width:100%;margin-bottom:10px"
            >

            <div
              id="repqora-language-results"
              style="max-height:300px;overflow-y:auto"
            >
              ${renderRepqoraLanguageOptions("")}
            </div>
          </div>
        </div>

        <p class="muted">
          Search the ISO 639-3 language catalogue and select your language.
        </p>
      </section>

        <span class="eyebrow">APPEARANCE</span>
        <h2>Theme & Colors</h2>
        <label class="setting-label" for="repqora-theme">Color theme</label>
        <select id="repqora-theme" class="setting-control">
          <option value="purple" ${prefs.theme === "purple" ? "selected" : ""}>Midnight Purple</option>
          <option value="blue" ${prefs.theme === "blue" ? "selected" : ""}>Ocean Blue</option>
          <option value="green" ${prefs.theme === "green" ? "selected" : ""}>Emerald</option>
          <option value="red" ${prefs.theme === "red" ? "selected" : ""}>Crimson</option>
          <option value="sunset" ${prefs.theme === "sunset" ? "selected" : ""}>Sunset</option>
        </select>
        <label class="setting-label" for="repqora-font">Interface font size</label>
        <select id="repqora-font" class="setting-control">
          <option value="small" ${prefs.font === "small" ? "selected" : ""}>Small</option>
          <option value="normal" ${prefs.font === "normal" ? "selected" : ""}>Normal</option>
          <option value="large" ${prefs.font === "large" ? "selected" : ""}>Large</option>
        </select>
      </section>

      <section class="panel settings-panel">
        <span class="eyebrow">INTERFACE</span>
        <h2>Layout & Effects</h2>
        <label class="setting-label" for="repqora-density">Layout density</label>
        <select id="repqora-density" class="setting-control">
          <option value="comfortable" ${prefs.density !== "compact" ? "selected" : ""}>Comfortable</option>
          <option value="compact" ${prefs.density === "compact" ? "selected" : ""}>Compact</option>
        </select>
        <p class="muted">Compact mode reduces workspace spacing.</p>
        <label class="setting-label" for="repqora-motion">Animations</label>
        <select id="repqora-motion" class="setting-control">
          <option value="full" ${prefs.motion !== "reduced" ? "selected" : ""}>Enabled</option>
          <option value="reduced" ${prefs.motion === "reduced" ? "selected" : ""}>Reduced motion</option>
        </select>
        <p class="muted">Reduced motion minimizes interface transitions.</p>
      </section>

      <section class="panel settings-panel">
        <span class="eyebrow">WORKOUT PREFERENCES</span>
        <h2>Training Units</h2>
        <label class="setting-label" for="repqora-units">Weight unit</label>
        <select id="repqora-units" class="setting-control">
          <option value="kg" ${prefs.units === "kg" ? "selected" : ""}>Kilograms (KG)</option>
          <option value="lb" ${prefs.units === "lb" ? "selected" : ""}>Pounds (LB)</option>
        </select>
        <p class="muted">Existing weight entries are not converted.</p>
      </section>

      <section class="panel settings-panel">
        <span class="eyebrow">DATA MANAGEMENT</span>
        <h2>Backup & Restore</h2>
        <p>Your workout plan, exercise progress, notes and history are stored in this browser.</p>
        ${button("Export my data", "export-data", "btn-primary")}
        ${button("Import data", "import-data", "btn-quiet")}
        <input type="file" id="import-file" accept="application/json" hidden>
        <p class="muted">Importing a backup replaces current workout data. Export a copy first.</p>
      </section>

      <section class="panel settings-panel">
        <span class="eyebrow">ABOUT</span>
        <h2>REPQORA</h2>
        <p>Workout Tracker & Planner</p>
        <p>Version 1.1</p>
        <p class="repqora-credit">by comorpetros</p>
      </section>
    </div>
  `);
}

function renderWorkoutHistory() {
  const history = state.history.map((workout, index) => ({ workout, index })).reverse();
  return page("Workout History", "Review every completed training session.", `
    <div class="panel">
      <div class="section-head"><div><h2>Completed Sessions</h2><p>${history.length} saved workouts</p></div></div>
      ${history.length ? history.map(({ workout, index }) => `
        <div class="activity-row" style="cursor:pointer" data-action="open-history" data-history-index="${index}">
          <span class="activity-dot"></span>
          <div class="grow"><strong>${escapeHTML(workout.name || "Workout")}</strong><small>${escapeHTML(workout.date || "Date unavailable")}</small></div>
          <b>${Number(workout.exercises) || (workout.details || []).length} ex.</b>
          <button class="activity-delete" data-action="delete-history" data-history-index="${index}" title="Delete activity" aria-label="Delete activity">×</button>
        </div>`).join("") : `<div class="empty"><strong>No workouts yet</strong><p>Completed sessions will appear here.</p></div>`}
    </div>`);
}

function renderWorkoutDetail() {
  const workout = state.history[Number(state.historyDetailIndex)];
  if (!workout) return page("Workout Details", "Session not found.", `<div class="panel"><p>This workout could not be found.</p>${button("Back to History", "open-workout-history", "btn-secondary")}</div>`);
  const details = Array.isArray(workout.details) ? workout.details : [];
  const unit = getPreferences().units || "kg";
  return page("Workout Details", escapeHTML(workout.name || "Completed session"), `
    <div class="panel">
      <div class="section-head"><div><h2>${escapeHTML(workout.name || "Workout")}</h2><p>${escapeHTML(workout.date || "Date unavailable")}</p></div>${button("Back to History", "open-workout-history", "btn-quiet")}</div>
      <div class="stats-grid">
        ${stat("EXERCISES", details.length || Number(workout.exercises) || 0)}
        ${stat("COMPLETED SETS", details.reduce((n, ex) => n + (ex.sets || []).filter(x => x.done).length, 0))}
        ${stat("DURATION", workout.durationSeconds > 0 ? Math.round(workout.durationSeconds / 60) + " min" : "")}
      </div>
      ${details.length ? details.map(exercise => {
        const sets = exercise.sets || [];
        const best = sets.filter(x => x.done && Number(x.weight) > 0).reduce((max, x) => Math.max(max, Number(x.weight)), 0);
        return `<div class="panel" style="margin-top:14px">
          <div class="section-head"><div><h2>${escapeHTML(exercise.name || "Exercise")}</h2><p>${escapeHTML(exercise.status || "Recorded exercise")}</p></div>${best ? `<b>${best} ${escapeHTML(unit)} PR</b>` : ""}</div>
          <div class="set-head"><span>SET</span><span>REPS</span><span>WEIGHT</span><span>STATUS</span></div>
          ${sets.map((set, i) => `<div class="set-row"><span>${i + 1}</span><span>${Number(set.reps) || "—"}</span><span>${set.weight === "" || set.weight == null ? "—" : escapeHTML(String(set.weight)) + " " + escapeHTML(unit)}</span><span>${set.done ? "Completed" : "Not completed"}</span></div>`).join("")}
        </div>`;
      }).join("") : `<div class="empty"><strong>Detailed set data unavailable</strong><p>This session was saved before detailed exercise and set tracking was added. Its individual sets and weights were not stored.</p></div>`}
    </div>`);
}

function renderPersonalRecords() {
  const unit = getPreferences().units || "kg";
  const records = {};
  for (const workout of state.history) for (const exercise of workout.details || []) {
    if (!exercise.name) continue;
    for (const set of exercise.sets || []) {
      const weight = Number(set.weight);
      if (!set.done || !Number.isFinite(weight) || weight <= 0) continue;
      if (!records[exercise.name] || weight > records[exercise.name].weight) {
        records[exercise.name] = { name: exercise.name, weight, reps: Number(set.reps) || 0, date: workout.date || "" };
      }
    }
  }
  const list = Object.values(records).sort((a, b) => b.weight - a.weight);
  return page("Personal Records", "Your highest recorded completed-set weights.", `
    <div class="panel">
      <div class="section-head"><div><h2>Your Personal Records</h2><p>${list.length} exercises with recorded records</p></div></div>
      ${list.length ? list.map(r => `<div class="activity-row"><span class="activity-dot"></span><div class="grow"><strong>${escapeHTML(r.name)}</strong><small>${r.reps} reps · ${escapeHTML(r.date)}</small></div><b>${r.weight} ${escapeHTML(unit)}</b></div>`).join("") : `<div class="empty"><strong>No records yet</strong><p>Complete sets with recorded weights to build your personal records.</p></div>`}
    </div>`);
}

const pages = {
  dashboard: ["Dashboard", "Overview", renderDashboard],
  workouts: ["Your Training Program", "Build your routine. Track your progress.", renderWorkouts],
  active: ["Active Workout", "Track your session", () => renderActiveDay(state.activeDay)],
  exercises: ["Exercise Library", "Browse exercises", () => renderLibrary()],
  planner: ["Planner", "Weekly schedule", renderPlanner],
  history: ["Workout History", "Your completed sessions", renderWorkoutHistory],
  "history-detail": ["Workout Details", "Review every exercise and set", renderWorkoutDetail],
  records: ["Personal Records", "Your recorded progress", renderPersonalRecords],
  analytics: ["Analytics", "Training statistics", renderAnalytics],
  achievements: ["Achievements", "Your milestones", renderAchievements],
  settings: ["Settings", "Workspace settings", renderSettings]
};

const nav = [
  ["dashboard", '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><rect x="3" y="3" width="8" height="8" rx="2"/><rect x="13" y="3" width="8" height="5" rx="2"/><rect x="13" y="10" width="8" height="11" rx="2"/><rect x="3" y="13" width="8" height="8" rx="2"/></svg>', "Dashboard"],
  ["workouts", '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><path d="M6 6v12M18 6v12M3 9v6M21 9v6M6 12h12"/></svg>', "Workouts"],
  ["active", '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><path d="M2 12h4l3-8 5 16 3-8h5"/></svg>', "Active Workout"],
  ["exercises", '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><path d="M4 4h16v16H4zM8 8h8M8 12h8M8 16h5"/></svg>', "Exercise Library"],
  ["planner", '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><rect x="3" y="5" width="18" height="16" rx="2"/><path d="M16 3v4M8 3v4M3 10h18"/></svg>', "Planner"],
  ["history", '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><path d="M3 12a9 9 0 1 0 2.6-6.4L3 8M3 3v5h5M12 7v5l3 2"/></svg>', "Workout History"],
  ["records", '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><path d="M8 21h8M12 17v4M7 4H4v3a5 5 0 0 0 5 5M17 4h3v3a5 5 0 0 1-5 5M7 3h10v7a5 5 0 0 1-10 0z"/></svg>', "Personal Records"],
  ["analytics", '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><path d="M3 3v18h18M7 14l4-4 3 3 6-7"/></svg>', "Analytics"],
  ["achievements", '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><circle cx="12" cy="8" r="5"/><path d="m8.5 12-1 9 3.5-2 3.5 2-1-9"/></svg>', "Achievements"],
  ["settings", '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><circle cx="12" cy="12" r="3"/><path d="M19 13.5l2 1.5-2 3-2.5-1a8 8 0 0 1-2 1l-.5 2.5h-4L9.5 18a8 8 0 0 1-2-1L5 18l-2-3 2-1.5a8 8 0 0 1 0-3L3 9l2-3 2.5 1a8 8 0 0 1 2-1L10 3.5h4L14.5 6a8 8 0 0 1 2 1L19 6l2 3-2 1.5a8 8 0 0 1 0 3z"/></svg>', "Settings"]
];

const root = document.getElementById("app");
if (!root) throw new Error("REPQORA: #app element was not found.");

function getPreferences() {
  const defaults = {
    theme: "purple",
    language: "en",
    font: "normal",
    units: "kg",
    density: "comfortable",
    motion: "full"
  };

  try {
    return {
      ...defaults,
      ...JSON.parse(localStorage.getItem("repqora_preferences_v1") || "{}")
    };
  } catch {
    return defaults;
  }
}

function savePreferences(prefs) {
  localStorage.setItem("repqora_preferences_v1", JSON.stringify(prefs));
  applyPreferences();
  queueRepqoraCloudSave();
}

let repqoraCloudUserId = null;
let repqoraCloudTimer = null;
let repqoraCloudBusy = false;
let repqoraCloudPending = false;

function queueRepqoraCloudSave() {
  if (!repqoraCloudUserId) return;

  if (repqoraCloudTimer) clearTimeout(repqoraCloudTimer);

  repqoraCloudTimer = setTimeout(() => {
    repqoraCloudTimer = null;
    void flushRepqoraCloudSave();
  }, 900);
}

async function flushRepqoraCloudSave() {
  if (!repqoraCloudUserId) return;

  if (repqoraCloudBusy) {
    repqoraCloudPending = true;
    return;
  }

  repqoraCloudBusy = true;

  try {
    do {
      repqoraCloudPending = false;
      const userId = repqoraCloudUserId;
      if (!userId) break;

      const { error } = await supabase
        .from("repqora_user_data")
        .upsert({
          user_id: userId,
          workout_data: state,
          preferences: getPreferences(),
          updated_at: new Date().toISOString()
        }, { onConflict: "user_id" });

      if (error) throw error;
    } while (repqoraCloudPending && repqoraCloudUserId);
  } catch (error) {
    console.error("REPQORA cloud save failed:", error);
  } finally {
    repqoraCloudBusy = false;

    if (repqoraCloudPending && repqoraCloudUserId) {
      repqoraCloudPending = false;
      void flushRepqoraCloudSave();
    }
  }
}

async function loadRepqoraCloudSession(session) {
  const user = session?.user;

  if (!user) {
    repqoraCloudUserId = null;
    return;
  }

  if (repqoraCloudUserId === user.id) return;

  repqoraCloudUserId = user.id;

  try {
    const { data, error } = await supabase
      .from("repqora_user_data")
      .select("workout_data, preferences")
      .eq("user_id", user.id)
      .maybeSingle();

    if (error) throw error;

    if (!data) {
      await flushRepqoraCloudSave();
      console.info("REPQORA: first cloud backup created.");
      return;
    }

    // Preserve this device's previous local data before cloud loading.
    const localSnapshot = localStorage.getItem(KEY);
    const backupKey = "repqora_pre_cloud_sync_backup_" + user.id;

    if (localSnapshot && !localStorage.getItem(backupKey)) {
      localStorage.setItem(backupKey, localSnapshot);
    }

    if (data.workout_data && Array.isArray(data.workout_data.days)) {
      state = data.workout_data;
      localStorage.setItem(KEY, JSON.stringify(state));
    }

    if (
      data.preferences &&
      typeof data.preferences === "object" &&
      Object.keys(data.preferences).length > 0
    ) {
      localStorage.setItem(
        "repqora_preferences_v1",
        JSON.stringify(data.preferences)
      );
    }

    applyPreferences();

    const pageName = pages[state.selectedPage]
      ? state.selectedPage
      : "dashboard";

    navigate(pageName);

    console.info("REPQORA: cloud data loaded.");
  } catch (error) {
    console.error("REPQORA cloud sync failed:", error);
  }
}

async function initializeRepqoraCloudSync() {
  supabase.auth.onAuthStateChange((_event, session) => {
    window.setTimeout(() => {
      void loadRepqoraCloudSession(session);
    }, 0);
  });

  const { data, error } = await supabase.auth.getSession();

  if (error) {
    console.error("REPQORA cloud session error:", error);
    return;
  }

  await loadRepqoraCloudSession(data?.session || null);
}

function applyPreferences() {
  const prefs = getPreferences();
  applyLanguageDirection(prefs.language || "en");

  const themes = {
    purple: ["#0b0911", "#14111d", "#a855f7", "#e879f9"],
    blue: ["#08121c", "#111d2b", "#38a9ff", "#78d5ff"],
    green: ["#09140f", "#132019", "#35c78a", "#78e6b5"],
    red: ["#180b10", "#241219", "#e34c68", "#ff8ba0"],
    sunset: ["#17100d", "#241914", "#e58a42", "#ffc078"]
  };

  const colors = themes[prefs.theme] || themes.purple;
  const rootStyle = document.documentElement.style;

  rootStyle.setProperty("--bg", colors[0]);
  rootStyle.setProperty("--panel", colors[1]);
  rootStyle.setProperty("--purple", colors[2]);
  rootStyle.setProperty("--pink", colors[3]);

  document.body.style.fontSize =
    prefs.font === "small" ? "13px" :
    prefs.font === "large" ? "16px" : "14px";

  document.querySelectorAll('input[placeholder="kg"]').forEach(input => {
    input.placeholder = prefs.units;
  });
  document.body.classList.toggle("repqora-compact", prefs.density === "compact");
  document.body.classList.toggle("repqora-reduced-motion", prefs.motion === "reduced");
}
function shell() {
  root.innerHTML = `
  <style>
  @import url('https://fonts.googleapis.com/css2?family=DM+Sans:wght@400;500;600;700;800&family=Space+Grotesk:wght@400;500;600;700&display=swap');
  :root{color-scheme:dark;--bg:#0b0911;--panel:#14111d;--panel2:#1b1726;--line:#2b2438;--text:#f4efff;--muted:#9990a9;--purple:#a855f7;--pink:#e879f9;--green:#4ade80}
  *{box-sizing:border-box}body{margin:0;background:var(--bg);color:var(--text);font-family:'DM Sans',sans-serif}button,input,select,textarea{font:inherit}
  button{cursor:pointer}.app-shell{min-height:100vh;display:grid;grid-template-columns:250px minmax(0,1fr)}
  .sidebar{background:#100d17;border-right:1px solid var(--line);padding:28px 17px;display:flex;flex-direction:column;min-height:100vh}
  .brand{font:700 27px 'Space Grotesk';letter-spacing:2px;padding:0 12px 30px}.brand span{color:var(--pink)}
  .brand small{display:block;color:var(--muted);font:500 10px 'DM Sans';letter-spacing:2px;margin-top:5px}
  .nav-label{font-size:10px;color:#756c83;letter-spacing:2px;padding:16px 12px 9px}
  .nav-link{display:flex;align-items:center;gap:13px;width:100%;padding:12px;border:0;border-radius:9px;color:#a9a0b7;background:transparent;text-align:left;margin:2px 0;font-size:13px}
  .nav-link:hover,.nav-link.active{background:#281b38;color:#e9c8ff;box-shadow:inset 3px 0 0 #b879f5,0 0 18px rgba(168,85,247,.08);transition:background .2s ease,color .2s ease}
  .nav-icon{width:20px;height:20px;flex:0 0 20px;display:inline-flex;align-items:center;justify-content:center;color:#91849f;transition:color .2s ease,filter .2s ease}
  .nav-icon svg{width:20px;height:20px;display:block}
  .nav-link:hover .nav-icon,.nav-link.active .nav-icon{color:#c99aff;filter:drop-shadow(0 0 5px rgba(190,130,255,.45))}
  .sidebar-bottom{margin-top:auto;border-top:1px solid var(--line);padding:18px 12px 0;color:var(--muted);font-size:11px;line-height:1.8}
  .main-area{min-width:0}.topbar{height:72px;border-bottom:1px solid var(--line);display:flex;align-items:center;justify-content:space-between;padding:0 35px;background:#0e0b15}
  .topbar-label{font-size:12px;color:var(--muted)}.topbar-right{display:flex;align-items:center;gap:14px}
  .search-trigger{background:var(--panel);border:1px solid var(--line);border-radius:8px;color:var(--muted);padding:9px 13px}
  .avatar{width:34px;height:34px;border-radius:50%;display:grid;place-items:center;background:#39204f;color:#eacaff;font-weight:700}
  .main-content{padding:34px 38px 70px;max-width:1500px;margin:auto}.page-heading{display:flex;justify-content:space-between;align-items:center;margin-bottom:26px}
  .eyebrow{font-size:10px;color:var(--pink);letter-spacing:2px;font-weight:700}.page-heading h1{font:700 32px 'Space Grotesk';margin:7px 0}
  .page-heading p,.panel p,.day-card p{color:var(--muted);font-size:13px;margin:5px 0}
  .welcome-panel{background:linear-gradient(115deg,#29173d,#171126 70%);border:1px solid #49305f;border-radius:15px;padding:30px 34px;display:flex;justify-content:space-between;align-items:center;overflow:hidden}
  .welcome-panel h2{font:700 29px 'Space Grotesk';line-height:1.25;margin:12px 0}.welcome-panel h2 span{color:#d69bff}
  .welcome-panel p{color:#b4a7c3;font-size:13px}.welcome-mark{font:700 110px 'Space Grotesk';color:#ffffff12}.welcome-mark span{color:#d879ff}
  .stats-grid{display:grid;grid-template-columns:repeat(4,minmax(0,1fr));gap:15px;margin:20px 0}
  .stat-card,.panel,.day-card,.achievement-card{background:var(--panel);border:1px solid var(--line);border-radius:12px}
  .stat-card{padding:19px;position:relative;overflow:hidden}.stat-card span{font-size:10px;letter-spacing:1px;color:var(--muted)}
  .stat-card strong{display:block;font:700 29px 'Space Grotesk';margin:10px 0}.stat-card i{font-style:normal;color:#a855f733;font-size:10px;letter-spacing:2px}
  .content-grid{display:grid;grid-template-columns:1.2fr .8fr;gap:17px}.panel{padding:23px;margin-bottom:18px}
  .section-head{display:flex;justify-content:space-between;align-items:center;margin-bottom:17px}.section-head h2,.panel h2{font:600 18px 'Space Grotesk';margin:0 0 5px}
  .day-row,.activity-row{display:flex;align-items:center;gap:13px;padding:13px 0;border-bottom:1px solid var(--line)}
  .day-row:last-child,.activity-row:last-child{border:0}.day-number,.exercise-index{width:35px;height:35px;border-radius:8px;background:#2a1b3a;color:#d7a4ff;display:grid;place-items:center;font-size:12px;font-weight:700}
  .grow{flex:1;min-width:0}.day-row strong,.activity-row strong{display:block;font-size:13px}.day-row small,.activity-row small{display:block;color:var(--muted);font-size:11px;margin-top:4px}
  .status{font-size:9px;text-transform:uppercase;letter-spacing:1px;color:var(--muted);padding:5px 7px;border-radius:5px;background:#25212d}
  .status.completed{color:#6ee7a1;background:#133326}.status.skipped{color:#fbbf77;background:#39291b}
  .icon-btn{border:0;background:transparent;color:#c99aff;font-size:20px}.activity-delete{
  border:1px solid var(--line);
  background:transparent;
  color:var(--muted);
  border-radius:6px;
  width:29px;
  height:29px;
  font-size:17px;
  flex-shrink:0;
}
.activity-delete:hover{
  color:#ff8b9b;
  border-color:#a94458;
  background:#351923;
}.activity-dot{width:8px;height:8px;border-radius:50%;background:var(--purple)}
  .empty{text-align:center;padding:35px 15px;color:var(--muted);font-size:13px}.empty-icon{font-size:30px;color:var(--purple);margin-bottom:10px}
  .btn{border:1px solid var(--line);border-radius:7px;padding:9px 13px;font-size:11px;font-weight:700;color:var(--text);background:var(--panel2)}
  .btn-primary{background:linear-gradient(110deg,#8b35d5,#b04de7);border-color:#a855f7;color:white}
  .btn-success{background:#17452e;border-color:#246c47;color:#8ef0b1}.btn-quiet{background:transparent}
  .day-delete-btn{
    width:32px;
    height:32px;
    padding:0;
    display:inline-flex;
    align-items:center;
    justify-content:center;
    border-radius:8px;
    color:var(--muted);
    background:transparent;
    border:1px solid transparent;
    font-size:17px;
    opacity:.7;
    transition:all .2s ease;
  }
  .day-delete-btn:hover{
    color:#ff718b;
    background:rgba(255,80,110,.09);
    border-color:rgba(255,80,110,.2);
    opacity:1;
  }
    .day-grid{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:16px}.day-card{padding:22px}
  .day-card-top,.day-card-bottom{display:flex;justify-content:space-between;align-items:center}
  .day-card-top{font-size:10px;color:var(--muted);letter-spacing:1px}.day-card h2{font:600 21px 'Space Grotesk';margin:22px 0 6px}
  .mini-progress,.progress-track{height:5px;background:#30283b;border-radius:9px;overflow:hidden}.mini-progress{margin:19px 0}
  .mini-progress span,.progress-track span{height:100%;display:block;background:linear-gradient(90deg,#8b35d5,#e879f9)}
  .day-card-bottom small{color:var(--muted);font-size:10px}
  .workout-toolbar{display:flex;justify-content:space-between;align-items:center;gap:20px}.workout-toolbar h2{margin:8px 0}.toolbar-actions{display:flex;gap:7px;flex-wrap:wrap}
  .progress-panel{margin:18px 0 22px}.progress-label{display:flex;justify-content:space-between;font-size:10px;color:var(--muted);margin-bottom:9px}
  .progress-label b{color:#d99aff}.exercise-stack{display:grid;gap:13px}.exercise-card{background:var(--panel);border:1px solid var(--line);border-radius:11px;padding:18px}
  .exercise-title{display:flex;align-items:center;gap:12px}.exercise-title h3{font-size:14px;margin:0 0 5px}.exercise-title small{color:var(--muted);font-size:11px}
  .sets-table{margin-top:17px}.set-head,.set-row{display:grid;grid-template-columns:.5fr 1fr 1fr .6fr;align-items:center;text-align:center;gap:10px;padding:9px}
  .set-head{color:var(--muted);font-size:9px;letter-spacing:1px;border-bottom:1px solid var(--line)}
  .set-row{font-size:12px;border-bottom:1px solid #282230}.set-row input[type=number]{width:75px;max-width:100%;background:#0e0b15;border:1px solid var(--line);border-radius:6px;color:white;padding:7px;text-align:center}
  input[type=checkbox]{accent-color:#a855f7;width:16px;height:16px}
  .exercise-actions{display:flex;gap:17px;flex-wrap:wrap;margin-top:13px}.text-btn{background:none;border:0;padding:4px 0;color:#c69aff;font-size:10px}
  .notes-panel textarea{width:100%;min-height:75px;margin-top:12px;background:#0e0b15;color:white;border:1px solid var(--line);border-radius:7px;padding:12px;resize:vertical}
  .notes-panel label{font-size:10px;letter-spacing:1px;color:var(--muted)}.notes-actions{text-align:right;margin-top:10px}
  .library-tools{display:flex;align-items:center;gap:15px}.search-input{flex:1;background:#0e0b15;border:1px solid var(--line);border-radius:8px;color:white;padding:13px;min-width:0}
  .library-tools span{font-size:11px;color:var(--muted)}.library-grid{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:10px;margin-bottom:18px}
  .library-item{position:relative;text-align:left;background:var(--panel);border:1px solid var(--line);border-radius:9px;padding:16px;color:var(--text);min-height:90px}
  .library-item:hover{border-color:var(--purple);background:#1b1427}.library-muscle{display:block;color:#c58aff;font-size:9px;text-transform:uppercase;letter-spacing:1px;margin-bottom:10px}
  .library-item strong{font-size:12px}.library-arrow{position:absolute;right:13px;top:13px;color:var(--muted)}
  .custom-exercise{margin-top:20px}.inline-form{display:flex;gap:9px;margin-top:14px}.inline-form input,.inline-form select,.schedule-row select{background:#0e0b15;border:1px solid var(--line);color:white;border-radius:7px;padding:10px}
  .inline-form input{flex:1;min-width:100px}.schedule-row{display:flex;justify-content:space-between;align-items:center;padding:14px 0;border-bottom:1px solid var(--line);font-size:13px}
  .muted{color:var(--muted);font-size:11px;margin-top:18px}.achievement-grid{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:14px}
  .achievement-card{padding:22px}.achievement-card h3{font-size:15px}.achievement-card p{font-size:12px;color:var(--muted);min-height:35px}
  .achievement-card span{font-size:9px;color:var(--muted);letter-spacing:1px}.achievement-card.unlocked{border-color:#75449a}
  .achievement-card.unlocked span{color:#c58aff}.achievement-icon{font-size:27px;color:#9c55d4}
  .settings-panel .btn{margin:15px 8px 0 0}.app-credit{text-align:right;color:#5f566b;font-size:10px;padding:20px 0}
  .modal-backdrop{position:fixed;inset:0;background:#000b;display:grid;place-items:center;padding:20px;z-index:10}
  .repqora-dialog-backdrop,.repqora-search-backdrop{
    position:fixed;inset:0;z-index:1000;
    display:flex;align-items:center;justify-content:center;
    padding:20px;background:rgba(5,3,10,.78);
    backdrop-filter:blur(9px);
    animation:repqoraFade .18s ease;
  }
  .repqora-dialog{
    width:min(440px,100%);padding:30px;
    background:linear-gradient(145deg,#21172e,#15101e);
    border:1px solid #513766;border-radius:18px;
    box-shadow:0 24px 90px rgba(0,0,0,.55);
    animation:repqoraPop .2s ease;
  }
  .repqora-dialog-icon{
    width:44px;height:44px;border-radius:13px;
    display:grid;place-items:center;margin-bottom:20px;
    color:#ff9bad;background:rgba(255,90,125,.12);
    border:1px solid rgba(255,90,125,.24);
    font-size:22px;font-weight:800;
  }
  .repqora-dialog h2,.repqora-search-modal h2{
    margin:10px 0;font:600 23px 'Space Grotesk';
  }
  .repqora-dialog p{color:#b9afc5;line-height:1.7;font-size:13px}
  .repqora-dialog-actions{
    display:flex;justify-content:flex-end;gap:10px;
    margin-top:26px;flex-wrap:wrap;
  }
  .repqora-dialog-actions .btn{margin:0;padding:11px 17px}
  .repqora-danger-btn{
    color:white;background:linear-gradient(110deg,#a83260,#d34d79);
    border:1px solid #d65b83;border-radius:8px;
  }
  .repqora-search-modal{
    width:min(620px,100%);max-height:80vh;overflow:auto;
    padding:25px;background:#171321;
    border:1px solid #49345d;border-radius:17px;
    box-shadow:0 24px 90px rgba(0,0,0,.55);
    animation:repqoraPop .2s ease;
  }
  .repqora-search-heading{
    display:flex;align-items:center;justify-content:space-between;
    margin-bottom:20px;
  }
  #repqora-global-search{
    width:100%;padding:16px;border-radius:11px;
    background:#0e0b15;border:1px solid #65447c;
    color:white;font:14px inherit;outline:none;
  }
  #repqora-global-search:focus{border-color:#b66be8;box-shadow:0 0 0 3px #a855f722}
  .repqora-search-hint{
    padding:16px 3px 9px;color:#94859f;
    font-size:9px;letter-spacing:1.3px;font-weight:700;
  }
  .repqora-search-result{
    display:flex;align-items:center;gap:13px;width:100%;
    padding:13px 10px;text-align:left;color:#eee5f5;
    background:transparent;border:0;border-bottom:1px solid #302638;
    cursor:pointer;
  }
  .repqora-search-result:hover{background:#30213e;border-radius:8px}
  .repqora-result-number{color:#a86bd0;font-size:11px}
  .repqora-result-info{display:grid;gap:4px;flex:1}
  .repqora-result-info strong{font-size:13px}
  .repqora-result-info small{font-size:10px;color:#a99bb5}
  .repqora-result-arrow{color:#c78ae9}
  .repqora-search-footer{
    display:flex;justify-content:space-between;gap:10px;
    padding-top:16px;color:#8f829b;font-size:10px;
  }
  @keyframes repqoraFade{from{opacity:0}to{opacity:1}}
  @keyframes repqoraPop{from{opacity:0;transform:translateY(8px) scale(.98)}to{opacity:1;transform:translateY(0) scale(1)}}
  @media(max-width:500px){
    .repqora-dialog{padding:23px}
    .repqora-search-modal{padding:17px}
  }
    .modal{max-width:560px;width:100%;background:#171321;border:1px solid #49345d;border-radius:14px;padding:25px;max-height:85vh;overflow:auto}
  .modal h2{font:600 22px 'Space Grotesk'}.modal p,.modal li{font-size:13px;color:#b9afc5;line-height:1.7}
  .modal-close{float:right;background:none;border:0;color:white;font-size:22px}.modal .btn{margin-top:12px}
  .toast{position:fixed;right:25px;bottom:25px;background:#281b38;border:1px solid #75449a;padding:13px 18px;border-radius:8px;z-index:20;font-size:12px}
  @media(max-width:950px){.app-shell{grid-template-columns:200px 1fr}.content-grid{grid-template-columns:1fr}.stats-grid{grid-template-columns:repeat(2,1fr)}.library-grid{grid-template-columns:repeat(2,1fr)}}
  @media(max-width:650px){.app-shell{display:block}.sidebar{min-height:0;padding:13px;display:block}.brand{padding:5px 8px 14px}.sidebar nav{display:flex;overflow:auto;gap:5px}.nav-label,.sidebar-bottom{display:none}.nav-link{white-space:nowrap;width:auto;padding:9px}.topbar{height:55px;padding:0 15px}.main-content{padding:22px 14px}.page-heading h1{font-size:27px}.day-grid,.achievement-grid{grid-template-columns:1fr}.library-grid{grid-template-columns:1fr 1fr}.workout-toolbar{align-items:flex-start;flex-direction:column}.toolbar-actions{width:100%}.inline-form{flex-wrap:wrap}.welcome-mark{font-size:65px}.set-head,.set-row{gap:4px;padding:8px 2px;font-size:10px}}
  /* REPQORA FINAL UPGRADE V1 */
  .library-filter-panel{flex-wrap:wrap}
  .library-filter-panel select,.setting-control{
    background:#0e0b15;
    border:1px solid var(--line);
    color:var(--text);
    border-radius:8px;
    padding:12px;
    min-width:145px;
  }
  .library-equipment{
    display:block;
    color:var(--muted);
    font-size:10px;
    margin-top:7px;
  }
  .settings-grid{
    display:grid;
    grid-template-columns:repeat(2,minmax(0,1fr));
    gap:16px;
  }
  .settings-panel{min-width:0}
  body.repqora-compact .panel{padding:16px}
  body.repqora-compact .nav-link{padding:9px 12px}
  body.repqora-compact .activity-row{padding-top:9px;padding-bottom:9px}
  body.repqora-compact .settings-grid{gap:11px}
  body.repqora-reduced-motion *,
  body.repqora-reduced-motion *::before,
  body.repqora-reduced-motion *::after{
    animation-duration:0.01ms!important;
    animation-iteration-count:1!important;
    scroll-behavior:auto!important;
    transition-duration:0.01ms!important;
  }
  .setting-label{
    display:block;
    color:var(--muted);
    font-size:11px;
    margin:17px 0 7px;
  }
  .setting-control{width:100%}
  .repqora-credit{
    color:var(--pink)!important;
    font-weight:700;
  }
  .exercise-detail-meta{
    display:flex;
    flex-wrap:wrap;
    gap:8px;
    margin:15px 0;
  }
  .exercise-detail-meta span{
    background:#30203e;
    color:#e4c2ff;
    border-radius:7px;
    padding:7px 10px;
    font-size:11px;
  }
  .exercise-detail-modal h3{
    margin-top:22px;
    font-size:14px;
  }
  .exercise-detail-modal ol,
  .exercise-detail-modal ul{
    padding-left:22px;
  }
  @media(max-width:800px){
    .settings-grid{grid-template-columns:1fr}
    .library-filter-panel select{flex:1}
  }
  </style>
  <div class="app-shell">
    <aside class="sidebar">
      <div class="brand">REPQORA<span>.</span><small>WORKOUT TRACKER & PLANNER</small></div>
      <div class="nav-label">WORKSPACE</div>
      <nav>${nav.map(([id, icon, label]) => `<button class="nav-link" data-page="${id}"><span class="nav-icon">${icon}</span>${label}</button>`).join("")}</nav>
      <div class="sidebar-bottom">PERSONAL TRAINING WORKSPACE<br>Version 1.0<br>by comorpetros</div>
    </aside>
    <div class="main-area">
      <header class="topbar"><span class="topbar-label" id="top-label">YOUR WORKOUT SPACE</span>
      <div class="topbar-right"><button class="search-trigger" data-action="global-search">⌕ &nbsp; Search <span>Ctrl K</span></button><div class="avatar">R</div></div></header>
      <main class="main-content" id="page-content"></main>
    </div>
  </div>
  <div id="modal-root"></div>
  <div id="toast-root"></div>`;

  root.querySelectorAll("[data-page]").forEach(b => b.addEventListener("click", () => navigate(b.dataset.page)));
  root.addEventListener("click", handleClick);
  root.addEventListener("input", handleInput);
  root.addEventListener("change", handleChange);
  document.addEventListener("keydown", handleKeys);
  navigate(state.selectedPage || "dashboard");
}

function navigate(pageName) {
  if (!pages[pageName]) pageName = "dashboard";
  state.selectedPage = pageName;
  save();
  root.querySelectorAll("[data-page]").forEach(b => b.classList.toggle("active", b.dataset.page === pageName));
  document.getElementById("top-label").textContent = "REPQORA / " + pages[pageName][0].toUpperCase();
  try {
    document.getElementById("page-content").innerHTML = pages[pageName][2]();
    translateDOM(root, getPreferences().language || "en");
    observeTranslations(root, () => getPreferences().language || "en");
  } catch (error) {
    console.error("REPQORA PAGE ERROR:", error);
    document.getElementById("page-content").innerHTML =
      '<div class="panel"><h2>Page loading error</h2><p id="repqora-page-error"></p></div>';
    document.getElementById("repqora-page-error").textContent =
      error.message || String(error);
  }

  if (pageName === "history") {
    root.querySelectorAll('#page-content [data-action="open-history"]').forEach(row => {
      row.addEventListener("click", event => {
        if (event.target.closest('[data-action="delete-history"]')) return;
        event.stopPropagation();

        const historyIndex = Number(row.dataset.historyIndex);
        if (!Number.isInteger(historyIndex) || historyIndex < 0 || historyIndex >= state.history.length) {
          notify("Workout not found.");
          return;
        }

        state.historyDetailIndex = historyIndex;
        navigate("history-detail");
      });
    });
  }
}

function notify(message) {
  const el = document.getElementById("toast-root");
  el.innerHTML = `<div class="toast">${escapeHTML(message)}</div>`;
  setTimeout(() => el.innerHTML = "", 2400);
}

function showExercise(name) {
  const exercise = allExercises().find(
    e => e.name.toLowerCase() === name.toLowerCase()
  );

  if (!exercise) return;

  const guide = exercise.guide;
  const muscle = exercise.muscle || muscleFor(name);
  const equipment = exercise.equipment || "Not specified";

  const listHTML = items => {
    if (!Array.isArray(items) || !items.length) return "";
    return `<ul>${items.map(item => {
      const text = typeof item === "string" ? item : item.name || "";
      return `<li>${escapeHTML(text)}</li>`;
    }).join("")}</ul>`;
  };

  const mistakesHTML = items => {
    if (!Array.isArray(items) || !items.length) return "";
    return `<ul>${items.map(item => `
      <li><strong>${escapeHTML(item.mistake || "")}</strong>
      ${escapeHTML(item.correction || "")}</li>
    `).join("")}</ul>`;
  };

  const faqHTML = items => {
    if (!Array.isArray(items) || !items.length) return "";
    return items.map(item => `
      <h4>${escapeHTML(item.question || "")}</h4>
      <p>${escapeHTML(item.answer || "")}</p>
    `).join("");
  };

  const youtube = exercise.youtube;
  const videoHTML = youtube?.videoId
    ? `<div class="exercise-video">
         <iframe
           src="https://www.youtube-nocookie.com/embed/${encodeURIComponent(youtube.videoId)}"
           title="${escapeHTML(youtube.title || name + " demonstration")}"
           loading="lazy"
           allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
           allowfullscreen>
         </iframe>
       </div>
       <p><a target="_blank" rel="noopener noreferrer"
         href="${escapeHTML(youtube.url || "https://www.youtube.com/watch?v=" + youtube.videoId)}">
         Watch on YouTube →
       </a></p>`
    : `<a class="btn btn-primary" target="_blank" rel="noopener noreferrer"
         href="https://www.youtube.com/results?search_query=${encodeURIComponent(name + " exercise tutorial")}"
       >Find demonstration on YouTube →</a>`;

  const instructions = guide?.execution?.length
    ? guide.execution
    : exercise.instructions || [];

  document.getElementById("modal-root").innerHTML = `
    <div class="modal-backdrop" data-action="close-modal">
      <div class="modal exercise-detail-modal" role="dialog" aria-modal="true">
        <button class="modal-close" data-action="close-modal">×</button>
        <span class="eyebrow">REPQORA EXERCISE GUIDE</span>
        <h2>${escapeHTML(exercise.name)}</h2>

        <div class="exercise-detail-meta">
          <span>${escapeHTML(muscle)}</span>
          <span>${escapeHTML(equipment)}</span>
          <span>${escapeHTML(exercise.difficulty || "Not specified")}</span>
        </div>

        <h3>Exercise overview</h3>
        <p>${escapeHTML(guide?.summary || "Exercise instructions and demonstration are provided below.")}</p>

        ${guide?.whyItWorks ? `
          <h3>Muscles and benefits</h3>
          <p>${escapeHTML(guide.whyItWorks)}</p>
        ` : ""}

        ${guide?.setup?.length ? `
          <h3>Setup</h3>
          ${listHTML(guide.setup)}
        ` : ""}

        <h3>How to perform</h3>
        ${listHTML(instructions)}

        ${guide?.formCues?.length ? `
          <h3>Technique reminders</h3>
          ${listHTML(guide.formCues)}
        ` : ""}

        ${guide?.breathing ? `
          <h3>Breathing</h3>
          <p>${escapeHTML(guide.breathing)}</p>
        ` : ""}

        ${guide?.commonMistakes?.length ? `
          <h3>Common mistakes and corrections</h3>
          ${mistakesHTML(guide.commonMistakes)}
        ` : ""}

        ${guide?.safetyNotes?.length ? `
          <h3>Safety notes</h3>
          ${listHTML(guide.safetyNotes)}
        ` : ""}

        ${guide?.alternatives?.length ? `
          <h3>Alternatives</h3>
          ${listHTML(guide.alternatives.map(x => x.name + ": " + x.reason))}
        ` : ""}

        ${guide?.easierVariations?.length ? `
          <h3>Easier variations</h3>
          ${listHTML(guide.easierVariations.map(x => x.name + ": " + x.reason))}
        ` : ""}

        ${guide?.faq?.length ? `
          <h3>Frequently asked questions</h3>
          ${faqHTML(guide.faq)}
        ` : ""}

        <h3>Video demonstration</h3>
        ${videoHTML}

        <p class="muted">Use controlled movements and appropriate resistance. Ask a qualified instructor to check your technique when needed. Stop if you experience pain or unusual discomfort.</p>
      </div>
    </div>
  `;
}
function showRepqoraConfirm(title, message, confirmText, onConfirm) {
  const root = document.getElementById("modal-root");

  root.innerHTML = `
    <div class="modal-backdrop repqora-dialog-backdrop">
      <div class="modal repqora-dialog" role="dialog" aria-modal="true">
        <div class="repqora-dialog-icon">
          <span>!</span>
        </div>
        <span class="eyebrow">REPQORA CONFIRMATION</span>
        <h2>${escapeHTML(title)}</h2>
        <p>${escapeHTML(message)}</p>
        <div class="repqora-dialog-actions">
          <button type="button" class="btn btn-quiet" data-dialog-cancel>Cancel</button>
          <button type="button" class="btn repqora-danger-btn" data-dialog-confirm>
            ${escapeHTML(confirmText)}
          </button>
        </div>
      </div>
    </div>`;

  const backdrop = root.querySelector(".repqora-dialog-backdrop");
  const cancel = root.querySelector("[data-dialog-cancel]");
  const confirm = root.querySelector("[data-dialog-confirm]");

  const close = () => {
    root.innerHTML = "";
  };

  cancel.addEventListener("click", close);
  backdrop.addEventListener("click", event => {
    if (event.target === backdrop) close();
  });

  confirm.addEventListener("click", () => {
    close();
    onConfirm();
  });
}

function openRepqoraSearch() {
  const root = document.getElementById("modal-root");

  root.innerHTML = `
    <div class="modal-backdrop repqora-search-backdrop">
      <div class="modal repqora-search-modal" role="dialog" aria-modal="true">
        <div class="repqora-search-heading">
          <div>
            <span class="eyebrow">REPQORA SEARCH</span>
            <h2>Find an exercise</h2>
          </div>
          <button class="modal-close" type="button" data-search-close>×</button>
        </div>
        <input id="repqora-global-search" type="search"
          placeholder="Search exercises, muscles or equipment..."
          autocomplete="off">
        <div class="repqora-search-hint">LIVE RESULTS · EXERCISE LIBRARY</div>
        <div id="repqora-global-results"></div>
        <div class="repqora-search-footer">
          <span>ESC to close</span>
          <span>ENTER to open first result</span>
        </div>
      </div>
    </div>`;

  const input = document.getElementById("repqora-global-search");
  const output = document.getElementById("repqora-global-results");
  const backdrop = root.querySelector(".repqora-search-backdrop");

  function render() {
    const term = input.value.trim().toLowerCase();

    const matches = allExercises().filter(ex => {
      const text = [
        ex.name,
        ex.muscle,
        ...(ex.muscles || []),
        ex.equipment,
        ...(ex.equipmentList || [])
      ].join(" ").toLowerCase();

      return !term || text.includes(term);
    }).slice(0, 30);

    output.innerHTML = matches.length
      ? matches.map((ex, index) => `
          <button type="button" class="repqora-search-result"
            data-search-result="${index}">
            <span class="repqora-result-number">${String(index + 1).padStart(2, "0")}</span>
            <span class="repqora-result-info">
              <strong>${escapeHTML(ex.name)}</strong>
              <small>${escapeHTML(ex.muscle || (ex.muscles || []).join(", ") || "Exercise")} · ${escapeHTML(ex.equipment || "Equipment not specified")}</small>
            </span>
            <span class="repqora-result-arrow">→</span>
          </button>
        `).join("")
      : `<div class="empty">No matching exercises found.</div>`;

    output._matches = matches;
  }

  function selectResult(index) {
    const selected = output._matches?.[index];
    if (!selected) return;

    root.innerHTML = "";
    navigate("exercises");

    const libraryInput = document.getElementById("exercise-search");
    if (libraryInput) {
      libraryInput.value = selected.name;
      libraryInput.dispatchEvent(new Event("input", { bubbles: true }));
    }
  }

  input.addEventListener("input", render);

  output.addEventListener("click", event => {
    const button = event.target.closest("[data-search-result]");
    if (button) selectResult(Number(button.dataset.searchResult));
  });

  input.addEventListener("keydown", event => {
    if (event.key === "Enter") {
      event.preventDefault();
      selectResult(0);
    }
  });

  root.querySelector("[data-search-close]").addEventListener("click", () => {
    root.innerHTML = "";
  });

  backdrop.addEventListener("click", event => {
    if (event.target === backdrop) root.innerHTML = "";
  });

  render();
  input.focus();
}
function handleClick(event) {
  const languageToggle = event.target.closest("[data-language-toggle]");
  if (languageToggle) {
    const menu = document.querySelector("[data-language-menu]");
    if (menu) {
      menu.hidden = !menu.hidden;

      if (!menu.hidden) {
        repqoraLanguageLimit = 120;

        const search = document.getElementById("repqora-language-search");
        const results = document.getElementById("repqora-language-results");

        if (search) search.value = "";
        if (results) results.innerHTML = renderRepqoraLanguageOptions("");

        search?.focus();
      }
    }
    return;
  }

  if (event.target.closest("[data-language-more]")) {
    repqoraLanguageLimit += 120;

    const search = document.getElementById("repqora-language-search");
    const results = document.getElementById("repqora-language-results");

    if (results) {
      results.innerHTML = renderRepqoraLanguageOptions(search?.value || "");
    }
    return;
  }

  const languageChoice = event.target.closest("[data-language-choice]");
if (languageChoice) {
  const prefs = getPreferences();
  prefs.language = languageChoice.dataset.languageCode;

  savePreferences(prefs);
  applyLanguageDirection(prefs.language);
  translateDOM(root, prefs.language);

  navigate(state.selectedPage || "dashboard");
  translateDOM(root, prefs.language);

  notify("Language preference saved.");
  return;
}

  const actionEl = event.target.closest("[data-action]");
  if (!actionEl) return;
  const action = actionEl.dataset.action;

  if (action === "workouts") {
    navigate("workouts");
    return;
  }

  const day = state.days[state.activeDay];
  const exIndex = Number(actionEl.dataset.ex);

  if (action === "close-modal") {
    if (event.target === actionEl || actionEl.classList.contains("modal-close")) {
      document.getElementById("modal-root").innerHTML = "";
    }
    return;
  }
  if (action === "open-history") {
    const historyIndex = Number(actionEl.dataset.historyIndex);
    if (!Number.isInteger(historyIndex) || historyIndex < 0 || historyIndex >= state.history.length) return notify("Workout not found.");
    state.historyDetailIndex = historyIndex;
    navigate("history-detail");
    return;
  }
  if (action === "open-workout-history") {
    navigate("history");
    return;
  }

  if (action === "delete-history") {
    const historyIndex = Number(actionEl.dataset.historyIndex);

    if (!Number.isInteger(historyIndex) || historyIndex < 0 || historyIndex >= state.history.length) {
      return notify("Activity not found.");
    }

    showRepqoraConfirm(
      "Delete activity?",
      "This activity will be removed from your workout history.",
      "Delete activity",
      () => {
        state.history.splice(historyIndex, 1);
        save();
        navigate(state.selectedPage || "dashboard");
        notify("Activity deleted.");
      }
    );
    return;

    state.history.splice(historyIndex, 1);
    save();
    navigate(state.selectedPage || "dashboard");
    notify("Activity deleted.");
    return;
  }

  if (action === "clear-history") {
    if (!state.history.length) return notify("No activity to clear.");

    showRepqoraConfirm(
      "Clear recent activity?",
      "All recent activity will be removed. Your training plan and exercise progress will remain unchanged.",
      "Clear history",
      () => {
        state.history = [];
        save();
        navigate("dashboard");
        notify("Recent activity cleared.");
      }
    );
    return;

    state.history = [];
    save();
    navigate("dashboard");
    notify("Recent activity cleared.");
    return;
  }

  if (action === "global-search") {
    openRepqoraSearch();
    return;
  }
  if (action === "open-day") {
    state.activeDay = Number(actionEl.dataset.day);
    navigate("active");
  }
  if (action === "add-program-exercise") {
    const all = allExercises();
    const results = all.map(e => ({
      name: e.name,
      muscle: e.muscle || (e.muscles || []).join(", "),
      equipment: e.equipment || (e.equipmentList || []).join(", ")
    }));

    const modalRoot = document.getElementById("modal-root");

    modalRoot.innerHTML = `
      <div class="modal-backdrop" data-action="close-modal">
        <div class="modal exercise-detail-modal" role="dialog" aria-modal="true"
             onclick="event.stopPropagation()">
          <button class="modal-close" data-action="close-modal">×</button>
          <span class="eyebrow">WORKOUT BUILDER</span>
          <h2>Add exercise</h2>
          <p>Choose an exercise and the training day where it belongs.</p>

          <label for="program-exercise-day">ADD TO TRAINING DAY</label>
          <select id="program-exercise-day"
                  style="width:100%;margin:8px 0 16px;padding:13px;border-radius:10px;">
            ${state.days.map((d, i) => `
              <option value="${i}" ${i === state.activeDay ? "selected" : ""}>
                Day ${i + 1} · ${escapeHTML(d.name)}
              </option>
            `).join("")}
          </select>

          <input id="program-exercise-search" type="search"
            placeholder="Search name, muscle or equipment..."
            style="width:100%;margin:8px 0 16px;padding:14px;border-radius:10px;">

          <div style="display:flex;gap:8px;flex-wrap:wrap;margin-bottom:14px;">
            <select id="program-exercise-muscle" style="padding:10px;border-radius:8px;">
              <option value="All">All muscle groups</option>
              ${[...new Set(results.map(e => e.muscle).filter(Boolean))]
                .sort().map(m => `<option value="${escapeHTML(m)}">${escapeHTML(m)}</option>`).join("")}
            </select>
            <select id="program-exercise-equipment" style="padding:10px;border-radius:8px;">
              <option value="All">All equipment</option>
              ${[...new Set(results.map(e => e.equipment).filter(Boolean))]
                .sort().map(m => `<option value="${escapeHTML(m)}">${escapeHTML(m)}</option>`).join("")}
            </select>
          </div>

          <div id="program-exercise-results" style="max-height:48vh;overflow:auto;"></div>
        </div>
      </div>`;

    const search = document.getElementById("program-exercise-search");
    const muscle = document.getElementById("program-exercise-muscle");
    const equipment = document.getElementById("program-exercise-equipment");
    const output = document.getElementById("program-exercise-results");

    function renderResults() {
      const term = search.value.trim().toLowerCase();

      const filtered = results.filter(e =>
        (!term || `${e.name} ${e.muscle} ${e.equipment}`.toLowerCase().includes(term)) &&
        (muscle.value === "All" || e.muscle === muscle.value) &&
        (equipment.value === "All" || e.equipment === equipment.value)
      ).slice(0, 100);

      output.innerHTML = filtered.length ? filtered.map(e => `
        <div style="display:flex;align-items:center;justify-content:space-between;gap:12px;padding:12px;border-bottom:1px solid var(--border,#333);">
          <div>
            <strong>${escapeHTML(e.name)}</strong>
            <div style="font-size:12px;opacity:.7">${escapeHTML(e.muscle)} · ${escapeHTML(e.equipment)}</div>
          </div>
          <button class="btn btn-primary" data-add-program-name="${escapeHTML(e.name)}">Add</button>
        </div>
      `).join("") : `<div class="empty">No exercises found. Try another search.</div>`;
    }

    search.addEventListener("input", renderResults);
    muscle.addEventListener("change", renderResults);
    equipment.addEventListener("change", renderResults);

    output.addEventListener("click", event => {
      const button = event.target.closest("[data-add-program-name]");
      if (!button) return;

      const selected = results.find(e => e.name === button.dataset.addProgramName);
      if (!selected) return;

      const dayIndex = Number(document.getElementById("program-exercise-day").value);
      const targetDay = state.days[dayIndex];

      if (!Number.isInteger(dayIndex) || !targetDay) {
        return notify("Please select a valid training day.");
      }

      if (targetDay.exercises.some(e =>
        e.name.toLowerCase() === selected.name.toLowerCase()
      )) {
        return notify("This exercise is already in this training day.");
      }

      targetDay.exercises.push({
        id: "custom-" + Date.now(),
        name: selected.name,
        sets: Array.from({ length: 4 }, (_, i) => ({
          reps: [12, 10, 8, 6][i],
          weight: "",
          done: false
        })),
        status: "pending"
      });

      state.activeDay = dayIndex;
      save();
      modalRoot.innerHTML = "";
      navigate("active");
      notify(`Exercise added to ${targetDay.name}.`);
    });

    renderResults();
    search.focus();
    return;
  }  if (action === "rename-training-day") {
    const index = Number(actionEl.dataset.day);
    const targetDay = state.days[index];
    if (!targetDay) return notify("Training day not found.");

    const updatedName = window.prompt("Enter a new name for this training day:", targetDay.name);
    if (updatedName === null) return;

    const name = updatedName.trim();
    if (!name) return notify("The training day name cannot be empty.");

    if (state.days.some((item, i) =>
      i !== index && item.name.toLowerCase() === name.toLowerCase()
    )) {
      return notify("A training day with this name already exists.");
    }

    targetDay.name = name;
    save();
    navigate("workouts");
    notify("Training day renamed.");
    return;
  }

  if (action === "duplicate-training-day") {
    const index = Number(actionEl.dataset.day);
    const original = state.days[index];
    if (!original) return notify("Training day not found.");

    const copy = JSON.parse(JSON.stringify(original));
    copy.id = "day-" + Date.now();
    copy.name = original.name + " Copy";
    copy.status = "pending";
    copy.notes = "";
    copy.exercises = copy.exercises.map(exercise => ({
      ...exercise,
      id: "exercise-" + Date.now() + "-" + Math.random().toString(36).slice(2, 8),
      status: "pending",
      sets: exercise.sets.map(set => ({
        ...set,
        done: false
      }))
    }));

    state.days.splice(index + 1, 0, copy);
    save();
    navigate("workouts");
    notify("Training day duplicated.");
    return;
  }
  if (action === "add-training-day") {
    const modalRoot = document.getElementById("modal-root");

    modalRoot.innerHTML = `
      <div class="modal-backdrop" data-action="close-modal">
        <div class="modal exercise-detail-modal" role="dialog" aria-modal="true"
             onclick="event.stopPropagation()"
             style="max-width:480px;width:calc(100% - 32px);">
          <button class="modal-close" data-action="close-modal">×</button>

          <span class="eyebrow">WORKOUT BUILDER</span>
          <h2 style="margin-top:12px;">Create training day</h2>
          <p>Give this day a name. You can add exercises after creating it.</p>

          <label for="new-training-day-name"
                 style="display:block;margin:22px 0 8px;font-size:13px;">
            DAY NAME
          </label>

          <input id="new-training-day-name"
                 type="text"
                 maxlength="40"
                 placeholder="e.g. Upper Body, Push Day..."
                 autocomplete="off"
                 style="width:100%;padding:14px;border-radius:10px;">

          <div style="margin-top:12px;padding:14px;border:1px solid var(--border,#333);border-radius:10px;">
            <div style="font-size:11px;opacity:.65;letter-spacing:1px;">PREVIEW</div>
            <strong id="new-training-day-preview" style="display:block;margin-top:6px;">
              New training day
            </strong>
          </div>

          <div style="display:flex;justify-content:flex-end;gap:10px;margin-top:22px;">
            <button class="btn btn-quiet" data-action="close-modal">Cancel</button>
            <button class="btn btn-primary" id="create-training-day">Create Day</button>
          </div>
        </div>
      </div>`;

    const nameInput = document.getElementById("new-training-day-name");
    const preview = document.getElementById("new-training-day-preview");
    const createButton = document.getElementById("create-training-day");

    nameInput.addEventListener("input", () => {
      preview.textContent = nameInput.value.trim() || "New training day";
    });

    function createDay() {
      const name = nameInput.value.trim();

      if (!name) {
        nameInput.focus();
        nameInput.style.borderColor = "#ef4444";
        return;
      }

      if (state.days.some(day => day.name.toLowerCase() === name.toLowerCase())) {
        notify("A training day with this name already exists.");
        nameInput.focus();
        return;
      }

      state.days.push({
        id: "day-" + Date.now(),
        name,
        exercises: [],
        status: "pending",
        notes: ""
      });

      save();
      modalRoot.innerHTML = "";
      navigate("workouts");
      notify("Training day created.");
    }

    createButton.addEventListener("click", createDay);
    nameInput.addEventListener("keydown", event => {
      if (event.key === "Enter") createDay();
    });

    nameInput.focus();
    return;
  }
  if (action === "delete-training-day") {
    const index = Number(actionEl.dataset.day);
    if (!Number.isInteger(index) || !state.days[index]) return;
    if (state.days.length <= 1) return notify("Keep at least one training day.");
    showRepqoraConfirm(
      "Delete training day?",
      "This will remove this day and all its exercises from your training program.",
      "Delete day",
      () => {
        state.days.splice(index, 1);
        state.activeDay = Math.min(state.activeDay, state.days.length - 1);
        save();
        navigate("workouts");
        notify("Training day deleted.");
      }
    );
    return;

    state.days.splice(index, 1);
    state.activeDay = Math.min(state.activeDay, state.days.length - 1);
    save();
    navigate("workouts");
    notify("Training day deleted.");
    return;
  }
  if (action === "start-workout") {
    state.workoutStarted = Date.now();
    day.status = "in-progress";
    save(); navigate("active"); notify("Workout started.");
  }
  if (action === "exercise-done") {
    day.exercises[exIndex].status = "completed";
    day.exercises[exIndex].sets.forEach(s => s.done = true);
    save(); navigate("active"); notify("Exercise marked as done.");
  }
  if (action === "exercise-skip") {
    day.exercises[exIndex].status = "skipped";
    save(); navigate("active"); notify("Exercise skipped.");
  }
  if (action === "exercise-reset") {
    const e = day.exercises[exIndex];
    e.status = "pending"; e.sets.forEach(s => { s.done = false; s.weight = ""; });
    save(); navigate("active"); notify("Exercise reset.");
  }
  if (action === "add-set") {
    const exercise = day?.exercises[exIndex];
    if (!exercise) return notify("Exercise not found.");

    const lastSet = exercise.sets[exercise.sets.length - 1];

    exercise.sets.push({
      reps: lastSet ? lastSet.reps : 8,
      weight: "",
      done: false
    });

    save();
    navigate("active");
    notify("Set added.");
    return;
  }

  if (action === "remove-set") {
    const exercise = day?.exercises[exIndex];
    if (!exercise) return notify("Exercise not found.");

    if (exercise.sets.length <= 1) {
      return notify("Every exercise must have at least one set.");
    }

    exercise.sets.pop();
    save();
    navigate("active");
    notify("Last set removed.");
    return;
  }

  if (action === "remove-exercise") {
    const exercise = day?.exercises[exIndex];
    if (!exercise) return notify("Exercise not found.");

    showRepqoraConfirm(
      "Remove exercise?",
      `Remove ${exercise.name} from ${day.name}?`,
      "Remove exercise",
      () => {
        day.exercises.splice(exIndex, 1);
        save();
        navigate("active");
        notify("Exercise removed.");
      }
    );
    return;
  }
  if (action === "exercise-info") showExercise(actionEl.dataset.name);
  if (action === "skip-day") {
    day.status = "skipped";
    save(); navigate("workouts"); notify("Training day skipped.");
  }
  if (action === "reset-day") {
    showRepqoraConfirm(
      "Reset training day?",
      "All exercise completion and recorded weights for this day will be reset.",
      "Reset day",
      () => {
        day.status = "pending";
        day.notes = "";
        day.exercises.forEach(e => {
          e.status = "pending";
          e.sets.forEach(s => { s.done = false; s.weight = ""; });
        });
        save();
        navigate("active");
        notify("Training day reset.");
      }
    );
    return;
    day.status = "pending"; day.notes = "";
    day.exercises.forEach(e => {
      e.status = "pending";
      e.sets.forEach(s => { s.done = false; s.weight = ""; });
    });
    save(); navigate("active"); notify("Training day reset.");
  }
  if (action === "finish-workout") {
    const finished = day.exercises.filter(e => e.status === "completed").length;
    showRepqoraConfirm(
      "Finish workout?",
      "Your completed workout will be saved to your training history.",
      "Finish workout",
      () => {
                const completedAt = new Date();
        const completedAtMs = completedAt.getTime();

        state.history.push({
          id: "session-" + completedAtMs,
          name: day.name,
          date: completedAt.toLocaleString(),
          completedAt: completedAt.toISOString(),
          status: "completed",
          durationSeconds: state.workoutStarted
            ? Math.max(0, Math.floor((completedAtMs - state.workoutStarted) / 1000))
            : 0,
          exercises: finished,
          day: state.activeDay + 1,
          details: day.exercises.map(exercise => ({
            name: exercise.name,
            status: exercise.status,
            sets: exercise.sets.map(set => ({
              reps: Number(set.reps) || 0,
              weight: set.weight === "" ? "" : Number(set.weight),
              done: !!set.done,
              completed: !!set.done
            }))
          }))
        });
        day.status = "completed";
        state.workoutStarted = null;
        save();
        navigate("dashboard");
        notify("Workout saved to history.");
      }
    );
    return;
    state.history.push({
      name: day.name, date: new Date().toLocaleString(),
      exercises: finished, day: state.activeDay + 1
    });
    day.status = "completed";
    state.workoutStarted = null;
    save(); navigate("dashboard"); notify("Workout saved to history.");
  }
  if (action === "save-notes") {
    day.notes = document.getElementById("workout-notes").value;
    save(); notify("Notes saved.");
  }
  if (action === "add-exercise") {
    const name = document.getElementById("custom-name").value.trim();
    const muscle = document.getElementById("custom-muscle").value;
    if (!name) return notify("Enter an exercise name.");
    if (allExercises().some(e => e.name.toLowerCase() === name.toLowerCase())) return notify("Exercise already exists.");
    state.customExercises.push({ name, muscle });
    save(); navigate("exercises"); notify("Exercise added.");
  }
  if (action === "export-data") {
    const blob = new Blob([JSON.stringify(state, null, 2)], { type: "application/json" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a"); a.href = url; a.download = "repqora-backup.json"; a.click();
    URL.revokeObjectURL(url);
  }
  if (action === "import-data") document.getElementById("import-file").click();
}

function handleInput(event) {
  if (event.target.id === "repqora-language-search") {
    repqoraLanguageLimit = 120;

    const results = document.getElementById("repqora-language-results");
    if (results) {
      results.innerHTML = renderRepqoraLanguageOptions(event.target.value);
    }
    return;
  }

  if (event.target.id === "exercise-search") {
    const value = event.target.value;
    const muscle = document.getElementById("library-muscle")?.value || "All";
    const equipment = document.getElementById("library-equipment")?.value || "All";
    const pos = event.target.selectionStart;

    document.getElementById("page-content").innerHTML =
      renderLibrary(value, muscle, equipment);

    const input = document.getElementById("exercise-search");
    input.focus();
    input.setSelectionRange(pos, pos);
  }

  if (event.target.matches("[data-weight]")) {
    const e = state.days[state.activeDay].exercises[Number(event.target.dataset.weight)];
    e.sets[Number(event.target.dataset.set)].weight = event.target.value;
    save();
  }
}

function handleChange(event) {
  if (event.target.id === "repqora-language") {
    const languages = {
      "English":"en", "Ελληνικά":"el", "Español":"es",
      "Français":"fr", "Deutsch":"de", "Italiano":"it",
      "Português":"pt", "Русский":"ru", "Türkçe":"tr",
      "العربية":"ar", "中文":"zh", "日本語":"ja",
      "한국어":"ko", "हिन्दी":"hi", "Nederlands":"nl",
      "Polski":"pl", "Svenska":"sv", "Dansk":"da",
      "Norsk":"no", "Suomi":"fi", "Čeština":"cs",
      "Română":"ro", "Українська":"uk", "עברית":"he",
      "Bahasa Indonesia":"id", "ไทย":"th", "Tiếng Việt":"vi"
    };

    const selected = languages[event.target.value];
    if (!selected) {
      notify("Please select a language from the list.");
      return;
    }

    const prefs = getPreferences();
    prefs.language = selected;
    savePreferences(prefs);
    notify("Language preference saved.");
    return;
  }

  if (event.target.matches("[data-setdone]")) {
    const e = state.days[state.activeDay].exercises[Number(event.target.dataset.setdone)];
    const set = e.sets[Number(event.target.dataset.set)];
    set.done = event.target.checked;

    if (e.sets.every(s => s.done)) e.status = "completed";
    else if (e.status === "completed") e.status = "pending";

    save();
    navigate("active");
  }

  if (event.target.matches("[data-schedule]")) {
    state.schedule[event.target.dataset.schedule] = event.target.value;
    save();
    notify("Schedule updated.");
  }

  if (
    event.target.id === "library-muscle" ||
    event.target.id === "library-equipment"
  ) {
    const search = document.getElementById("exercise-search")?.value || "";
    const muscle = document.getElementById("library-muscle")?.value || "All";
    const equipment = document.getElementById("library-equipment")?.value || "All";

    document.getElementById("page-content").innerHTML =
      renderLibrary(search, muscle, equipment);
  }

  if ([
    "repqora-theme",
    "repqora-font",
    "repqora-units",
    "repqora-density",
    "repqora-motion"
  ].includes(event.target.id)) {
    const prefs = getPreferences();
    if (event.target.id === "repqora-theme") prefs.theme = event.target.value;
    if (event.target.id === "repqora-font") prefs.font = event.target.value;
    if (event.target.id === "repqora-units") prefs.units = event.target.value;
    if (event.target.id === "repqora-density") prefs.density = event.target.value;
    if (event.target.id === "repqora-motion") prefs.motion = event.target.value;
    savePreferences(prefs);
    notify("Settings saved.");
  }
if (event.target.id === "import-file" && event.target.files[0]) {
    const reader = new FileReader();

    reader.onload = () => {
      try {
        const imported = JSON.parse(reader.result);

        if (!Array.isArray(imported.days) || !Array.isArray(imported.history)) {
          throw new Error("Invalid backup");
        }

        if (!imported.schedule) imported.schedule = {};
        if (!Array.isArray(imported.customExercises)) imported.customExercises = [];

        state = imported;
        save();
        navigate("dashboard");
        notify("Data imported.");
      } catch {
        notify("Invalid REPQORA backup file.");
      }
    };

    reader.readAsText(event.target.files[0]);
    event.target.value = "";
  }
}

function handleKeys(event) {
  if ((event.ctrlKey || event.metaKey) && event.key.toLowerCase() === "k") {
    event.preventDefault();
    openRepqoraSearch();
    return;
  }

  if (event.key === "Escape") {
    document.getElementById("modal-root").innerHTML = "";
  }
}

shell(); applyPreferences();
void initializeRepqoraAuth();
void initializeRepqoraCloudSync();
// REPQORA_FINAL_UPGRADE_V1
