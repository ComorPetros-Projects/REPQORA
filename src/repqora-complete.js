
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
    workoutStarted: null,
    workoutPausedAt: null,
    manualGymTimeSeconds: 0
  };
}

let repqoraActiveDataKey = null;
let repqoraActivePreferencesKey = null;
let state = freshState();
let repqoraPlannerDraft = null;
let repqoraPlannerDirty = false;
let repqoraPlannerPendingPage = null;
let repqoraPlannerPromptOpen = false;

function save() {
  if (!repqoraCloudReady || !repqoraActiveDataKey) return;

  localStorage.setItem(repqoraActiveDataKey, JSON.stringify(state));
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
    ...getDatabaseExercises(),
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
            <small>${escapeHTML(d.description || "")}</small></div>
            <span class="status ${d.status}">${d.status}</span>
            <div style="display:flex;align-items:center;gap:8px;">
              <button class="icon-btn" data-action="open-day" data-day="${i}">&rarr;</button>
              <button class="icon-btn day-delete-btn" data-action="delete-training-day" data-day="${i}" title="Delete day" aria-label="Delete training day">&times;</button>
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
          <button class="activity-delete" data-action="delete-history" data-history-index="${h.historyIndex}" title="Delete activity" aria-label="Delete activity">&times;</button>
        </div>`).join("") :
          `<div class="empty"><div class="empty-icon">•</div><strong>No workouts yet</strong><p>Complete your first session to see your activity here.</p></div>`}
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
        <p>${escapeHTML(d.description || "")}</p>
        <div class="mini-progress"><span style="width:${progress(d)}%"></span></div>
        <div class="day-card-bottom"><small>${progress(d)}% completed</small>
        <div class="toolbar-actions">
          <button class="btn btn-primary" data-action="open-day" data-day="${i}">&rarr;</button>
          <button class="btn btn-quiet" data-action="edit-training-day" data-day="${i}">Edit Day</button>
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

let repqoraWorkoutTimerInterval = null;

function getRepqoraWorkoutElapsed() {
  if (!Number.isFinite(state.workoutStarted)) return 0;
  const endTime = Number.isFinite(state.workoutPausedAt)
    ? state.workoutPausedAt
    : Date.now();
  return Math.max(0, Math.floor((endTime - state.workoutStarted) / 1000));
}

function formatRepqoraWorkoutTime(totalSeconds) {
  const hours = Math.floor(totalSeconds / 3600);
  const minutes = Math.floor((totalSeconds % 3600) / 60);
  const seconds = totalSeconds % 60;
  return [hours, minutes, seconds]
    .map(value => String(value).padStart(2, "0"))
    .join(":");
}

function updateRepqoraWorkoutTimer() {
  const timer = document.getElementById("workout-elapsed");
  if (timer) timer.textContent = formatRepqoraWorkoutTime(getRepqoraWorkoutElapsed());
}

function startRepqoraWorkoutTicker() {
  clearInterval(repqoraWorkoutTimerInterval);
  updateRepqoraWorkoutTimer();
  if (!Number.isFinite(state.workoutStarted) || Number.isFinite(state.workoutPausedAt)) return;
  repqoraWorkoutTimerInterval = setInterval(updateRepqoraWorkoutTimer, 1000);
}
function renderActiveDay(index) {
  const day = state.days[index];
  state.activeDay = index;
  const workoutHasStarted = Number.isFinite(state.workoutStarted);
  const workoutIsPaused = Number.isFinite(state.workoutPausedAt);
  const workoutButtonLabel = !workoutHasStarted ? "Start" : workoutIsPaused ? "Resume" : "Pause";
  const exercises = day.exercises.map((e, ei) => `
    <article class="exercise-card" draggable="true" data-exercise-index="${ei}">
      <div class="exercise-title">
        <div class="exercise-index">${String(ei + 1).padStart(2, "0")}</div>
        <span class="exercise-drag-handle" data-exercise-drag-handle title="Drag to reorder" aria-label="Drag to reorder">⠿</span>
        <div class="grow"><h3>${escapeHTML(e.name)}</h3>
        <small>${muscleFor(e.name)}</small></div>
        <span class="status ${e.status}">${e.status}</span>
      </div>
      <div class="sets-table">
        <div class="set-head"><span>SET</span><span>TARGET REPS</span><span>WEIGHT</span><span>DONE</span></div>
        ${e.sets.map((s, si) => `
          <div class="set-row"><span>${si + 1}</span><input type="number" min="0" step="1" placeholder="reps" value="${escapeHTML(s.reps)}" data-reps="${ei}" data-set="${si}">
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
        <button class="text-btn" data-action="exercise-info" data-name="${escapeHTML(e.name)}">Instructions →</button>
      </div>
    </article>`).join("");

  return page("Active Workout", `Day ${index + 1} · ${escapeHTML(day.name)}`, `
    <div class="workout-toolbar panel">
      <div><span class="eyebrow">CURRENT SESSION</span><h2>${escapeHTML(day.name)}</h2>
      <p>${escapeHTML(day.description || "")}</p></div>
      <div class="toolbar-actions workout-day-actions">
  ${button("Add Exercise", "add-program-exercise", "btn-primary day-action-add")}
  ${button(workoutButtonLabel, "toggle-workout-timer", "btn-primary day-action-start")}
  ${button("Edit Day", "edit-training-day", "btn-quiet day-action-edit")}
  ${button("Skip Day", "skip-day", "btn-quiet day-action-skip")}
  ${button("Reset Day", "reset-day", "btn-quiet day-action-reset")}
  ${button("Done", "finish-workout", "btn-success day-action-done")}
</div>
    </div>
    <div class="workout-timer-panel">
      <div><span class="eyebrow">WORKOUT DURATION</span>
      <strong id="workout-elapsed">${formatRepqoraWorkoutTime(getRepqoraWorkoutElapsed())}</strong></div>
      <div style="display:flex;align-items:center;gap:14px;">${button("Finished", "finish-timer-session", "btn-success")}<span class="timer-status">${!workoutHasStarted ? "NOT STARTED" : workoutIsPaused ? "PAUSED" : "IN PROGRESS"}</span></div>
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
function repqoraStartPlannerDraft() {
  if (!repqoraPlannerDraft) {
    state.days.forEach(day => {
      if (!day.id) {
        day.id = "day-" + Date.now() + "-" + Math.random().toString(36).slice(2, 7);
      }
    });

    repqoraPlannerDraft = JSON.parse(JSON.stringify({
      days: state.days,
      schedule: state.schedule || {}
    }));

    const weekdays = ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday", "Sunday"];

    weekdays.forEach(key => {
      if (!repqoraPlannerDraft.schedule[key]) {
        repqoraPlannerDraft.schedule[key] = "Rest";
      }

      const value = repqoraPlannerDraft.schedule[key];

      if (value !== "Rest" && /^\d+$/.test(String(value))) {
        const day = repqoraPlannerDraft.days[Number(value)];
        repqoraPlannerDraft.schedule[key] = day ? day.id : "Rest";
      }
    });

    repqoraPlannerDirty = false;
  }
}
function repqoraPlannerChanged() {
  repqoraPlannerDirty = true;
  const status = document.getElementById("planner-draft-status");
  if (status) status.textContent = "UNSAVED CHANGES";
}

function repqoraPlannerSave() {
  if (!repqoraPlannerDraft) return false;

  const weekdays = ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday", "Sunday"];
  const draftDays = JSON.parse(JSON.stringify(repqoraPlannerDraft.days));
  const seen = new Set();
  const orderedDays = [];

  for (const weekday of weekdays) {
    const id = repqoraPlannerDraft.schedule[weekday];

    if (!id || id === "Rest") continue;

    const day = draftDays.find(item => String(item.id) === String(id));

    if (!day) {
      notify("A selected workout could not be found.");
      return false;
    }

    if (seen.has(String(id))) {
      notify("A workout can only be assigned to one weekday.");
      return false;
    }

    seen.add(String(id));
    orderedDays.push(day);
  }

  const remainingDays = draftDays.filter(
    day => !seen.has(String(day.id))
  );

  const oldActiveId = state.days[state.activeDay]?.id;

  state.days = [...orderedDays, ...remainingDays];
  state.schedule = JSON.parse(JSON.stringify(repqoraPlannerDraft.schedule));

  const newActiveIndex = state.days.findIndex(
    day => day.id === oldActiveId
  );

  if (newActiveIndex >= 0) {
    state.activeDay = newActiveIndex;
  } else {
    state.activeDay = Math.max(
      0,
      Math.min(state.activeDay, state.days.length - 1)
    );
  }

  repqoraPlannerDraft = null;
  repqoraPlannerDirty = false;

  save();
  notify("Training plan saved and workout order updated.");
  return true;
}
function repqoraPlannerDiscard() {
  repqoraPlannerDraft = null;
  repqoraPlannerDirty = false;
  notify("Planner changes discarded.");
}

function repqoraPlannerMoveDay(index, direction) {
  const days = repqoraPlannerDraft?.days;
  if (!days) return;

  const target = index + direction;
  if (target < 0 || target >= days.length) return;

  [days[index], days[target]] = [days[target], days[index]];
  repqoraPlannerChanged();
  navigate("planner");
}

function repqoraPlannerMoveExercise(dayIndex, exerciseIndex, direction) {
  const exercises = repqoraPlannerDraft?.days[dayIndex]?.exercises;
  if (!exercises) return;

  const target = exerciseIndex + direction;
  if (target < 0 || target >= exercises.length) return;

  [exercises[exerciseIndex], exercises[target]] =
    [exercises[target], exercises[exerciseIndex]];

  repqoraPlannerChanged();
  navigate("planner");
}

function repqoraPlannerShowExitPrompt(targetPage) {
  if (repqoraPlannerPromptOpen) return;

  repqoraPlannerPendingPage = targetPage;
  repqoraPlannerPromptOpen = true;

  const modal = document.getElementById("modal-root");
  modal.innerHTML = `
    <div class="modal-backdrop">
      <div class="modal exercise-detail-modal" role="dialog" aria-modal="true"
           style="max-width:440px;width:calc(100% - 32px);">
        <span class="eyebrow">PLANNER</span>
        <h2 style="margin-top:12px;">Unsaved changes</h2>
        <p>You have changes that have not been saved. What would you like to do?</p>
        <div style="display:grid;gap:10px;margin-top:22px;">
          <button class="btn btn-primary" data-action="planner-exit-save">Save and leave</button>
          <button class="btn btn-quiet" data-action="planner-exit-discard">Discard and leave</button>
          <button class="btn btn-quiet" data-action="planner-exit-stay">Stay in Planner</button>
        </div>
      </div>
    </div>`;
}

function renderPlanner() {
  repqoraStartPlannerDraft();

  const draft = repqoraPlannerDraft;
  const weekdays = ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday", "Sunday"];
  const assignedCount = weekdays.filter(day => draft.schedule[day] && draft.schedule[day] !== "Rest").length;
  const restCount = weekdays.length - assignedCount;
  const totalExercises = draft.days.reduce((sum, day) => sum + (day.exercises || []).length, 0);
  const totalSets = draft.days.reduce((sum, day) => sum + (day.exercises || []).reduce((n, ex) => n + (ex.sets || []).length, 0), 0);

  return page("Planner", "Build, organize and preview your complete training week.", `
    <style>
      .rp-planner{display:grid;gap:18px}
      .rp-planner-hero{position:relative;overflow:hidden;padding:24px;border:1px solid rgba(168,85,247,.28);background:radial-gradient(circle at 90% 0%,rgba(168,85,247,.22),transparent 38%),linear-gradient(135deg,rgba(168,85,247,.12),rgba(15,9,25,.94));}
      .rp-planner-hero h2{font-size:clamp(23px,3vw,32px);margin:7px 0}
      .rp-planner-stats{display:grid;grid-template-columns:repeat(4,minmax(0,1fr));gap:10px;margin-top:18px}
      .rp-planner-stat{padding:13px;border:1px solid var(--border,rgba(255,255,255,.1));border-radius:13px;background:rgba(255,255,255,.035)}
      .rp-planner-stat strong{display:block;font-size:23px}
      .rp-planner-stat span{font-size:11px;opacity:.7;text-transform:uppercase;letter-spacing:.08em}
      .rp-planner-week{display:grid;grid-template-columns:repeat(7,minmax(0,1fr));gap:9px}
      .rp-planner-weekday{min-width:0;padding:12px 9px;border:1px solid var(--border,rgba(255,255,255,.1));border-radius:13px;background:rgba(255,255,255,.025)}
      .rp-planner-weekday strong{display:block;font-size:12px;margin-bottom:8px}
      .rp-planner-weekday select{width:100%;min-width:0;font-size:11px;padding:8px 5px}
      .rp-planner-days{display:grid;gap:13px}
      .rp-planner-day{padding:17px;border:1px solid var(--border,rgba(255,255,255,.1));border-radius:16px;background:rgba(255,255,255,.025)}
      .rp-planner-day-head{display:flex;align-items:flex-start;justify-content:space-between;gap:12px;flex-wrap:wrap}
      .rp-planner-day-title{display:flex;align-items:center;gap:10px;min-width:0;flex:1}
      .rp-planner-index{display:grid;place-items:center;flex:0 0 34px;height:34px;border-radius:11px;background:rgba(168,85,247,.16);color:#c9a5ff;font-weight:800}
      .rp-planner-day-title input{min-width:0;max-width:320px;font-weight:700;font-size:16px}
      .rp-planner-fields{display:grid;grid-template-columns:minmax(0,1fr) 150px;gap:10px;margin-top:13px}
      .rp-planner-fields input{width:100%}
      .rp-planner-actions{display:flex;gap:7px;flex-wrap:wrap}
      .rp-planner-actions button{padding:8px 10px;font-size:11px}
      .rp-planner-exercises{display:grid;gap:8px;margin-top:14px}
      .rp-planner-exercise{display:flex;align-items:center;justify-content:space-between;gap:10px;padding:10px 12px;border-radius:11px;background:rgba(255,255,255,.035);border:1px solid rgba(255,255,255,.06)}
      .rp-planner-exercise strong{font-size:13px}
      .rp-planner-exercise small{display:block;opacity:.65;font-size:11px;margin-top:3px}
      .rp-planner-empty{padding:15px;border:1px dashed rgba(168,85,247,.35);border-radius:12px;text-align:center;opacity:.72;font-size:13px}
      .rp-planner-footer{display:flex;align-items:center;justify-content:space-between;gap:12px;flex-wrap:wrap}
      @media(max-width:850px){.rp-planner-week{grid-template-columns:repeat(4,minmax(0,1fr))}}
      @media(max-width:560px){.rp-planner-stats{grid-template-columns:repeat(2,minmax(0,1fr))}.rp-planner-week{grid-template-columns:repeat(2,minmax(0,1fr))}.rp-planner-fields{grid-template-columns:1fr}.rp-planner-day{padding:13px}.rp-planner-exercise{align-items:flex-start}.rp-planner-actions button{padding:7px 8px}}
    </style>
    <div class="rp-planner">
      <section class="panel rp-planner-hero">
        <span class="eyebrow">REPQORA · TRAINING CONTROL CENTER</span>
        <h2>Your week. Your training. Your rules.</h2>
        <p>Plan your training split, assign sessions to each day and fine-tune every workout before you start.</p>
        <div class="rp-planner-stats">
          <div class="rp-planner-stat"><strong>${draft.days.length}</strong><span>Training days</span></div>
          <div class="rp-planner-stat"><strong>${assignedCount}</strong><span>Scheduled days</span></div>
          <div class="rp-planner-stat"><strong>${totalExercises}</strong><span>Exercises</span></div>
          <div class="rp-planner-stat"><strong>${totalSets}</strong><span>Total sets</span></div>
        </div>
      </section>

      <section class="panel">
        <div class="section-head">
          <div><span class="eyebrow">WEEK AT A GLANCE</span><h2>Weekly schedule</h2><p>Choose a workout or a rest day for every day of the week.</p></div>
          <span class="badge">${restCount} rest days</span>
        </div>
        <div class="rp-planner-week">
          ${weekdays.map(weekday => `
            <div class="rp-planner-weekday">
              <strong>${weekday}</strong>
              <select data-planner-schedule="${weekday}">
                <option value="Rest" ${draft.schedule[weekday] === "Rest" ? "selected" : ""}>Rest day</option>
                ${draft.days.map((item, index) => `
                  <option value="${escapeHTML(item.id)}" ${String(draft.schedule[weekday]) === String(item.id) ? "selected" : ""}>
                    ${index + 1}. ${escapeHTML(item.name)}
                  </option>
                `).join("")}
              </select>
            </div>
          `).join("")}
        </div>
      </section>

      <section class="panel">
        <div class="section-head">
          <div><span class="eyebrow">WORKOUT BUILDER</span><h2>Your training days</h2><p>Rename, reorder, duplicate and edit the exercises inside each day.</p></div>
          <button class="btn btn-primary" data-action="planner-add-day">＋ Add training day</button>
        </div>

        <div class="rp-planner-days">
          ${draft.days.map((day, index) => `
            <article class="rp-planner-day">
              <div class="rp-planner-day-head">
                <div class="rp-planner-day-title">
                  <span class="rp-planner-index">${String(index + 1).padStart(2, "0")}</span>
                  <input type="text" value="${escapeHTML(day.name || "")}" data-planner-day-name="${index}" aria-label="Training day name">
                </div>
                <div class="rp-planner-actions">
                  <button class="btn btn-quiet" data-action="planner-move-day-up" data-day="${index}" ${index === 0 ? "disabled" : ""}>↑</button>
                  <button class="btn btn-quiet" data-action="planner-move-day-down" data-day="${index}" ${index === draft.days.length - 1 ? "disabled" : ""}>↓</button>
                  <button class="btn btn-quiet" data-action="planner-duplicate-day" data-day="${index}">Duplicate</button>
                  <button class="btn btn-quiet" data-action="planner-delete-day" data-day="${index}" ${draft.days.length <= 1 ? "disabled" : ""}>Delete</button>
                </div>
              </div>

              <div class="rp-planner-fields">
                <input type="text" placeholder="Add a note or focus for this day..." value="${escapeHTML(day.description || "")}" data-planner-description="${index}">
                <label style="display:grid;gap:5px;font-size:11px;opacity:.8">REST BETWEEN SETS
                  <input type="number" min="0" max="600" step="15" value="${Number(day.restSeconds ?? 60)}" data-planner-rest="${index}" aria-label="Rest seconds">
                </label>
              </div>

              <div class="rp-planner-exercises">
                ${(day.exercises || []).map((exercise, exIndex) => `
                  <div class="rp-planner-exercise">
                    <div><strong>${escapeHTML(exercise.name || "Exercise")}</strong><small>${(exercise.sets || []).length} sets · ${(exercise.sets || []).map(set => set.reps).filter(value => value !== undefined).join(" / ") || "Reps not set"}</small></div>
                    <div class="rp-planner-actions">
                      <button class="btn btn-quiet" data-action="planner-exercise-up" data-day="${index}" data-ex="${exIndex}" ${exIndex === 0 ? "disabled" : ""}>↑</button>
                      <button class="btn btn-quiet" data-action="planner-exercise-down" data-day="${index}" data-ex="${exIndex}" ${exIndex === day.exercises.length - 1 ? "disabled" : ""}>↓</button>
                      <button class="btn btn-quiet" data-action="planner-exercise-delete" data-day="${index}" data-ex="${exIndex}">Remove</button>
                    </div>
                  </div>
                `).join("") || `<div class="rp-planner-empty">No exercises yet. Add the first exercise to this workout.</div>`}
              </div>
              <div style="margin-top:12px"><button class="btn btn-quiet" data-action="planner-add-exercise" data-day="${index}">＋ Add exercise</button></div>
            </article>
          `).join("")}
        </div>
      </section>

      <section class="panel rp-planner-footer">
        <div><span id="planner-draft-status" class="eyebrow">${repqoraPlannerDirty ? "UNSAVED CHANGES" : "ALL CHANGES SAVED"}</span><p class="muted" style="margin:5px 0 0">Your edits stay in draft until you save the plan.</p></div>
        <div style="display:flex;gap:9px;flex-wrap:wrap">
          <button class="btn btn-quiet" data-action="planner-discard">Discard changes</button>
          <button class="btn btn-primary" data-action="planner-save">Save training plan</button>
        </div>
      </section>
    </div>
  `);
}
let repqoraAnalyticsPeriod = "all";

function renderAnalytics() {
  const unit=getPreferences().units||"kg", now=new Date();
  const all=state.history.map((workout,index)=>{const t=Date.parse(workout.completedAt||workout.date||"");return {workout,index,t:Number.isFinite(t)?t:0};}).sort((a,b)=>b.t-a.t);
  const sets=w=>(w.details||[]).flatMap(e=>e.sets||[]).filter(s=>s.done||s.completed);
  const exs=w=>w.details||[];
  const duration=w=>Math.max(0,Number(w.durationSeconds)||0);
  const reps=w=>sets(w).reduce((n,s)=>n+Math.max(0,Number(s.reps)||0),0);
  const volume=w=>sets(w).reduce((n,s)=>{const a=Number(s.weight),b=Number(s.reps);return n+(Number.isFinite(a)&&a>0&&Number.isFinite(b)&&b>0?a*b:0);},0);
  const exerciseCount=w=>exs(w).filter(e=>(e.sets||[]).some(s=>s.done||s.completed)).length;
  const fmt=n=>Number(n||0).toLocaleString(undefined,{maximumFractionDigits:1});
  const compact=n=>Number(n||0).toLocaleString(undefined,{notation:"compact",maximumFractionDigits:1});
  const totalSets=all.reduce((n,x)=>n+sets(x.workout).length,0);
  const totalReps=all.reduce((n,x)=>n+reps(x.workout),0);
  const totalVolume=all.reduce((n,x)=>n+volume(x.workout),0);
  const totalExercises=all.reduce((n,x)=>n+exerciseCount(x.workout),0);
  const lifetimeActiveDays=new Set(all.filter(x=>x.t).map(x=>{const d=new Date(x.t);return d.getFullYear()+"-"+d.getMonth()+"-"+d.getDate();})).size;
  const totalSeconds=all.reduce((n,x)=>n+duration(x.workout),0)+Math.max(0,Number(state.manualGymTimeSeconds)||0);
  const hours=Math.floor(totalSeconds/3600), mins=Math.floor(totalSeconds%3600/60);
  const avg=all.length?Math.round(all.reduce((n,x)=>n+duration(x.workout),0)/all.length/60):0;
  const longest=all.reduce((best,x)=>duration(x.workout)>duration(best?best.workout:{})?x:best,null);
  const longestLabel=longest?Math.floor(duration(longest.workout)/3600)+"h "+Math.floor(duration(longest.workout)%3600/60)+"m":"—";
  const makeCard=(label,value,detail,icon)=>'<article class="ra-stat"><span class="ra-stat-icon">'+icon+'</span><span class="ra-stat-label">'+label+'</span><strong>'+value+'</strong><small>'+detail+'</small></article>';
  const lifetime=[
    makeCard("TOTAL GYM TIME",hours+"h "+mins+"m","Recorded sessions + manual gym time","◷"),
    makeCard("EXERCISES COMPLETED",fmt(totalExercises),"Completed exercise entries","✦"),
    makeCard("TOTAL SETS",fmt(totalSets),"Sets marked as completed","▤"),
    makeCard("TOTAL REPS",fmt(totalReps),"Repetitions from completed sets","↻"),
    makeCard("TOTAL WORKOUTS",fmt(all.length),"Saved completed sessions","↗"),
    makeCard("TOTAL ACTIVE DAYS",fmt(lifetimeActiveDays),"Different days with a completed workout","◷")
  ].join("");
  const days=repqoraAnalyticsPeriod==="all"?null:Number(repqoraAnalyticsPeriod), cutoff=days?now.getTime()-days*86400000:0;
  const sessions=all.filter(x=>!cutoff||(x.t&&x.t>=cutoff));
  const periodSets=sessions.reduce((n,x)=>n+sets(x.workout).length,0), periodReps=sessions.reduce((n,x)=>n+reps(x.workout),0);
  const periodVolume=sessions.reduce((n,x)=>n+volume(x.workout),0), periodSeconds=sessions.reduce((n,x)=>n+duration(x.workout),0)+(repqoraAnalyticsPeriod==="all"?Math.max(0,Number(state.manualGymTimeSeconds)||0):0);
  const periodHours=Math.floor(periodSeconds/3600),periodMins=Math.floor(periodSeconds%3600/60);
  const active=new Set(sessions.filter(x=>x.t).map(x=>{const d=new Date(x.t);return d.getFullYear()+"-"+d.getMonth()+"-"+d.getDate();}));
  const muscle={}, exVolume={}, records={}, exCounts={};
  sessions.forEach(item=>exs(item.workout).forEach(ex=>{if(!ex.name)return;const done=(ex.sets||[]).filter(s=>s.done||s.completed);if(done.length)exCounts[ex.name]=(exCounts[ex.name]||0)+1;const m=muscleFor(ex.name);muscle[m]=(muscle[m]||0)+done.length;done.forEach(s=>{const w=Number(s.weight),r=Number(s.reps)||0;if(!Number.isFinite(w)||w<=0)return;exVolume[ex.name]=(exVolume[ex.name]||0)+w*r;if(!records[ex.name]||w>records[ex.name].weight)records[ex.name]={name:ex.name,weight:w,reps:r,date:item.workout.date||item.workout.completedAt||""};});}));
  const muscles=Object.entries(muscle).sort((a,b)=>b[1]-a[1]), top=Object.entries(exVolume).sort((a,b)=>b[1]-a[1]).slice(0,6), prs=Object.values(records).sort((a,b)=>b.weight-a.weight).slice(0,6);
  const maxMuscle=Math.max(1,...muscles.map(x=>x[1]));
  const weeks=Array.from({length:6},(_,i)=>{const start=new Date(now.getFullYear(),now.getMonth(),now.getDate());start.setDate(start.getDate()-((start.getDay()+6)%7)-35+i*7);const end=new Date(start);end.setDate(end.getDate()+7);const items=sessions.filter(x=>x.t>=start.getTime()&&x.t<end.getTime());return {label:start.toLocaleDateString(undefined,{day:"numeric",month:"short"}),count:items.length,volume:items.reduce((n,x)=>n+volume(x.workout),0)};});
  const maxWeek=Math.max(1,...weeks.map(x=>x.volume));
  const bars=weeks.map(w=>'<div class="ra-week"><div class="ra-bar-track"><span style="height:'+Math.max(4,w.volume/maxWeek*100)+'%"></span></div><b>'+w.count+'</b><small>'+w.label+'</small></div>').join("");
  const calendar=Array.from({length:28},(_,i)=>{const d=new Date(now.getFullYear(),now.getMonth(),now.getDate());d.setDate(d.getDate()-27+i);const key=d.getFullYear()+"-"+d.getMonth()+"-"+d.getDate();return '<span class="ra-day '+(active.has(key)?"is-active":"")+'" title="'+d.toLocaleDateString()+'"></span>';}).join("");
  const muscleHtml=muscles.length?muscles.map(([n,c])=>'<div class="ra-break-row"><div><strong>'+escapeHTML(n)+'</strong><small>'+c+' completed sets</small></div><div class="ra-progress"><span style="width:'+(c/maxMuscle*100)+'%"></span></div></div>').join(""):'<div class="ra-empty">Complete and save workouts to see your training split.</div>';
  const topHtml=top.length?top.map(([n,v],i)=>'<div class="ra-list-row"><span class="ra-rank">'+(i+1)+'</span><strong>'+escapeHTML(n)+'</strong><b>'+fmt(v)+' <small>'+escapeHTML(unit)+'·reps</small></b></div>').join(""):'<div class="ra-empty">Add completed sets with weights to track volume.</div>';
  const prHtml=prs.length?prs.map(x=>'<div class="ra-list-row"><span class="ra-pr-icon">↗</span><strong>'+escapeHTML(x.name)+'<small>'+x.reps+' reps · '+escapeHTML(x.date)+'</small></strong><b>'+fmt(x.weight)+' '+escapeHTML(unit)+'</b></div>').join(""):'<div class="ra-empty">Your best recorded lifts will appear here.</div>';
  const historyHtml=sessions.length?sessions.slice(0,6).map(x=>'<div class="ra-session"><span class="ra-session-dot"></span><div><strong>'+escapeHTML(x.workout.name||"Workout")+'</strong><small>'+escapeHTML(x.workout.date||x.workout.completedAt||"Date unavailable")+'</small></div><b>'+exerciseCount(x.workout)+' exercises</b><small>'+sets(x.workout).length+' sets</small></div>').join(""):'<div class="ra-empty">No sessions in this date range.</div>';
  const streak=(()=>{const dates=new Set(all.filter(x=>x.t).map(x=>{const d=new Date(x.t);return d.getFullYear()+"-"+d.getMonth()+"-"+d.getDate();}));let n=0,d=new Date(now.getFullYear(),now.getMonth(),now.getDate());if(!dates.has(d.getFullYear()+"-"+d.getMonth()+"-"+d.getDate()))d.setDate(d.getDate()-1);while(dates.has(d.getFullYear()+"-"+d.getMonth()+"-"+d.getDate())&&n<3650){n++;d.setDate(d.getDate()-1);}return n;})();
  const topExercise=Object.entries(exCounts).sort((a,b)=>b[1]-a[1])[0], range=repqoraAnalyticsPeriod==="all"?"All recorded time":"Last "+repqoraAnalyticsPeriod+" days";
  const html='<style>.rp-analytics{display:grid;gap:18px}.ra-section-title h2{margin:0;font-size:19px}.ra-section-title p{margin:5px 0 0;font-size:12px;opacity:.62}.ra-lifetime-grid{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:12px}.ra-insight-grid{display:grid;grid-template-columns:repeat(4,minmax(0,1fr));gap:11px}.ra-insight{padding:15px;border:1px solid var(--border,rgba(255,255,255,.1));border-radius:15px;background:rgba(255,255,255,.025);min-width:0}.ra-insight small{display:block;font-size:10px;opacity:.62;font-weight:800}.ra-insight strong{display:block;margin-top:8px;font-size:20px;overflow-wrap:anywhere}.ra-hero{padding:clamp(20px,3vw,30px);border:1px solid rgba(168,85,247,.28);border-radius:20px;background:radial-gradient(circle at 88% 12%,rgba(168,85,247,.24),transparent 34%),linear-gradient(125deg,rgba(168,85,247,.13),rgba(17,12,28,.94))}.ra-hero-top{display:flex;justify-content:space-between;gap:18px;flex-wrap:wrap}.ra-kicker{font-size:10px;font-weight:800;letter-spacing:.16em;color:#c5a0ff}.ra-hero h2{font-size:clamp(24px,3vw,34px);margin:8px 0 5px}.ra-hero p{margin:0;opacity:.7}.ra-range{min-width:145px;padding:10px 12px;border:1px solid var(--border,rgba(255,255,255,.14));border-radius:11px;background:rgba(10,8,18,.65);color:inherit}.ra-stats{display:grid;grid-template-columns:repeat(4,minmax(0,1fr));gap:11px}.ra-stat{padding:16px;border:1px solid var(--border,rgba(255,255,255,.1));border-radius:16px;background:rgba(255,255,255,.035);min-width:0}.ra-stat-icon{display:grid;place-items:center;width:32px;height:32px;border-radius:10px;background:rgba(168,85,247,.15);color:#cbaaff;margin-bottom:13px}.ra-stat-label{display:block;font-size:10px;letter-spacing:.09em;opacity:.65;font-weight:800}.ra-stat strong{display:block;font-size:clamp(21px,2.4vw,29px);margin:7px 0 5px;overflow-wrap:anywhere}.ra-stat small{font-size:11px;opacity:.6}.ra-grid{display:grid;grid-template-columns:minmax(0,1.35fr) minmax(280px,.9fr);gap:14px}.ra-panel{min-width:0;padding:18px;border:1px solid var(--border,rgba(255,255,255,.1));border-radius:17px;background:rgba(255,255,255,.025)}.ra-panel-head{margin-bottom:17px}.ra-panel-head h3{margin:0;font-size:16px}.ra-panel-head p{margin:5px 0 0;font-size:12px;opacity:.62}.ra-chart{height:190px;display:grid;grid-template-columns:repeat(6,minmax(0,1fr));gap:10px;align-items:end}.ra-week{height:100%;display:flex;flex-direction:column;justify-content:flex-end;align-items:center;gap:7px}.ra-bar-track{height:140px;width:min(100%,36px);display:flex;align-items:flex-end;overflow:hidden;border-radius:9px;background:rgba(255,255,255,.045)}.ra-bar-track span{display:block;width:100%;min-height:4px;border-radius:8px;background:linear-gradient(180deg,#e9d5ff,#9333ea)}.ra-week b{font-size:11px}.ra-week small{font-size:10px;opacity:.55}.ra-break-list{display:grid;gap:14px}.ra-break-row>div:first-child{display:flex;justify-content:space-between;gap:10px;margin-bottom:7px}.ra-break-row strong{font-size:12px}.ra-break-row small{font-size:10px;opacity:.58}.ra-progress{height:7px;border-radius:99px;background:rgba(255,255,255,.07);overflow:hidden}.ra-progress span{display:block;height:100%;border-radius:99px;background:linear-gradient(90deg,#7c3aed,#c084fc)}.ra-list{display:grid}.ra-list-row{display:flex;align-items:center;gap:10px;padding:11px 0;border-bottom:1px solid rgba(255,255,255,.07);min-width:0}.ra-list-row>strong{font-size:12px;flex:1;min-width:0;overflow-wrap:anywhere}.ra-list-row>strong small{display:block;font-size:10px;font-weight:400;opacity:.58;margin-top:4px}.ra-list-row>b{font-size:12px;white-space:nowrap}.ra-rank,.ra-pr-icon{display:grid;place-items:center;flex:0 0 29px;height:29px;border-radius:9px;background:rgba(168,85,247,.13);color:#cbaaff}.ra-calendar{display:grid;grid-template-columns:repeat(7,minmax(0,1fr));gap:6px;max-width:320px}.ra-day{aspect-ratio:1;border-radius:5px;background:rgba(255,255,255,.055)}.ra-day.is-active{background:linear-gradient(135deg,#d8b4fe,#7c3aed)}.ra-session{display:grid;grid-template-columns:9px minmax(0,1fr) auto auto;align-items:center;gap:10px;padding:12px 0;border-bottom:1px solid rgba(255,255,255,.07)}.ra-session-dot{width:7px;height:7px;border-radius:50%;background:#a855f7}.ra-session strong{display:block;font-size:12px}.ra-session small{font-size:10px;opacity:.58}.ra-session>b{font-size:11px;white-space:nowrap}.ra-empty{padding:18px 8px;text-align:center;font-size:12px;opacity:.58}.ra-footnote{font-size:10px;opacity:.5;margin-top:10px}@media(max-width:1000px){.ra-lifetime-grid{grid-template-columns:repeat(2,minmax(0,1fr))}.ra-insight-grid{grid-template-columns:repeat(2,minmax(0,1fr))}}@media(max-width:850px){.ra-stats,.ra-grid{grid-template-columns:1fr}}@media(max-width:520px){.ra-hero,.ra-panel{padding:15px}.ra-chart{gap:5px}.ra-session{grid-template-columns:8px minmax(0,1fr) auto}.ra-session>small{display:none}.ra-stat{padding:13px}}</style>'+
  '<div class="rp-analytics"><section class="ra-section-title"><div><h2>Lifetime overview</h2><p>Your accumulated training totals from all saved sessions.</p></div></section>'+
  '<section class="ra-lifetime-grid">'+lifetime+'</section><section class="ra-insight-grid">'+
  '<article class="ra-insight"><small>AVERAGE SESSION</small><strong>'+avg+' min</strong></article>'+
  '<article class="ra-insight"><small>LONGEST SESSION</small><strong>'+longestLabel+'</strong></article>'+
  '<article class="ra-insight"><small>CURRENT STREAK</small><strong>'+streak+' days</strong></article>'+
  '<article class="ra-insight"><small>MOST TRAINED MUSCLE</small><strong>'+(muscles[0]?escapeHTML(muscles[0][0]):"—")+'</strong></article>'+
  '<article class="ra-insight"><small>MOST PERFORMED EXERCISE</small><strong>'+(topExercise?escapeHTML(topExercise[0]):"—")+'</strong></article>'+
  '<article class="ra-insight"><small>SETS PER WORKOUT</small><strong>'+(all.length?Math.round(totalSets/all.length):"0")+'</strong></article>'+
  '<article class="ra-insight"><small>REPS PER WORKOUT</small><strong>'+(all.length?fmt(Math.round(totalReps/all.length)):"0")+'</strong></article>'+
  '<article class="ra-insight"><small>EXERCISES PER WORKOUT</small><strong>'+(all.length?fmt(Math.round(totalExercises/all.length)):"0")+'</strong></article></section>'+
  '<section class="ra-hero"><div class="ra-hero-top"><div><span class="ra-kicker">PERFORMANCE OVERVIEW</span><h2>Your progress, in focus.</h2><p>'+range+' · Based on saved workout sessions</p></div>'+
  '<select class="ra-range" data-analytics-period aria-label="Analytics date range"><option value="all" '+(repqoraAnalyticsPeriod==="all"?"selected":"") +'>All time</option><option value="90" '+(repqoraAnalyticsPeriod==="90"?"selected":"") +'>Last 90 days</option><option value="30" '+(repqoraAnalyticsPeriod==="30"?"selected":"") +'>Last 30 days</option><option value="7" '+(repqoraAnalyticsPeriod==="7"?"selected":"") +'>Last 7 days</option></select></div></section>'+
  '<section class="ra-stats">'+makeCard("WORKOUTS",sessions.length,"Completed sessions","↗")+makeCard("COMPLETED SETS",periodSets,"Sets marked as done","▤")+makeCard("TOTAL REPS",fmt(periodReps),"Repetitions completed","↻")+makeCard("TRAINING VOLUME",fmt(periodVolume)+" "+escapeHTML(unit),"Recorded weight × reps","◈")+'</section>'+
  '<div class="ra-grid"><section class="ra-panel"><div class="ra-panel-head"><h3>Weekly training volume</h3><p>Recorded load volume across the last six weeks</p></div><div class="ra-chart">'+bars+'</div><p class="ra-footnote">Bars show '+escapeHTML(unit)+' × reps.</p></section>'+
  '<section class="ra-panel"><div class="ra-panel-head"><h3>Consistency · last 28 days</h3><p>'+active.size+' active training days</p></div><div class="ra-calendar">'+calendar+'</div></section>'+
  '<section class="ra-panel"><div class="ra-panel-head"><h3>Muscle group balance</h3><p>Completed sets by primary muscle group</p></div><div class="ra-break-list">'+muscleHtml+'</div></section>'+
  '<section class="ra-panel"><div class="ra-panel-head"><h3>Top exercises by volume</h3><p>Where your recorded training volume is highest</p></div><div class="ra-list">'+topHtml+'</div></section>'+
  '<section class="ra-panel"><div class="ra-panel-head"><h3>Personal bests</h3><p>Highest completed-set weights in this period</p></div><div class="ra-list">'+prHtml+'</div></section>'+
  '<section class="ra-panel"><div class="ra-panel-head"><h3>Recent sessions</h3><p>Your latest saved workouts in this range</p></div>'+historyHtml+'</section></div></div>';
  return page("Analytics","Your complete training history, progress and performance in one place.",html);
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
      <div class="achievement-icon">${unlocked ? "★" : "◇"}</div>
      <h3>${name}</h3><p>${desc}</p><span>${unlocked ? "UNLOCKED" : "LOCKED"}</span></div>`).join("")}</div>`);
}

function renderSettings() {
  const prefs = getPreferences();

  const themeOptions = [
    ["purple","Midnight Purple","#a855f7"],["blue","Ocean Blue","#38a9ff"],
    ["green","Emerald","#35c78a"],["red","Crimson","#e34c68"],
    ["sunset","Sunset","#e58a42"],["cyan","Electric Cyan","#00e5ff"],
    ["pink","Neon Pink","#ff3cac"],["gold","Royal Gold","#e5b341"],
    ["orange","Tangerine","#ff8c42"],["teal","Turquoise","#20c9b0"],
    ["violet","Electric Violet","#8b5cf6"],["lime","Lime","#a3e635"],
    ["coral","Coral","#ff766e"],["ruby","Ruby","#d72655"],
    ["sapphire","Sapphire","#2864dc"],["lavender","Lavender","#b69cff"],
    ["copper","Copper","#bd7448"],["magenta","Magenta","#e040fb"],
    ["arctic","Arctic Blue","#7dd3fc"],["cherry","Cherry","#c2185b"],
    ["mint","Fresh Mint","#5eead4"],["indigo","Deep Indigo","#4f46e5"],
    ["lemon","Lemon","#eab308"],["platinum","Platinum","#aeb8c4"],
    ["blood","Blood Orange","#ea580c"],["icefire","Ice Fire","#06b6d4"],
    ["electric","Electric Blue","#2563eb"],["peach","Peach","#fbad8b"],
    ["jade","Jade","#00a878"],["amethyst","Amethyst","#9333ea"]
  ];

  const uiOptions = [
    ["midnight","Midnight Purple","#171126"],
    ["dark","Classic Dark","#252525"],
    ["light","Classic White","#f4f4f5"],
    ["glass","Glass UI","#25334a"],
    ["cyber","Cyber UI","#101020"],
    ["luxury","Luxury","#211b16"],
    ["gradient","Gradient Flow","#43236b"],
    ["mono","Monochrome","#555555"],
    ["soft-beige","Soft Beige","#e8ddc8"],
    ["deep-navy","Deep Navy","#101d38"],
    ["forest","Forest","#173c2b"],
    ["burgundy","Burgundy","#451b2b"],
    ["slate","Slate","#394454"],
    ["rose","Rose","#f2dce5"],
    ["amber","Amber","#493016"],
    ["ice","Ice","#dcecf4"],
    ["obsidian","Obsidian","#101014"],
    ["amoled","AMOLED Black","#000000"],
    ["nordic","Nordic","#dce5ec"],
    ["sakura","Sakura","#f8dce9"],
    ["aurora","Aurora","#142b35"],
    ["carbon","Carbon Fiber","#242424"],
    ["paper","Paper","#eee9dc"],
    ["retro","Retro","#493b2c"],
    ["material","Material Design","#263238"],
    ["industrial","Industrial","#343638"],
    ["holographic","Holographic","#30234c"],
    ["neumorphism","Soft Neumorphism","#d8dce4"]
  ];

  const selectedTheme = themeOptions.find(x => x[0] === prefs.theme) || themeOptions[0];
  const selectedUI = uiOptions.find(x => x[0] === (prefs.appUi || "midnight")) || uiOptions[0];

  const picker = (type, options, selected) => `
    <div class="repqora-picker" data-picker="${type}">
      <button type="button" class="repqora-picker-trigger" data-picker-toggle="${type}" aria-expanded="false">
        <span class="repqora-picker-current">
          <span class="repqora-picker-swatch" style="--picker-color:${selected[2]}"></span>
          <span class="repqora-picker-selected">${selected[1]}</span>
        </span>
        <span class="repqora-picker-chevron">⌄</span>
      </button>
      <div class="repqora-picker-menu" hidden>
        <div class="repqora-picker-search-wrap">
          <span>⌕</span>
          <input type="search" class="repqora-picker-search" data-picker-search="${type}" placeholder="Search ${type === "theme" ? "color themes" : "UI styles"}..." autocomplete="off">
        </div>
        <div class="repqora-picker-options">
          ${options.map(option => `
            <button type="button" class="repqora-picker-option ${option[0] === selected[0] ? "selected" : ""}"
              data-picker-option="${type}" data-value="${option[0]}" data-label="${option[1]}"
              data-search="${(option[1] + " " + option[0]).toLowerCase()}">
              <span class="repqora-picker-swatch" style="--picker-color:${option[2]}"></span>
              <span>${option[1]}</span>
              <span class="repqora-picker-check">${option[0] === selected[0] ? "✓" : ""}</span>
            </button>
          `).join("")}
        </div>
      </div>
      <input type="hidden" id="repqora-${type === "theme" ? "theme" : "app-ui"}" value="${selected[1]}">
    </div>
  `;

  return page("Settings", "Control the look and feel of your REPQORA workspace.", `
    <div class="settings-grid">
      <section class="panel settings-panel">
<span class="eyebrow">APPEARANCE</span>
        <h2>Theme & Colors</h2>
        <label class="setting-label">Color Theme</label>
        ${picker("theme", themeOptions, selectedTheme)}

        <label class="setting-label">App UI Style</label>
        ${picker("ui", uiOptions, selectedUI)}

        <p class="muted">Changes the overall appearance of your REPQORA workspace.</p>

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
        <span class="eyebrow">DEVICE EXPERIENCE</span>
        <h2>Device Mode</h2>

        <label class="setting-label" for="repqora-device-mode">
          Interface layout
        </label>

        <select id="repqora-device-mode" class="setting-control">
          <option value="auto" ${getDeviceModePreference() === "auto" ? "selected" : ""}>Auto Detect</option>
          <option value="desktop" ${getDeviceModePreference() === "desktop" ? "selected" : ""}>Desktop / Windows</option>
          <option value="mobile" ${getDeviceModePreference() === "mobile" ? "selected" : ""}>Mobile / Phone</option>
        </select>

        <p class="muted">
          Auto Detect adapts REPQORA to your available screen width.
          You can also manually choose your preferred layout.
        </p>

        <p class="muted">
          Your device mode is saved locally and does not change your account settings.
        </p>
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
  const totalSets = state.history.reduce((sum, workout) => sum + (workout.details || []).reduce((n, exercise) => n + (exercise.sets || []).filter(set => set.done).length, 0), 0);
  const totalSeconds = state.history.reduce((sum, workout) => sum + Math.max(0, Number(workout.durationSeconds) || 0), 0);
  const totalVolume = state.history.reduce((sum, workout) => sum + (workout.details || []).reduce((n, exercise) => n + (exercise.sets || []).reduce((setSum, set) => {
    const weight = Number(set.weight), reps = Number(set.reps);
    return setSum + (set.done && weight > 0 && reps > 0 ? weight * reps : 0);
  }, 0), 0), 0);
  const formatDuration = seconds => seconds > 0 ? (Math.floor(seconds / 3600) ? Math.floor(seconds / 3600) + "h " : "") + Math.floor((seconds % 3600) / 60) + "m" : "—";
  const unit = getPreferences().units || "kg";

  return page("Workout History", "Your training journey, session by session.", `
    <style>
      .rh-wrap{display:grid;gap:17px}
      .rh-hero{padding:22px;position:relative;overflow:hidden;background:radial-gradient(circle at 95% 0%,rgba(168,85,247,.22),transparent 38%),linear-gradient(135deg,rgba(168,85,247,.12),rgba(17,12,27,.92));border:1px solid rgba(168,85,247,.24)}
      .rh-hero h2{font-size:clamp(23px,3vw,31px);margin:7px 0}
      .rh-stats{display:grid;grid-template-columns:repeat(4,minmax(0,1fr));gap:10px;margin-top:18px}
      .rh-stat{padding:13px;border:1px solid var(--border,rgba(255,255,255,.1));border-radius:13px;background:rgba(255,255,255,.035);min-width:0}
      .rh-stat strong{display:block;font-size:clamp(18px,2.4vw,25px);overflow-wrap:anywhere}
      .rh-stat span{font-size:10px;letter-spacing:.08em;opacity:.68;text-transform:uppercase}
      .rh-toolbar{display:grid;grid-template-columns:minmax(0,1fr) 170px 170px;gap:10px;margin:14px 0}
      .rh-toolbar input,.rh-toolbar select{width:100%;min-width:0;box-sizing:border-box}
      .rh-list{display:grid;gap:10px}
      .rh-session{padding:15px;border:1px solid var(--border,rgba(255,255,255,.1));border-radius:15px;background:rgba(255,255,255,.025);cursor:pointer;transition:border-color .18s,transform .18s,background .18s}
      .rh-session:hover{border-color:rgba(168,85,247,.48);background:rgba(168,85,247,.055);transform:translateY(-1px)}
      .rh-session-top{display:flex;align-items:flex-start;justify-content:space-between;gap:12px}
      .rh-session-title{display:flex;align-items:center;gap:11px;min-width:0}
      .rh-session-icon{display:grid;place-items:center;flex:0 0 39px;height:39px;border-radius:12px;background:rgba(168,85,247,.15);color:#c9a5ff;font-size:18px}
      .rh-session-title strong{display:block;font-size:14px;overflow-wrap:anywhere}
      .rh-session-title small{display:block;margin-top:4px;opacity:.65;font-size:11px}
      .rh-session-open{white-space:nowrap;font-size:11px;color:var(--accent,#c084fc)}
      .rh-chips{display:flex;gap:7px;flex-wrap:wrap;margin:13px 0 0 50px}
      .rh-chip{padding:6px 9px;border-radius:8px;background:rgba(255,255,255,.045);font-size:10px;opacity:.82}
      .rh-session-bottom{display:flex;justify-content:space-between;align-items:center;gap:10px;margin:12px 0 0 50px;padding-top:10px;border-top:1px solid rgba(255,255,255,.07)}
      .rh-volume{font-size:11px;opacity:.7}
      .rh-delete{border:0;background:transparent;color:var(--muted,#aaa);font-size:19px;cursor:pointer;padding:2px 7px;border-radius:7px}
      .rh-delete:hover{background:rgba(239,68,68,.12);color:#f87171}
      @media(max-width:760px){.rh-stats{grid-template-columns:repeat(2,minmax(0,1fr))}.rh-toolbar{grid-template-columns:1fr 1fr}.rh-toolbar input{grid-column:1/-1}}
      @media(max-width:430px){.rh-session{padding:12px}.rh-chips,.rh-session-bottom{margin-left:0}.rh-session-open{display:none}}
    </style>
    <div class="rh-wrap">
      <section class="panel rh-hero">
        <span class="eyebrow">YOUR TRAINING TIMELINE</span>
        <h2>Every session moves you forward.</h2>
        <p>Look back at completed workouts, review the details and keep track of the work you have logged.</p>
        <div class="rh-stats">
          <div class="rh-stat"><strong>${state.history.length}</strong><span>Sessions logged</span></div>
          <div class="rh-stat"><strong>${totalSets}</strong><span>Sets completed</span></div>
          <div class="rh-stat"><strong>${formatDuration(totalSeconds)}</strong><span>Recorded gym time</span></div>
          <div class="rh-stat"><strong>${Math.round(totalVolume).toLocaleString()}</strong><span>Volume · ${escapeHTML(unit)}</span></div>
        </div>
      </section>
      <section class="panel">
        <div class="section-head">
          <div><span class="eyebrow">SESSION ARCHIVE</span><h2>Completed workouts</h2><p>${history.length} sessions in your history</p></div>
          <span class="badge">${history.length ? "TRACKING ACTIVE" : "READY WHEN YOU ARE"}</span>
        </div>
        ${history.length ? `
          <div class="rh-toolbar">
            <input type="search" data-history-search placeholder="Search workout or exercise..." aria-label="Search workout history">
            <select data-history-period aria-label="Filter by date">
              <option value="all">All time</option><option value="7">Last 7 days</option><option value="30">Last 30 days</option><option value="90">Last 90 days</option>
            </select>
            <select data-history-sort aria-label="Sort workout history">
              <option value="newest">Newest first</option><option value="oldest">Oldest first</option><option value="duration">Longest session</option><option value="volume">Highest volume</option>
            </select>
          </div>
          <div class="rh-list" data-history-list>
            ${history.map(({workout,index}) => {
              const details = Array.isArray(workout.details) ? workout.details : [];
              const exerciseCount = Number(workout.exercises) || details.length;
              const setCount = details.reduce((n, exercise) => n + (exercise.sets || []).filter(set => set.done).length, 0);
              const duration = Math.max(0, Number(workout.durationSeconds) || 0);
              const volume = details.reduce((n, exercise) => n + (exercise.sets || []).reduce((m, set) => {
                const weight = Number(set.weight), reps = Number(set.reps);
                return m + (set.done && weight > 0 && reps > 0 ? weight * reps : 0);
              }, 0), 0);
              const dateText = workout.date || workout.completedAt || "Date unavailable";
              const timestamp = Date.parse(workout.completedAt || workout.date || "") || 0;
              const searchText = [workout.name || "Workout", dateText, ...details.map(ex => ex.name || "")].join(" ").toLowerCase();
              return `
                <article class="rh-session" data-action="open-history" data-history-index="${index}" data-history-record data-search="${escapeHTML(searchText)}" data-date="${timestamp}" data-duration="${duration}" data-volume="${volume}">
                  <div class="rh-session-top">
                    <div class="rh-session-title">
                      <span class="rh-session-icon">↗</span>
                      <div><strong>${escapeHTML(workout.name || "Workout")}</strong><small>${escapeHTML(dateText)}</small></div>
                    </div>
                    <span class="rh-session-open">View session →</span>
                  </div>
                  <div class="rh-chips">
                    <span class="rh-chip">${exerciseCount} exercises</span>
                    <span class="rh-chip">${setCount} completed sets</span>
                    <span class="rh-chip">${formatDuration(duration)}</span>
                  </div>
                  <div class="rh-session-bottom">
                    <span class="rh-volume">${volume > 0 ? "Logged volume · " + Math.round(volume).toLocaleString() + " " + escapeHTML(unit) : "Session details available"}</span>
                    <button class="rh-delete" data-action="delete-history" data-history-index="${index}" title="Delete session" aria-label="Delete session">×</button>
                  </div>
                </article>`;
            }).join("")}
          </div>
          <div class="empty" data-history-empty hidden><strong>No matching sessions</strong><p>Try changing your search or date filter.</p></div>
        ` : `
          <div class="empty"><div class="empty-icon">◷</div><strong>Your history starts here</strong><p>Once you complete and save a workout, it will appear here with its exercises, sets and session stats.</p></div>
        `}
      </section>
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
  const sessionSet = new Set();

  for (const workout of state.history) {
    for (const exercise of workout.details || []) {
      if (!exercise.name) continue;
      let entry = records[exercise.name];
      for (const set of exercise.sets || []) {
        const weight = Number(set.weight);
        const reps = Number(set.reps) || 0;
        if (!set.done || !Number.isFinite(weight) || weight <= 0) continue;
        if (!entry) entry = records[exercise.name] = {name:exercise.name,weight:0,previousWeight:0,reps:0,date:"",sessions:new Set(),attempts:0};
        entry.attempts++;
        entry.sessions.add(workout);
        const date = workout.date || workout.completedAt || "";
        if (weight > entry.weight) {
          entry.previousWeight = entry.weight;
          entry.weight = weight;
          entry.reps = reps;
          entry.date = date;
        } else if (weight < entry.weight && weight > entry.previousWeight) {
          entry.previousWeight = weight;
        }
      }
    }
  }

  const list = Object.values(records).sort((a,b) => b.weight - a.weight);
  const top = list[0];
  const totalAttempts = list.reduce((sum, item) => sum + item.attempts, 0);
  const totalSessions = new Set(list.flatMap(item => [...item.sessions])).size;
  const formatGain = item => item.previousWeight > 0 ? "+" + (item.weight - item.previousWeight).toLocaleString() + " " + unit + " vs previous best" : "First recorded best";
  const formatGainPct = item => item.previousWeight > 0 ? Math.round((item.weight - item.previousWeight) / item.previousWeight * 100) : 0;

  return page("Personal Records", "Your strongest recorded performances.", `
    <style>
      .pr-wrap{display:grid;gap:17px}
      .pr-hero{padding:22px;position:relative;overflow:hidden;background:radial-gradient(circle at 95% 0%,rgba(168,85,247,.23),transparent 40%),linear-gradient(135deg,rgba(168,85,247,.13),rgba(17,12,27,.94));border:1px solid rgba(168,85,247,.25)}
      .pr-hero h2{font-size:clamp(23px,3vw,31px);margin:7px 0}
      .pr-stats{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:10px;margin-top:18px}
      .pr-stat{padding:13px;border:1px solid var(--border,rgba(255,255,255,.1));border-radius:13px;background:rgba(255,255,255,.035);min-width:0}
      .pr-stat strong{display:block;font-size:clamp(18px,2.4vw,25px);overflow-wrap:anywhere}
      .pr-stat span{font-size:10px;letter-spacing:.08em;opacity:.68;text-transform:uppercase}
      .pr-leader{display:grid;grid-template-columns:auto 1fr auto;align-items:center;gap:15px;padding:18px;border:1px solid rgba(168,85,247,.3);border-radius:16px;background:linear-gradient(110deg,rgba(168,85,247,.13),rgba(255,255,255,.025))}
      .pr-cup{display:grid;place-items:center;width:48px;height:48px;border-radius:15px;background:rgba(168,85,247,.18);font-size:23px}
      .pr-leader small{display:block;opacity:.65;font-size:10px;letter-spacing:.09em}
      .pr-leader strong{display:block;margin-top:4px;font-size:15px}
      .pr-leader-value{font-size:clamp(21px,3vw,30px);font-weight:850;white-space:nowrap}
      .pr-toolbar{display:grid;grid-template-columns:minmax(0,1fr) 190px;gap:10px;margin:14px 0}
      .pr-toolbar input,.pr-toolbar select{width:100%;min-width:0;box-sizing:border-box}
      .pr-list{display:grid;gap:9px}
      .pr-row{display:grid;grid-template-columns:38px minmax(0,1fr) auto;align-items:center;gap:12px;padding:13px;border:1px solid var(--border,rgba(255,255,255,.1));border-radius:13px;background:rgba(255,255,255,.025)}
      .pr-rank{display:grid;place-items:center;width:34px;height:34px;border-radius:10px;background:rgba(168,85,247,.12);color:#c9a5ff;font-weight:800;font-size:12px}
      .pr-name{font-weight:750;font-size:13px;overflow-wrap:anywhere}
      .pr-meta{font-size:10px;opacity:.65;margin-top:4px}
      .pr-value{text-align:right;font-size:16px;font-weight:850;white-space:nowrap}
      .pr-gain{display:block;color:#86d6a5;font-size:10px;font-weight:650;margin-top:4px}
      @media(max-width:560px){.pr-stats{grid-template-columns:repeat(2,minmax(0,1fr))}.pr-leader{grid-template-columns:auto 1fr;gap:10px;padding:13px}.pr-leader-value{grid-column:2}.pr-toolbar{grid-template-columns:1fr}.pr-row{grid-template-columns:32px minmax(0,1fr) auto;gap:8px;padding:10px}.pr-value{font-size:14px}}
    </style>
    <div class="pr-wrap">
      <section class="panel pr-hero">
        <span class="eyebrow">PERSONAL RECORDS · PERFORMANCE BOARD</span>
        <h2>Every best has a story.</h2>
        <p>Your highest completed-set weights, the date you recorded them and how they compare with earlier performances.</p>
        <div class="pr-stats">
          <div class="pr-stat"><strong>${list.length}</strong><span>Exercises with records</span></div>
          <div class="pr-stat"><strong>${totalAttempts}</strong><span>Recorded set attempts</span></div>
          <div class="pr-stat"><strong>${totalSessions}</strong><span>Sessions contributing</span></div>
        </div>
      </section>

      ${top ? `
        <section class="pr-leader">
          <div class="pr-cup">♛</div>
          <div><small>TOP RECORDED LIFT</small><strong>${escapeHTML(top.name)}</strong><div class="pr-meta">${top.reps} reps · ${escapeHTML(top.date || "Date unavailable")}</div></div>
          <div class="pr-leader-value">${top.weight.toLocaleString()} ${escapeHTML(unit)}</div>
        </section>
      ` : ""}

      <section class="panel">
        <div class="section-head">
          <div><span class="eyebrow">YOUR LEADERBOARD</span><h2>Exercise records</h2><p data-pr-count>${list.length} exercises with recorded records</p></div>
          <span class="badge">${list.length ? "PERSONAL BESTS" : "READY TO TRACK"}</span>
        </div>
        ${list.length ? `
          <div class="pr-toolbar">
            <input type="search" data-pr-search placeholder="Search an exercise..." autocomplete="off" aria-label="Search personal records">
            <select data-pr-sort aria-label="Sort personal records">
              <option value="weight">Highest weight</option><option value="recent">Most recently set</option><option value="gain">Biggest improvement</option><option value="name">Exercise name</option>
            </select>
          </div>
          <div class="pr-list" data-pr-list>
            ${list.map((record,index) => `
              <div class="pr-row" data-pr-record data-weight="${record.weight}" data-date="${Date.parse(record.date) || 0}" data-gain="${record.previousWeight > 0 ? record.weight-record.previousWeight : 0}">
                <span class="pr-rank">${String(index+1).padStart(2,"0")}</span>
                <div><div class="pr-name">${escapeHTML(record.name)}</div><div class="pr-meta">${record.reps} reps · ${escapeHTML(record.date || "Date unavailable")} · ${record.sessions.size} sessions</div></div>
                <div class="pr-value">${record.weight.toLocaleString()} ${escapeHTML(unit)}<span class="pr-gain">${escapeHTML(formatGain(record))}${formatGainPct(record) ? " · +" + formatGainPct(record) + "%" : ""}</span></div>
              </div>
            `).join("")}
          </div>
          <div class="empty" data-pr-no-match hidden><strong>No matching exercise</strong><p>Try another exercise name.</p></div>
        ` : `
          <div class="empty"><div class="empty-icon">♛</div><strong>Your records will appear here</strong><p>Complete sets with a recorded weight to build your personal leaderboard. REPQORA will keep your existing history as the source.</p></div>
        `}
      </section>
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
    motion: "full",
    appUi: "midnight"
  };

  if (!repqoraCloudReady || !repqoraActivePreferencesKey) {
    return defaults;
  }

  try {
    return {
      ...defaults,
      ...JSON.parse(localStorage.getItem(repqoraActivePreferencesKey) || "{}")
    };
  } catch {
    return defaults;
  }
}

function savePreferences(prefs) {
  if (!repqoraCloudReady || !repqoraActivePreferencesKey) return;

  localStorage.setItem(repqoraActivePreferencesKey, JSON.stringify(prefs));
  applyPreferences();
  queueRepqoraCloudSave();
}
let repqoraCloudUserId = null;
let repqoraCloudTimer = null;
let repqoraCloudBusy = false;
let repqoraCloudPending = false;
let repqoraCloudReady = false;
let repqoraCloudLoadingUserId = undefined;

function setRepqoraStorageKeys(userId) {
  repqoraActiveDataKey = userId
    ? `${KEY}:user:${userId}`
    : `${KEY}:guest`;

  repqoraActivePreferencesKey = userId
    ? `repqora_preferences_v1:user:${userId}`
    : "repqora_preferences_v1:guest";
}

function parseRepqoraState(raw) {
  try {
    const value = typeof raw === "string" ? JSON.parse(raw) : raw;
    return value && Array.isArray(value.days) ? value : null;
  } catch {
    return null;
  }
}

function parseRepqoraPreferences(raw) {
  try {
    const value = JSON.parse(raw || "null");
    return value && typeof value === "object" && !Array.isArray(value)
      ? value
      : null;
  } catch {
    return null;
  }
}

function queueRepqoraCloudSave() {
  if (!repqoraCloudReady || !repqoraCloudUserId) return;

  if (repqoraCloudTimer) clearTimeout(repqoraCloudTimer);

  repqoraCloudTimer = setTimeout(() => {
    repqoraCloudTimer = null;
    void flushRepqoraCloudSave();
  }, 900);
}

async function flushRepqoraCloudSave() {
  if (!repqoraCloudReady || !repqoraCloudUserId) return;

  if (repqoraCloudBusy) {
    repqoraCloudPending = true;
    return;
  }

  repqoraCloudBusy = true;

  try {
    do {
      repqoraCloudPending = false;

      const userId = repqoraCloudUserId;
      if (!userId || !repqoraCloudReady) break;

      const workoutSnapshot = JSON.parse(JSON.stringify(state));
      const preferencesSnapshot = getPreferences();

      const { error } = await supabase
        .from("repqora_user_data")
        .upsert({
          user_id: userId,
          workout_data: workoutSnapshot,
          preferences: preferencesSnapshot,
          updated_at: new Date().toISOString()
        }, { onConflict: "user_id" });

      if (error) throw error;
    } while (
      repqoraCloudPending &&
      repqoraCloudReady &&
      repqoraCloudUserId
    );
  } catch (error) {
    console.error("REPQORA cloud save failed:", error);
  } finally {
    repqoraCloudBusy = false;

    if (
      repqoraCloudPending &&
      repqoraCloudReady &&
      repqoraCloudUserId
    ) {
      repqoraCloudPending = false;
      void flushRepqoraCloudSave();
    }
  }
}

async function loadRepqoraCloudSession(session) {
  const user = session?.user || null;
  const nextUserId = user?.id || null;

  if (
    repqoraCloudUserId === nextUserId &&
    (repqoraCloudReady || repqoraCloudLoadingUserId === nextUserId)
  ) {
    return;
  }

  repqoraCloudReady = false;

  if (repqoraCloudTimer) {
    clearTimeout(repqoraCloudTimer);
    repqoraCloudTimer = null;
  }

  repqoraCloudPending = false;
  repqoraCloudUserId = nextUserId;
  repqoraCloudLoadingUserId = nextUserId;

  if (!user) {
    setRepqoraStorageKeys(null);

    state = parseRepqoraState(
      localStorage.getItem(repqoraActiveDataKey)
    ) || freshState();

    repqoraCloudReady = true;
    repqoraCloudLoadingUserId = undefined;

    applyPreferences();

    const pageName = pages[state.selectedPage]
      ? state.selectedPage
      : "dashboard";

    navigate(pageName);
    return;
  }

  setRepqoraStorageKeys(user.id);

  // Immediately switch to this account's own local state.
  // Never leave the previous account's state visible while cloud loads.
  state = parseRepqoraState(
    localStorage.getItem(repqoraActiveDataKey)
  ) || freshState();

  applyPreferences();

  const initialPage = pages[state.selectedPage]
    ? state.selectedPage
    : "dashboard";

  navigate(initialPage);

  try {
    const { data, error } = await supabase
      .from("repqora_user_data")
      .select("workout_data, preferences")
      .eq("user_id", user.id)
      .maybeSingle();

    if (error) throw error;

    if (repqoraCloudUserId !== user.id) return;

    const localState = parseRepqoraState(
      localStorage.getItem(repqoraActiveDataKey)
    );

    const legacyState = parseRepqoraState(
      localStorage.getItem(KEY)
    );

    const cloudState = parseRepqoraState(data?.workout_data);

    state = cloudState || localState || legacyState || freshState();

    const localPreferences = parseRepqoraPreferences(
      localStorage.getItem(repqoraActivePreferencesKey)
    );

    const legacyPreferences = parseRepqoraPreferences(
      localStorage.getItem("repqora_preferences_v1")
    );

    const cloudPreferences = parseRepqoraPreferences(
      data?.preferences
    );

    const selectedPreferences =
      cloudPreferences && Object.keys(cloudPreferences).length > 0
        ? cloudPreferences
        : localPreferences || legacyPreferences;

    if (selectedPreferences) {
      localStorage.setItem(
        repqoraActivePreferencesKey,
        JSON.stringify(selectedPreferences)
      );
    }

    localStorage.setItem(
      repqoraActiveDataKey,
      JSON.stringify(state)
    );

    // Remove old shared keys after copying their data
    // into this authenticated user's private keys.
    localStorage.removeItem(KEY);
    localStorage.removeItem("repqora_preferences_v1");

    repqoraCloudReady = true;
    repqoraCloudLoadingUserId = undefined;

    applyPreferences();

    const pageName = pages[state.selectedPage]
      ? state.selectedPage
      : "dashboard";

    navigate(pageName);

    if (!data) {
      await flushRepqoraCloudSave();
      console.info("REPQORA: first account cloud backup attempted.");
    }

    console.info("REPQORA: account data loaded.");
  } catch (error) {
    if (repqoraCloudUserId === user.id) {
      repqoraCloudReady = false;
      repqoraCloudLoadingUserId = undefined;
    }

    console.error("REPQORA cloud sync failed:", error);
  } finally {
    if (repqoraCloudLoadingUserId === nextUserId) {
      repqoraCloudLoadingUserId = undefined;
    }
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

const REPQORA_DEVICE_MODE_KEY = "repqora_device_mode_v1";

function getDeviceModePreference() {
  try {
    const value = localStorage.getItem(REPQORA_DEVICE_MODE_KEY);
    return ["auto", "desktop", "mobile"].includes(value) ? value : "auto";
  } catch {
    return "auto";
  }
}

function applyDeviceMode() {
  const preference = getDeviceModePreference();

  const mobileQuery = window.matchMedia("(max-width: 760px)");
  const resolvedMode = preference === "auto"
    ? (mobileQuery.matches ? "mobile" : "desktop")
    : preference;

  document.documentElement.dataset.deviceMode = resolvedMode;
  document.documentElement.dataset.devicePreference = preference;

  return resolvedMode;
}

function setupDeviceModeDetection() {
  if (window.__repqoraDeviceModeBound) return;

  window.__repqoraDeviceModeBound = true;

  const mobileQuery = window.matchMedia("(max-width: 760px)");

  if (typeof mobileQuery.addEventListener === "function") {
    mobileQuery.addEventListener("change", () => {
      if (getDeviceModePreference() === "auto") {
        applyDeviceMode();
      }
    });
  } else if (typeof mobileQuery.addListener === "function") {
    mobileQuery.addListener(() => {
      if (getDeviceModePreference() === "auto") {
        applyDeviceMode();
      }
    });
  }
}

function applyPreferences() {
  const prefs = getPreferences();


const themes = {
    "purple": ["#a855f7", "#e879f9"],
    "blue": ["#38a9ff", "#78d5ff"],
    "green": ["#35c78a", "#78e6b5"],
    "red": ["#e34c68", "#ff8ba0"],
    "sunset": ["#e58a42", "#ffc078"],
    "cyan": ["#06d6e8", "#80f5ff"],
    "pink": ["#ff3fa4", "#ff8acb"],
    "gold": ["#e5b341", "#ffe08a"],
    "orange": ["#ff812e", "#ffb16b"],
    "teal": ["#14b8a6", "#67e8d5"],
    "violet": ["#7c3aed", "#b69aff"],
    "lime": ["#a3d92f", "#d4ff70"],
    "coral": ["#ff705f", "#ffaaa0"],
    "ruby": ["#dc264f", "#ff7998"],
    "sapphire": ["#315fe8", "#82a5ff"],
    "lavender": ["#b69cff", "#e0d1ff"],
    "copper": ["#bd7545", "#e5aa7d"],
    "magenta": ["#d946ef", "#f0abfc"],
    "arctic": ["#65c7ff", "#b4e7ff"],
    "cherry": ["#ed4264", "#ff91a5"],
    "mint": ["#43d9a3", "#a0f4d0"],
    "indigo": ["#5865f2", "#9ba4ff"],
    "lemon": ["#d6c928", "#fff27a"],
    "platinum": ["#aeb8c7", "#e2e8f0"],
    "blood": ["#e04425", "#ff875f"],
    "icefire": ["#3ddbd9", "#ff668c"],
    "electric": ["#245bff", "#55c8ff"],
    "peach": ["#ff9b80", "#ffd0b8"],
    "jade": ["#16a36a", "#70e6a8"],
    "amethyst": ["#9966cc", "#d6a8ff"]
  };

  const colors = themes[prefs.theme] || themes.purple;
  const rootStyle = document.documentElement.style;

  const uiPresets = {
    midnight: {
      bg: "#111014", panel: "#19171d", panel2: "#222027",
      line: "#302d35", text: "#f5f3f7", muted: "#aaa5b0",
      sidebar: "#151318", topbar: "#151318",
      radius: "11px", shadow: "0 4px 18px rgba(0,0,0,.14)"
    },
    dark: {
      bg: "#111315", panel: "#1b1e21", panel2: "#25292d",
      line: "#343a40", text: "#f1f3f5", muted: "#a0a7af",
      sidebar: "#171a1d", topbar: "#171a1d",
      radius: "8px", shadow: "0 4px 16px rgba(0,0,0,.16)"
    },
    light: {
      bg: "#f3f5f8", panel: "#ffffff", panel2: "#f1f3f6",
      line: "#dce1e8", text: "#202630", muted: "#707987",
      sidebar: "#ffffff", topbar: "#ffffff",
      radius: "11px", shadow: "0 3px 14px rgba(30,40,55,.045)"
    },
    glass: {
      bg: "#111722", panel: "rgba(31,39,52,.78)",
      panel2: "rgba(42,52,68,.72)", line: "rgba(190,205,225,.15)",
      text: "#edf1f7", muted: "#a7b0bf",
      sidebar: "rgba(22,29,41,.92)", topbar: "rgba(22,29,41,.90)",
      radius: "15px", shadow: "0 8px 26px rgba(0,0,0,.16)"
    },
    cyber: {
      bg: "#101518", panel: "#171f22", panel2: "#202a2d",
      line: "#344347", text: "#edf4f3", muted: "#9eafad",
      sidebar: "#131b1e", topbar: "#131b1e",
      radius: "5px", shadow: "0 3px 14px rgba(0,0,0,.16)"
    },
    luxury: {
      bg: "#171612", panel: "#211f1a", panel2: "#2a2721",
      line: "#403b30", text: "#f2eee5", muted: "#b4ac9d",
      sidebar: "#1b1915", topbar: "#1b1915",
      radius: "7px", shadow: "0 5px 18px rgba(0,0,0,.18)"
    },
    gradient: {
      bg: "#15141b", panel: "#201e27", panel2: "#292631",
      line: "#3a3644", text: "#f3f0f7", muted: "#aaa4b5",
      sidebar: "#19171f", topbar: "#19171f",
      radius: "13px", shadow: "0 4px 18px rgba(0,0,0,.15)"
    },
    mono: {
      bg: "#111111", panel: "#1c1c1c", panel2: "#272727",
      line: "#3a3a3a", text: "#f2f2f2", muted: "#a5a5a5",
      sidebar: "#151515", topbar: "#151515",
      radius: "5px", shadow: "none"
    },
    "soft-beige": {
      bg: "#f4f0e8", panel: "#fffdf8", panel2: "#eee8dc",
      line: "#ded5c7", text: "#302c26", muted: "#82796d",
      sidebar: "#fffdf8", topbar: "#fffdf8",
      radius: "13px", shadow: "0 4px 16px rgba(70,55,35,.06)"
    },
    "deep-navy": {
      bg: "#101827", panel: "#182438", panel2: "#223149",
      line: "#30415a", text: "#edf2fa", muted: "#a0aec2",
      sidebar: "#141f31", topbar: "#141f31",
      radius: "9px", shadow: "0 5px 18px rgba(0,0,0,.18)"
    },
    forest: {
      bg: "#101914", panel: "#19251e", panel2: "#233229",
      line: "#35483b", text: "#edf3ee", muted: "#a3b2a7",
      sidebar: "#141f18", topbar: "#141f18",
      radius: "10px", shadow: "0 5px 18px rgba(0,0,0,.16)"
    },
    burgundy: {
      bg: "#1b1217", panel: "#281b22", panel2: "#35252d",
      line: "#49333e", text: "#f5edf0", muted: "#bba9b0",
      sidebar: "#21171c", topbar: "#21171c",
      radius: "9px", shadow: "0 5px 18px rgba(0,0,0,.18)"
    },
    slate: {
      bg: "#181d24", panel: "#222a34", panel2: "#2c3642",
      line: "#3b4857", text: "#edf1f5", muted: "#a5b0bc",
      sidebar: "#1c242d", topbar: "#1c242d",
      radius: "8px", shadow: "0 4px 16px rgba(0,0,0,.16)"
    },
    rose: {
      bg: "#f7f0f2", panel: "#ffffff", panel2: "#f1e7eb",
      line: "#e5d6dd", text: "#30252b", muted: "#887780",
      sidebar: "#ffffff", topbar: "#ffffff",
      radius: "13px", shadow: "0 4px 16px rgba(90,45,65,.06)"
    },
    amber: {
      bg: "#191710", panel: "#242117", panel2: "#302c20",
      line: "#49412e", text: "#f5f0e3", muted: "#b7ad96",
      sidebar: "#1e1c14", topbar: "#1e1c14",
      radius: "8px", shadow: "0 5px 18px rgba(0,0,0,.18)"
    },
    ice: {
      bg: "#eef3f7", panel: "#ffffff", panel2: "#e5edf3",
      line: "#d3dfe8", text: "#253440", muted: "#718391",
      sidebar: "#ffffff", topbar: "#ffffff",
      radius: "12px", shadow: "0 4px 16px rgba(40,70,95,.05)"
    }    ,
    obsidian: {
      bg: "#08090c", panel: "#111318", panel2: "#1a1d24",
      line: "#292d36", text: "#f4f5f7", muted: "#969daa",
      sidebar: "#0c0e12", topbar: "#0c0e12",
      radius: "6px", shadow: "0 8px 25px rgba(0,0,0,.35)"
    },
    amoled: {
      bg: "#000000", panel: "#080808", panel2: "#121212",
      line: "#252525", text: "#ffffff", muted: "#999999",
      sidebar: "#000000", topbar: "#000000",
      radius: "4px", shadow: "none"
    },
    nordic: {
      bg: "#e9eff4", panel: "#f8fafc", panel2: "#dfe8ef",
      line: "#cbd8e2", text: "#263746", muted: "#718596",
      sidebar: "#dce6ee", topbar: "#f8fafc",
      radius: "10px", shadow: "0 5px 18px rgba(40,65,85,.08)"
    },
    sakura: {
      bg: "#21131d", panel: "#30202d", panel2: "#402b3b",
      line: "#604257", text: "#fff0f7", muted: "#c6a7b8",
      sidebar: "#291a25", topbar: "#291a25",
      radius: "18px", shadow: "0 8px 25px rgba(0,0,0,.2)"
    },
    aurora: {
      bg: "#0b1720", panel: "#12232c", panel2: "#1b343b",
      line: "#315052", text: "#e8fff8", muted: "#9bbdb5",
      sidebar: "#0d1d25", topbar: "#0d1d25",
      radius: "16px", shadow: "0 0 25px rgba(35,210,170,.08)"
    },
    carbon: {
      bg: "#17191b", panel: "#222528", panel2: "#2c3033",
      line: "#41464a", text: "#f1f3f4", muted: "#a2a8ac",
      sidebar: "#1b1e20", topbar: "#1b1e20",
      radius: "3px", shadow: "0 5px 15px rgba(0,0,0,.3)"
    },
    paper: {
      bg: "#eee9df", panel: "#faf7ef", panel2: "#e7e0d3",
      line: "#d2c8b7", text: "#302c25", muted: "#817969",
      sidebar: "#e5ddcf", topbar: "#faf7ef",
      radius: "2px", shadow: "0 3px 12px rgba(65,50,30,.08)"
    },
    retro: {
      bg: "#201b17", panel: "#302820", panel2: "#40352a",
      line: "#62503b", text: "#f7e8c9", muted: "#c0aa83",
      sidebar: "#282119", topbar: "#282119",
      radius: "2px", shadow: "4px 4px 0 rgba(0,0,0,.22)"
    },
    material: {
      bg: "#171923", panel: "#242735", panel2: "#303446",
      line: "#454a60", text: "#f1f0f8", muted: "#a7a9bd",
      sidebar: "#1e2130", topbar: "#242735",
      radius: "16px", shadow: "0 5px 18px rgba(0,0,0,.22)"
    },
    industrial: {
      bg: "#202326", panel: "#2b3034", panel2: "#383f44",
      line: "#515b61", text: "#f1f3f4", muted: "#aab2b6",
      sidebar: "#252a2e", topbar: "#252a2e",
      radius: "4px", shadow: "0 5px 14px rgba(0,0,0,.25)"
    },
    holographic: {
      bg: "#10101e", panel: "#1c1b31", panel2: "#292541",
      line: "#51466e", text: "#f6f0ff", muted: "#b9afd1",
      sidebar: "#17152a", topbar: "#17152a",
      radius: "18px", shadow: "0 0 22px rgba(150,90,255,.13)"
    },
    neumorphism: {
      bg: "#252a33", panel: "#303641", panel2: "#363d49",
      line: "#424b59", text: "#edf1f7", muted: "#aab4c3",
      sidebar: "#2c323c", topbar: "#2c323c",
      radius: "20px", shadow: "7px 7px 16px rgba(0,0,0,.25), -5px -5px 14px rgba(255,255,255,.035)"
    }
  };
  const appUi = uiPresets[prefs.appUi] ? prefs.appUi : "midnight";
  const ui = uiPresets[appUi];

  document.documentElement.dataset.appUi = appUi;

  rootStyle.setProperty("--bg", ui.bg);
  rootStyle.setProperty("--panel", ui.panel);
  rootStyle.setProperty("--panel2", ui.panel2);
  rootStyle.setProperty("--line", ui.line);
  rootStyle.setProperty("--text", ui.text);
  rootStyle.setProperty("--muted", ui.muted);
  rootStyle.setProperty("--ui-sidebar", ui.sidebar);
  rootStyle.setProperty("--ui-topbar", ui.topbar);
  rootStyle.setProperty("--ui-radius", ui.radius);
  rootStyle.setProperty("--ui-shadow", ui.shadow);
  rootStyle.setProperty("--ui-accent", colors[0]);
  rootStyle.setProperty("--ui-accent2", colors[1]);
  rootStyle.setProperty("--ui-accent-soft", "color-mix(in srgb, " + colors[0] + " 15%, transparent)");
  rootStyle.setProperty("--ui-accent-border", "color-mix(in srgb, " + colors[0] + " 42%, " + ui.line + ")");
  rootStyle.setProperty("--ui-track", "color-mix(in srgb, " + ui.text + " 10%, " + ui.panel2 + ")");
  rootStyle.setProperty("color-scheme", ["light", "soft-beige", "rose", "ice", "nordic", "paper"].includes(appUi) ? "light" : "dark");

  rootStyle.setProperty("--purple", colors[0]);
  rootStyle.setProperty("--pink", colors[1]);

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
  .workout-timer-panel{
    display:flex;justify-content:space-between;align-items:center;
    gap:16px;margin-top:14px;padding:18px 20px;
    background:linear-gradient(120deg,#1d142b,#17111f);
    border:1px solid #49315f;border-radius:12px;
  }
  .workout-timer-panel strong{
    display:block;margin-top:7px;font:600 30px 'Space Grotesk';
    letter-spacing:2px;color:#e3b5ff;font-variant-numeric:tabular-nums;
  }
  .timer-status{color:#c69aff;font-size:10px;font-weight:700;letter-spacing:1px}  .workout-toolbar{display:flex;justify-content:space-between;align-items:center;gap:20px}.workout-toolbar h2{margin:8px 0}.toolbar-actions{display:flex;gap:7px;flex-wrap:wrap}
  .progress-panel{margin:18px 0 22px}.progress-label{display:flex;justify-content:space-between;font-size:10px;color:var(--muted);margin-bottom:9px}
  .progress-label b{color:#d99aff}.exercise-stack{display:grid;gap:13px}.exercise-card{background:var(--panel);border:1px solid var(--line);border-radius:11px;padding:18px;transition:transform .2s cubic-bezier(.2,.8,.2,1),border-color .15s,opacity .15s}.exercise-card[draggable="true"]{cursor:default}.exercise-card.dragging{opacity:.45}.exercise-drop-placeholder{box-sizing:border-box;min-height:82px;border:2px dashed var(--ui-accent,#a855f7);border-radius:12px;background:linear-gradient(110deg,rgba(168,85,247,.16),rgba(168,85,247,.06));display:flex;flex-direction:column;justify-content:center;align-items:center;gap:4px;text-align:center;padding:10px;animation:exerciseDropPulse 1s ease-in-out infinite alternate;transition:height .18s,background .18s,border-color .18s}.exercise-drop-placeholder strong{font-size:13px;color:var(--text)}.exercise-drop-placeholder small{font-size:10px;color:var(--muted)}.drop-placeholder-kicker{font-size:9px;letter-spacing:1.6px;font-weight:800;color:var(--ui-accent,#c084fc)}.exercise-drag-ghost{position:fixed;z-index:100000;pointer-events:none;opacity:.94;transform:translate(-50%,-50%) scale(.97) rotate(1deg);border:1px solid var(--ui-accent,#a855f7)!important;box-shadow:0 22px 65px rgba(0,0,0,.6),0 0 28px rgba(168,85,247,.25);animation:exerciseGhostFloat .55s ease-in-out infinite alternate}.exercise-drag-ghost .exercise-actions{opacity:.45}.exercise-drag-handle{display:inline-flex;align-items:center;justify-content:center;flex:0 0 32px;width:32px;height:38px;color:var(--muted);font-size:23px;cursor:grab;user-select:none;-webkit-user-select:none;touch-action:none;pointer-events:auto}.exercise-drag-handle:active{cursor:grabbing}@keyframes exerciseDropPulse{from{box-shadow:0 0 0 rgba(168,85,247,0);border-color:rgba(168,85,247,.55)}to{box-shadow:0 0 24px rgba(168,85,247,.2);border-color:rgba(192,132,252,1)}}@keyframes exerciseGhostFloat{from{filter:brightness(1)}to{filter:brightness(1.12)}}
  .exercise-title{display:flex;align-items:center;gap:12px}.exercise-title h3{font-size:14px;margin:0 0 5px}.exercise-title small{color:var(--muted);font-size:11px}
  .sets-table{margin-top:17px}.set-head,.set-row{display:grid;grid-template-columns:.5fr 1fr 1fr .6fr;align-items:center;text-align:center;gap:10px;padding:9px}
  .set-head{color:var(--muted);font-size:9px;letter-spacing:1px;border-bottom:1px solid var(--line)}
  .set-row{font-size:12px;border-bottom:1px solid #282230}.set-row input[type=number]{justify-self:center;width:75px;max-width:100%;background:#0e0b15;border:1px solid var(--line);border-radius:6px;color:white;padding:7px;text-align:center}
  input[type=checkbox]{justify-self:center;accent-color:#a855f7;width:16px;height:16px}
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

  /* REPQORA UNIFIED APP UI SYSTEM */

  html[data-app-ui] {
    --ui-accent: var(--purple);
    --ui-accent2: var(--pink);
    --ui-accent-soft: color-mix(in srgb, var(--ui-accent) 11%, transparent);
    --ui-accent-border: color-mix(in srgb, var(--ui-accent) 35%, var(--line));
    --ui-track: color-mix(in srgb, var(--text) 10%, var(--panel2));
    --ui-surface: var(--panel);
    --ui-surface-raised: var(--panel2);
  }

  html[data-app-ui] body,
  html[data-app-ui] .app-shell,
  html[data-app-ui] .main-area,
  html[data-app-ui] .main-content {
    background: var(--bg) !important;
    color: var(--text) !important;
  }

  html[data-app-ui] .sidebar,
  html[data-app-ui] .topbar {
    background: var(--ui-sidebar) !important;
    color: var(--text) !important;
    border-color: var(--line) !important;
  }

  html[data-app-ui] .topbar {
    background: var(--ui-topbar) !important;
  }

  html[data-app-ui] .panel,
  html[data-app-ui] .stat-card,
  html[data-app-ui] .day-card,
  html[data-app-ui] .achievement-card,
  html[data-app-ui] .exercise-card,
  html[data-app-ui] .library-item,
  html[data-app-ui] .settings-panel,
  html[data-app-ui] .workout-timer-panel,
  html[data-app-ui] .welcome-panel,
  html[data-app-ui] .notes-panel,
  html[data-app-ui] .progress-panel,
  html[data-app-ui] .custom-exercise,
  html[data-app-ui] .repqora-dialog,
  html[data-app-ui] .repqora-search-modal,
  html[data-app-ui] .modal {
    background: var(--panel) !important;
    color: var(--text) !important;
    border: 1px solid var(--line) !important;
    border-radius: var(--ui-radius) !important;
    box-shadow: var(--ui-shadow);
  }

  html[data-app-ui] .panel h1,
  html[data-app-ui] .panel h2,
  html[data-app-ui] .panel h3,
  html[data-app-ui] .page-heading h1,
  html[data-app-ui] .stat-card strong,
  html[data-app-ui] .modal h1,
  html[data-app-ui] .modal h2,
  html[data-app-ui] .modal h3 {
    color: var(--text) !important;
  }

  html[data-app-ui] .muted,
  html[data-app-ui] .setting-label,
  html[data-app-ui] .nav-label,
  html[data-app-ui] .sidebar-bottom,
  html[data-app-ui] .topbar-label,
  html[data-app-ui] .day-card-bottom small,
  html[data-app-ui] .exercise-title small,
  html[data-app-ui] .notes-panel label,
  html[data-app-ui] .progress-label,
  html[data-app-ui] .library-tools span,
  html[data-app-ui] .library-equipment,
  html[data-app-ui] .modal p,
  html[data-app-ui] .modal li {
    color: var(--muted) !important;
  }

  html[data-app-ui] .brand span,
  html[data-app-ui] .repqora-credit,
  html[data-app-ui] .eyebrow,
  html[data-app-ui] .empty-icon,
  html[data-app-ui] .text-btn,
  html[data-app-ui] .progress-label b,
  html[data-app-ui] .timer-status,
  html[data-app-ui] .welcome-panel h2 span {
    color: var(--ui-accent) !important;
  }

  html[data-app-ui] .nav-link {
    color: var(--muted) !important;
    background: transparent !important;
    border-radius: var(--ui-radius) !important;
    box-shadow: none !important;
    transition: background .18s ease, color .18s ease;
  }

  html[data-app-ui] .nav-link:hover,
  html[data-app-ui] .nav-link.active {
    background: var(--ui-accent-soft) !important;
    color: var(--ui-accent) !important;
    box-shadow: inset 3px 0 0 var(--ui-accent) !important;
  }

  html[data-app-ui] .nav-icon {
    color: inherit !important;
    filter: none !important;
  }

  html[data-app-ui] .welcome-panel,
  html[data-app-ui] .workout-timer-panel {
    background: var(--panel) !important;
    border-color: var(--line) !important;
  }

  html[data-app-ui] .welcome-mark {
    color: var(--muted) !important;
    opacity: .10;
  }

  html[data-app-ui] .welcome-mark span {
    color: var(--ui-accent) !important;
  }

  html[data-app-ui] .day-number,
  html[data-app-ui] .exercise-index,
  html[data-app-ui] .exercise-detail-meta span,
  html[data-app-ui] .achievement-icon {
    background: var(--panel2) !important;
    color: var(--muted) !important;
    border: 1px solid var(--line) !important;
    box-shadow: none !important;
  }


  /* Preserve the account profile photo across all app themes */
  html[data-app-ui] .topbar-right .avatar {
    background-color: var(--panel2) !important;
    background-repeat: no-repeat !important;
    background-size: cover !important;
    background-position: center !important;
    color: var(--muted);
    border: 1px solid var(--line);
    overflow: hidden;
  }

  html[data-app-ui] .topbar-right .avatar.rq-has-photo {
    background-color: transparent !important;
    border: 2px solid var(--ui-accent) !important;
  }
  html[data-app-ui] .set-row,
  html[data-app-ui] .set-head,
  html[data-app-ui] .schedule-row,
  html[data-app-ui] .activity-row,
  html[data-app-ui] .day-row {
    border-color: var(--line) !important;
    color: var(--text);
  }

  html[data-app-ui] .mini-progress,
  html[data-app-ui] .progress-track {
    background: var(--ui-track) !important;
  }

  html[data-app-ui] .mini-progress span,
  html[data-app-ui] .progress-track span {
    background: var(--ui-accent) !important;
    border-radius: 20px;
  }

  html[data-app-ui] button,
  html[data-app-ui] .btn {
    border-radius: var(--ui-radius);
  }

  html[data-app-ui] .btn-primary {
    background: var(--ui-accent) !important;
    border-color: var(--ui-accent) !important;
    color: #ffffff !important;
  }

  html[data-app-ui] .btn:not(.btn-primary):not(.btn-success) {
    background: var(--panel2) !important;
    color: var(--text) !important;
    border-color: var(--line) !important;
  }

  html[data-app-ui] .btn-quiet,
  html[data-app-ui] .icon-btn,
  html[data-app-ui] .text-btn {
    background: transparent !important;
  }

  html[data-app-ui] .btn-success {
    background: #17452e !important;
    border-color: #246c47 !important;
    color: #b7f5ce !important;
  }

  html[data-app-ui] input:not([type="checkbox"]):not([type="radio"]),
  html[data-app-ui] select,
  html[data-app-ui] textarea,
  html[data-app-ui] .search-input,
  html[data-app-ui] .setting-control,
  html[data-app-ui] #repqora-global-search {
    background: var(--panel2) !important;
    color: var(--text) !important;
    border: 1px solid var(--line) !important;
    border-radius: var(--ui-radius) !important;
  }

  html[data-app-ui] input::placeholder,
  html[data-app-ui] textarea::placeholder {
    color: var(--muted) !important;
    opacity: .8;
  }

  html[data-app-ui] input[type="checkbox"],
  html[data-app-ui] input[type="radio"] {
    accent-color: var(--ui-accent) !important;
  }

  html[data-app-ui] input:focus,
  html[data-app-ui] select:focus,
  html[data-app-ui] textarea:focus,
  html[data-app-ui] #repqora-global-search:focus {
    border-color: var(--ui-accent) !important;
    box-shadow: 0 0 0 3px var(--ui-accent-soft) !important;
    outline: none;
  }

  html[data-app-ui] .library-item:hover {
    background: var(--panel2) !important;
    border-color: var(--ui-accent-border) !important;
  }

  html[data-app-ui] .achievement-card.unlocked {
    border-color: var(--ui-accent-border) !important;
  }

  html[data-app-ui] .status {
    background: var(--panel2) !important;
    color: var(--muted) !important;
  }

  html[data-app-ui] .status.completed {
    background: rgba(46,160,100,.14) !important;
    color: #55c98b !important;
  }

  html[data-app-ui] .status.skipped {
    background: rgba(210,145,65,.14) !important;
    color: #d9a45f !important;
  }

  html[data-app-ui] .modal-close {
    color: var(--text) !important;
  }

  html[data-app-ui] .toast {
    background: var(--panel2) !important;
    color: var(--text) !important;
    border: 1px solid var(--line) !important;
  }

  html[data-app-ui] .repqora-search-result,
  html[data-app-ui] .repqora-search-hint,
  html[data-app-ui] .repqora-search-footer {
    color: var(--muted) !important;
    border-color: var(--line) !important;
  }

  html[data-app-ui] .repqora-search-result:hover {
    background: var(--panel2) !important;
  }

  html[data-app-ui] .repqora-danger-btn {
    background: #9e3450 !important;
    border-color: #b94a65 !important;
    color: white !important;
  }

  html[data-app-ui="light"] {
    color-scheme: light;
  }

  html[data-app-ui="light"] .status.completed {
    background: #e0f3e8 !important;
    color: #17633c !important;
  }

  html[data-app-ui="light"] .status.skipped {
    background: #fff0d9 !important;
    color: #805016 !important;
  }

  html[data-app-ui="glass"] .panel,
  html[data-app-ui="glass"] .stat-card,
  html[data-app-ui="glass"] .day-card,
  html[data-app-ui="glass"] .achievement-card,
  html[data-app-ui="glass"] .exercise-card,
  html[data-app-ui="glass"] .library-item,
  html[data-app-ui="glass"] .settings-panel,
  html[data-app-ui="glass"] .modal,
  html[data-app-ui="glass"] .sidebar,
  html[data-app-ui="glass"] .topbar {
    backdrop-filter: blur(16px) saturate(125%);
    -webkit-backdrop-filter: blur(16px) saturate(125%);
  }

  html[data-app-ui="cyber"] .panel,
  html[data-app-ui="cyber"] .stat-card,
  html[data-app-ui="cyber"] .day-card,
  html[data-app-ui="cyber"] .exercise-card {
    border-radius: 5px !important;
  }

  html[data-app-ui="luxury"] .panel,
  html[data-app-ui="luxury"] .stat-card,
  html[data-app-ui="luxury"] .day-card {
    box-shadow: 0 8px 24px rgba(0,0,0,.20);
  }

  html[data-app-ui="gradient"] .btn-primary {
    background: linear-gradient(110deg, var(--ui-accent), var(--ui-accent2)) !important;
  }

  html[data-app-ui="gradient"] .mini-progress span,
  html[data-app-ui="gradient"] .progress-track span {
    background: linear-gradient(90deg, var(--ui-accent), var(--ui-accent2)) !important;
  }

  html[data-app-ui="mono"] .btn-primary {
    background: #666666 !important;
    border-color: #888888 !important;
  }

  html[data-app-ui="mono"] .nav-link.active,
  html[data-app-ui="mono"] .nav-link:hover {
    background: #303030 !important;
    color: #ffffff !important;
    box-shadow: inset 3px 0 0 #ffffff !important;
  }

  html[data-app-ui="mono"] .eyebrow,
  html[data-app-ui="mono"] .text-btn,
  html[data-app-ui="mono"] .icon-btn,
  html[data-app-ui="mono"] .timer-status {
    color: var(--text) !important;
  }

  html[data-app-ui="mono"] .mini-progress span,
  html[data-app-ui="mono"] .progress-track span {
    background: #bdbdbd !important;
  }

  @media(max-width:650px) {
    html[data-app-ui] .sidebar {
      background: var(--ui-sidebar) !important;
    }

    html[data-app-ui] .topbar {
      background: var(--ui-topbar) !important;
    }
  }


  /* REPQORA DYNAMIC THEME COMPLETION */

  html[data-app-ui] .library-muscle,
  html[data-app-ui] .library-item strong,
  html[data-app-ui] .exercise-title strong,
  html[data-app-ui] .exercise-name {
    color: var(--ui-accent) !important;
  }

  html[data-app-ui] .workout-timer-panel #workout-elapsed {
    color: var(--ui-accent) !important;
  }

  html[data-app-ui] .timer-status {
    color: var(--ui-accent) !important;
  }

  html[data-app-ui] .achievement-card.unlocked span,
  html[data-app-ui] .achievement-card.unlocked .achievement-icon {
    color: var(--ui-accent) !important;
  }

  html[data-app-ui] .achievement-card.unlocked {
    border-color: var(--ui-accent-border) !important;
  }

  html[data-app-ui] .stat-card i,
  html[data-app-ui] .stat-card span,
  html[data-app-ui] .app-credit,
  html[data-app-ui] .repqora-credit {
    color: var(--ui-accent) !important;
  }

  html[data-app-ui] .library-item:hover .library-muscle,
  html[data-app-ui] .library-item:hover strong {
    color: var(--ui-accent2) !important;
  }

  html[data-app-ui="soft-beige"],
  html[data-app-ui="rose"],
  html[data-app-ui="ice"] {
    color-scheme: light;
  }

  html[data-app-ui="soft-beige"] .sidebar,
  html[data-app-ui="rose"] .sidebar,
  html[data-app-ui="ice"] .sidebar,
  html[data-app-ui="soft-beige"] .topbar,
  html[data-app-ui="rose"] .topbar,
  html[data-app-ui="ice"] .topbar {
    background: var(--ui-sidebar) !important;
  }


  /* EXERCISE LIBRARY - KEEP EXERCISE NAMES WHITE */

  html[data-app-ui] .library-item strong,
  html[data-app-ui] .library-item strong:hover {
    color: #ffffff !important;
  }

  html[data-app-ui] .library-item .library-muscle {
    color: var(--ui-accent) !important;
  }

  /* REPQORA PREMIUM SEARCHABLE PICKERS */

  html[data-app-ui] .repqora-picker {
    position: relative;
    width: 100%;
    margin: 8px 0 20px;
    z-index: 20;
  }

  html[data-app-ui] .repqora-picker.open {
    z-index: 100;
  }

  html[data-app-ui] .repqora-picker-trigger {
    width: 100%;
    min-height: 54px;
    display: flex;
    align-items: center;
    justify-content: space-between;
    gap: 12px;
    padding: 0 16px;
    color: var(--text) !important;
    background: var(--panel2) !important;
    border: 1px solid var(--line) !important;
    border-radius: 13px !important;
    cursor: pointer;
    text-align: left;
    transition: border-color .2s, box-shadow .2s, transform .2s;
  }

  html[data-app-ui] .repqora-picker-trigger:hover,
  html[data-app-ui] .repqora-picker.open .repqora-picker-trigger {
    border-color: var(--ui-accent) !important;
    box-shadow: 0 0 0 3px var(--ui-accent-soft);
  }

  html[data-app-ui] .repqora-picker-current {
    display: flex;
    align-items: center;
    gap: 12px;
    min-width: 0;
  }

  html[data-app-ui] .repqora-picker-selected {
    font-weight: 650;
    overflow: hidden;
    text-overflow: ellipsis;
    white-space: nowrap;
  }

  html[data-app-ui] .repqora-picker-swatch {
    width: 17px;
    height: 17px;
    flex: 0 0 17px;
    border-radius: 6px;
    background: var(--picker-color);
    border: 1px solid rgba(255,255,255,.25);
    box-shadow: 0 0 12px color-mix(in srgb, var(--picker-color), transparent 65%);
  }

  html[data-app-ui] .repqora-picker-chevron {
    color: var(--muted);
    font-size: 20px;
    transition: transform .2s;
  }

  html[data-app-ui] .repqora-picker.open .repqora-picker-chevron {
    transform: rotate(180deg);
  }

  html[data-app-ui] .repqora-picker-menu {
    position: absolute;
    top: calc(100% + 9px);
    left: 0;
    right: 0;
    max-height: 340px;
    overflow: hidden;
    display: flex;
    flex-direction: column;
    padding: 9px;
    background: var(--panel) !important;
    border: 1px solid var(--ui-accent-border) !important;
    border-radius: 15px;
    box-shadow: 0 18px 50px rgba(0,0,0,.38);
    animation: repqoraPickerIn .16s ease-out;
  }

  html[data-app-ui] .repqora-picker-menu[hidden] {
    display: none !important;
  }

  @keyframes repqoraPickerIn {
    from { opacity: 0; transform: translateY(-6px); }
    to { opacity: 1; transform: translateY(0); }
  }

  html[data-app-ui] .repqora-picker-search-wrap {
    display: flex;
    align-items: center;
    gap: 10px;
    padding: 0 12px;
    min-height: 43px;
    background: var(--panel2);
    border: 1px solid var(--line);
    border-radius: 10px;
    color: var(--muted);
    margin-bottom: 8px;
  }

  html[data-app-ui] .repqora-picker-search {
    width: 100%;
    min-width: 0;
    border: 0 !important;
    outline: 0 !important;
    box-shadow: none !important;
    background: transparent !important;
    color: var(--text) !important;
    font: inherit;
  }

  html[data-app-ui] .repqora-picker-options {
    overflow-y: auto;
    overscroll-behavior: contain;
  }

  html[data-app-ui] .repqora-picker-option {
    width: 100%;
    min-height: 43px;
    display: flex;
    align-items: center;
    gap: 11px;
    padding: 8px 11px;
    border: 0 !important;
    border-radius: 9px;
    background: transparent !important;
    color: var(--text) !important;
    text-align: left;
    cursor: pointer;
    transition: background .15s, color .15s;
  }

  html[data-app-ui] .repqora-picker-option:hover {
    background: var(--ui-accent-soft) !important;
  }

  html[data-app-ui] .repqora-picker-option.selected {
    background: var(--ui-accent-soft) !important;
    color: var(--ui-accent) !important;
    font-weight: 700;
  }

  html[data-app-ui] .repqora-picker-check {
    margin-left: auto;
    color: var(--ui-accent);
    font-weight: 800;
  }

  html[data-app-ui] .repqora-picker-option[hidden] {
    display: none !important;
  }


  /* GLASS UI - DROPDOWN ALWAYS ABOVE OTHER PANELS */

  html[data-app-ui="glass"] .settings-grid {
    overflow: visible !important;
    isolation: auto !important;
  }

  html[data-app-ui="glass"] .settings-panel {
    overflow: visible !important;
    position: relative !important;
  }

  html[data-app-ui="glass"] .settings-panel:has(.repqora-picker.open) {
    z-index: 9999 !important;
  }

  html[data-app-ui="glass"] .repqora-picker {
    position: relative !important;
    z-index: 10000 !important;
  }

  html[data-app-ui="glass"] .repqora-picker.open {
    z-index: 100000 !important;
  }

  html[data-app-ui="glass"] .repqora-picker-menu {
    position: absolute !important;
    z-index: 100001 !important;
    isolation: isolate !important;
    overflow: hidden !important;
    background: var(--panel) !important;
    backdrop-filter: blur(22px) saturate(150%) !important;
    -webkit-backdrop-filter: blur(22px) saturate(150%) !important;
    border: 1px solid var(--ui-accent-border) !important;
    box-shadow: 0 22px 65px rgba(0,0,0,.55) !important;
  }

  html[data-app-ui="glass"] .repqora-picker-options {
    position: relative !important;
    z-index: 1 !important;
    overflow-y: auto !important;
  }

  /* END REPQORA DYNAMIC THEME COMPLETION */
  /* END REPQORA COMPLETE APP UI SYSTEM V2 */


/* ==================================================
   REPQORA DEVICE EXPERIENCE
   Auto / Desktop / Mobile
================================================== */

/* MOBILE MODE */

html[data-device-mode="mobile"] body {
  overflow-x: hidden;
  min-width: 0;
}

html[data-device-mode="mobile"] .app-shell {
  display: block !important;
  min-height: 100vh;
  min-height: 100dvh;
  padding-bottom: calc(76px + env(safe-area-inset-bottom));
}

html[data-device-mode="mobile"] .sidebar {
  position: fixed !important;
  z-index: 1000;
  left: 0;
  right: 0;
  bottom: 0;
  top: auto;
  width: 100%;
  min-height: 0 !important;
  height: auto;
  padding: 7px 7px calc(7px + env(safe-area-inset-bottom)) !important;
  display: block !important;
  border-right: 0 !important;
  border-top: 1px solid var(--line);
  background: var(--ui-sidebar, var(--panel)) !important;
}

html[data-device-mode="mobile"] .sidebar .brand,
html[data-device-mode="mobile"] .sidebar .nav-label,
html[data-device-mode="mobile"] .sidebar .sidebar-bottom {
  display: none !important;
}

html[data-device-mode="mobile"] .sidebar nav {
  display: flex !important;
  flex-direction: row;
  align-items: stretch;
  justify-content: flex-start;
  gap: 3px;
  width: 100%;
  overflow-x: auto;
  overflow-y: hidden;
  scrollbar-width: none;
  -webkit-overflow-scrolling: touch;
}

html[data-device-mode="mobile"] .sidebar nav::-webkit-scrollbar {
  display: none;
}

html[data-device-mode="mobile"] .sidebar .nav-link {
  display: flex !important;
  flex: 0 0 auto;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  gap: 4px;
  width: auto !important;
  min-width: 62px;
  min-height: 55px;
  padding: 6px 7px !important;
  margin: 0 !important;
  border-radius: 9px;
  font-size: 10px !important;
  line-height: 1.2;
  text-align: center;
  white-space: nowrap;
}

html[data-device-mode="mobile"] .sidebar .nav-icon {
  width: 21px;
  height: 21px;
  flex: 0 0 21px;
}

html[data-device-mode="mobile"] .main-area {
  min-width: 0;
  width: 100%;
}

html[data-device-mode="mobile"] .topbar {
  position: sticky;
  top: 0;
  z-index: 50;
  height: 60px !important;
  padding: 0 14px !important;
}

html[data-device-mode="mobile"] .topbar-label {
  font-size: 10px;
  letter-spacing: .5px;
}

html[data-device-mode="mobile"] .topbar-right {
  gap: 8px;
}

html[data-device-mode="mobile"] .search-trigger {
  padding: 8px 10px;
  font-size: 12px;
}

html[data-device-mode="mobile"] .main-content {
  width: 100%;
  max-width: none !important;
  margin: 0;
  padding: 20px 13px calc(30px + env(safe-area-inset-bottom)) !important;
}

html[data-device-mode="mobile"] .page-heading {
  align-items: flex-start;
  flex-direction: column;
  gap: 10px;
  margin-bottom: 20px;
}

html[data-device-mode="mobile"] .page-heading h1 {
  font-size: clamp(23px, 7vw, 29px);
  line-height: 1.2;
}

html[data-device-mode="mobile"] .welcome-panel {
  padding: 21px 17px;
  min-height: 145px;
}

html[data-device-mode="mobile"] .welcome-panel h2 {
  font-size: 23px;
}

html[data-device-mode="mobile"] .welcome-mark {
  font-size: 58px;
}

html[data-device-mode="mobile"] .stats-grid {
  grid-template-columns: repeat(2, minmax(0, 1fr)) !important;
  gap: 9px;
}

html[data-device-mode="mobile"] .stat-card {
  min-width: 0;
  padding: 13px 11px;
}

html[data-device-mode="mobile"] .stat-card strong {
  font-size: 23px;
}

html[data-device-mode="mobile"] .content-grid {
  grid-template-columns: minmax(0, 1fr) !important;
  gap: 10px;
}

html[data-device-mode="mobile"] .settings-grid {
  grid-template-columns: minmax(0, 1fr) !important;
  gap: 12px;
}

html[data-device-mode="mobile"] .panel {
  min-width: 0;
  padding: 17px 14px;
  margin-bottom: 12px;
}

html[data-device-mode="mobile"] .panel h2 {
  font-size: 17px;
}

html[data-device-mode="mobile"] .library-grid {
  grid-template-columns: repeat(2, minmax(0, 1fr)) !important;
  gap: 9px;
}

html[data-device-mode="mobile"] input,
html[data-device-mode="mobile"] select,
html[data-device-mode="mobile"] textarea {
  max-width: 100%;
  min-width: 0;
}

html[data-device-mode="mobile"] .setting-control {
  width: 100%;
  min-height: 44px;
}

html[data-device-mode="mobile"] button {
  touch-action: manipulation;
}

html[data-device-mode="mobile"] .btn-primary,
html[data-device-mode="mobile"] .btn-secondary,
html[data-device-mode="mobile"] .btn-quiet {
  min-height: 42px;
}

html[data-device-mode="mobile"] .day-grid,
html[data-device-mode="mobile"] .achievement-grid {
  grid-template-columns: minmax(0, 1fr) !important;
}

html[data-device-mode="mobile"] .workout-toolbar {
  align-items: stretch;
  flex-direction: column;
  gap: 10px;
}

html[data-device-mode="mobile"] .toolbar-actions {
  width: 100%;
  flex-wrap: wrap;
}

html[data-device-mode="mobile"] .inline-form {
  flex-wrap: wrap;
}

html[data-device-mode="mobile"] .modal,
html[data-device-mode="mobile"] .repqora-dialog,
html[data-device-mode="mobile"] .repqora-search-modal {
  max-width: calc(100vw - 20px);
  max-height: calc(100dvh - 30px);
  overflow-y: auto;
}

html[data-device-mode="mobile"] .set-head,
html[data-device-mode="mobile"] .set-row {
  gap: 5px;
  font-size: 10px;
}

/* VERY SMALL PHONES */

@media (max-width: 380px) {
  html[data-device-mode="mobile"] .main-content {
    padding-left: 10px !important;
    padding-right: 10px !important;
  }

  html[data-device-mode="mobile"] .library-grid {
    grid-template-columns: minmax(0, 1fr) !important;
  }

  html[data-device-mode="mobile"] .sidebar .nav-link {
    min-width: 57px;
    font-size: 9px !important;
  }

  html[data-device-mode="mobile"] .stat-card strong {
    font-size: 20px;
  }
}

/* DESKTOP MODE OVERRIDES */

html[data-device-mode="desktop"] body {
  overflow-x: auto;
}

html[data-device-mode="desktop"] .app-shell {
  display: grid !important;
  grid-template-columns: 250px minmax(0, 1fr) !important;
  min-height: 100vh;
  padding-bottom: 0;
}

html[data-device-mode="desktop"] .sidebar {
  position: relative !important;
  inset: auto !important;
  width: auto !important;
  min-height: 100vh !important;
  height: auto;
  padding: 28px 17px !important;
  display: flex !important;
  flex-direction: column;
  border-top: 0 !important;
  border-right: 1px solid var(--line) !important;
}

html[data-device-mode="desktop"] .sidebar .brand,
html[data-device-mode="desktop"] .sidebar .sidebar-bottom {
  display: block !important;
}

html[data-device-mode="desktop"] .sidebar .nav-label {
  display: block !important;
}

html[data-device-mode="desktop"] .sidebar nav {
  display: block !important;
  overflow: visible;
}

html[data-device-mode="desktop"] .sidebar .nav-link {
  display: flex !important;
  flex-direction: row;
  justify-content: flex-start;
  align-items: center;
  width: 100% !important;
  min-height: 0;
  padding: 12px !important;
  margin: 2px 0 !important;
  font-size: 13px !important;
  text-align: left;
}

html[data-device-mode="desktop"] .main-area {
  min-width: 0;
}

html[data-device-mode="desktop"] .main-content {
  max-width: 1500px;
  margin: auto;
  padding: 34px 38px 70px;
}

/* TABLET ADAPTATION */

@media (min-width: 761px) and (max-width: 1100px) {
  html[data-device-mode="desktop"] .app-shell {
    grid-template-columns: 200px minmax(0, 1fr) !important;
  }

  html[data-device-mode="desktop"] .main-content {
    padding: 25px 20px 60px;
  }

  html[data-device-mode="desktop"] .stats-grid {
    grid-template-columns: repeat(2, minmax(0, 1fr));
  }

  html[data-device-mode="desktop"] .content-grid {
    grid-template-columns: minmax(0, 1fr);
  }
}


/* REPQORA — Unified Active Workout Action Buttons */
html .workout-day-actions {
  display: flex;
  align-items: center;
  flex-wrap: wrap;
  gap: 10px;
}

html .workout-day-actions .btn {
  min-height: 43px;
  padding: 11px 17px;
  border-radius: 12px !important;
  font-size: 12px;
  font-weight: 750;
  letter-spacing: .15px;
  line-height: 1.15;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  gap: 7px;
  white-space: nowrap;
  border: 1px solid transparent !important;
  box-shadow: 0 5px 15px rgba(0,0,0,.16);
  transition:
    transform .18s ease,
    background .18s ease,
    border-color .18s ease,
    box-shadow .18s ease,
    filter .18s ease;
}

html .workout-day-actions .btn:hover {
  transform: translateY(-2px);
  filter: brightness(1.12);
  box-shadow: 0 8px 22px rgba(0,0,0,.25);
}

html .workout-day-actions .btn:active {
  transform: translateY(0) scale(.97);
}

html .workout-day-actions .day-action-add,
html .workout-day-actions .day-action-start {
  color: #fff !important;
  background: linear-gradient(135deg,#8738d4 0%,#a855f7 55%,#c084fc 100%) !important;
  border-color: #bd82f7 !important;
  box-shadow: 0 5px 18px rgba(168,85,247,.25);
}

html .workout-day-actions .day-action-start {
  background: linear-gradient(135deg,#7029c5 0%,#9333ea 50%,#b66af2 100%) !important;
}

html .workout-day-actions .day-action-edit,
html .workout-day-actions .day-action-skip,
html .workout-day-actions .day-action-reset {
  color: #e9d9ff !important;
  background: linear-gradient(135deg,#24172f 0%,#34203f 100%) !important;
  border-color: #604276 !important;
  box-shadow: inset 0 1px rgba(255,255,255,.045), 0 5px 15px rgba(0,0,0,.17);
}

html .workout-day-actions .day-action-done {
  color: #eafff2 !important;
  background: linear-gradient(135deg,#176b43 0%,#15945b 55%,#20ad70 100%) !important;
  border-color: #39c98a !important;
  box-shadow: 0 5px 18px rgba(32,173,112,.2);
}

html .workout-day-actions .day-action-add:hover,
html .workout-day-actions .day-action-start:hover {
  box-shadow: 0 8px 24px rgba(168,85,247,.34);
}

html .workout-day-actions .day-action-done:hover {
  box-shadow: 0 8px 24px rgba(32,173,112,.3);
}

html .workout-day-actions .btn:focus-visible {
  outline: 2px solid #d8b4fe;
  outline-offset: 3px;
}

@media (min-width: 761px) {
  html .workout-day-actions {
    justify-content: flex-end;
  }
}

@media (max-width: 760px) {
  html .workout-day-actions {
    display: grid !important;
    grid-template-columns: repeat(2,minmax(0,1fr));
    gap: 9px;
    width: 100%;
  }

  html .workout-day-actions .btn {
    width: 100%;
    min-width: 0;
    min-height: 46px;
    padding: 11px 8px;
    font-size: 11px;
    white-space: normal;
    text-align: center;
  }
}

@media (max-width: 360px) {
  html .workout-day-actions {
    gap: 7px;
  }

  html .workout-day-actions .btn {
    font-size: 10px;
    padding: 10px 5px;
  }
}

@media (prefers-reduced-motion: reduce) {
  html .workout-day-actions .btn {
    transition: none;
  }
}


/* REPQORA — FINAL THEME OVERRIDE FOR ACTIVE WORKOUT */
html[data-app-ui] .workout-toolbar .toolbar-actions button.btn.day-action-add,
html[data-app-ui] .workout-toolbar .toolbar-actions button.btn.day-action-start {
  background: linear-gradient(135deg,#7834c9 0%,#a855f7 55%,#c084fc 100%) !important;
  color: #ffffff !important;
  border: 1px solid #c084fc !important;
  box-shadow: 0 6px 20px rgba(168,85,247,.32) !important;
}

html[data-app-ui] .workout-toolbar .toolbar-actions button.btn.day-action-edit,
html[data-app-ui] .workout-toolbar .toolbar-actions button.btn.day-action-skip,
html[data-app-ui] .workout-toolbar .toolbar-actions button.btn.day-action-reset {
  background: linear-gradient(135deg,#281936 0%,#432653 100%) !important;
  color: #f0ddff !important;
  border: 1px solid #80549c !important;
  box-shadow: 0 5px 16px rgba(0,0,0,.2) !important;
}

html[data-app-ui] .workout-toolbar .toolbar-actions button.btn.day-action-done {
  background: linear-gradient(135deg,#12623e 0%,#15945b 60%,#20ad70 100%) !important;
  color: #f0fff7 !important;
  border: 1px solid #45d49a !important;
  box-shadow: 0 6px 20px rgba(32,173,112,.25) !important;
}

html[data-app-ui] .workout-toolbar .toolbar-actions button.btn {
  min-height: 45px !important;
  padding: 11px 17px !important;
  border-radius: 12px !important;
  font-weight: 750 !important;
  opacity: 1 !important;
}

html[data-app-ui] .workout-toolbar .toolbar-actions button.btn:hover {
  filter: brightness(1.15) !important;
  transform: translateY(-2px);
}

/* REPQORA PRO — RESPONSIVE ACTIVE WORKOUT TOOLBAR */
html .workout-toolbar {
  display: grid !important;
  grid-template-columns: minmax(0,1fr) !important;
  gap: 20px !important;
  padding: 22px !important;
}

html .workout-toolbar .workout-day-actions {
  display: grid !important;
  grid-template-columns: repeat(6,minmax(0,1fr)) !important;
  align-items: stretch !important;
  gap: 10px !important;
  width: 100% !important;
  margin: 0 !important;
}

html .workout-toolbar .workout-day-actions button.btn {
  width: 100% !important;
  min-width: 0 !important;
  min-height: 48px !important;
  padding: 10px 8px !important;
  border-radius: 13px !important;
  font-size: 12px !important;
  font-weight: 750 !important;
  letter-spacing: .1px !important;
  line-height: 1.2 !important;
  display: flex !important;
  align-items: center !important;
  justify-content: center !important;
  white-space: normal !important;
  text-align: center !important;
  opacity: 1 !important;
  transition: transform .18s ease,filter .18s ease,box-shadow .18s ease !important;
}

html .workout-toolbar .workout-day-actions .day-action-add,
html .workout-toolbar .workout-day-actions .day-action-start {
  background: linear-gradient(135deg,#7834c9,#a855f7 60%,#bd80f8) !important;
  color: #fff !important;
  border: 1px solid #c084fc !important;
  box-shadow: 0 5px 16px rgba(168,85,247,.22) !important;
}

html .workout-toolbar .workout-day-actions .day-action-edit,
html .workout-toolbar .workout-day-actions .day-action-skip,
html .workout-toolbar .workout-day-actions .day-action-reset {
  background: linear-gradient(135deg,#24172f,#392347) !important;
  color: #eadbfa !important;
  border: 1px solid #68477d !important;
  box-shadow: 0 4px 12px rgba(0,0,0,.15) !important;
}

html .workout-toolbar .workout-day-actions .day-action-done {
  background: linear-gradient(135deg,#12623e,#15945b 65%,#20ad70) !important;
  color: #fff !important;
  border: 1px solid #45d49a !important;
  box-shadow: 0 5px 16px rgba(32,173,112,.2) !important;
}

html .workout-toolbar .workout-day-actions button.btn:hover {
  transform: translateY(-2px) !important;
  filter: brightness(1.12) !important;
}

html .workout-toolbar .workout-day-actions button.btn:active {
  transform: scale(.97) !important;
}

html .workout-toolbar .workout-day-actions button.btn:focus-visible {
  outline: 2px solid #d8b4fe !important;
  outline-offset: 3px !important;
}

@media (max-width: 1050px) {
  html .workout-toolbar .workout-day-actions {
    grid-template-columns: repeat(3,minmax(0,1fr)) !important;
  }
}

@media (max-width: 600px) {
  html .workout-toolbar {
    padding: 16px !important;
    gap: 17px !important;
  }

  html .workout-toolbar .workout-day-actions {
    grid-template-columns: repeat(2,minmax(0,1fr)) !important;
    gap: 9px !important;
  }

  html .workout-toolbar .workout-day-actions button.btn {
    min-height: 49px !important;
    padding: 10px 6px !important;
    font-size: 12px !important;
    border-radius: 12px !important;
  }
}

@media (max-width: 350px) {
  html .workout-toolbar .workout-day-actions {
    gap: 7px !important;
  }

  html .workout-toolbar .workout-day-actions button.btn {
    font-size: 11px !important;
    padding: 9px 4px !important;
  }
}

@media (prefers-reduced-motion: reduce) {
  html .workout-toolbar .workout-day-actions button.btn {
    transition: none !important;
  }
}

/* REPQORA FINAL SIX BUTTON DESIGN 2026 */
html .workout-toolbar .workout-day-actions {
    display: grid !important;
    grid-template-columns: repeat(6, minmax(0, 1fr)) !important;
    align-items: stretch !important;
    gap: 11px !important;
    width: 100% !important;
    margin: 0 !important;
}

html .workout-toolbar .workout-day-actions button.btn {
    width: 100% !important;
    min-width: 0 !important;
    min-height: 49px !important;
    padding: 11px 8px !important;
    border-radius: 13px !important;
    font-size: 12px !important;
    font-weight: 750 !important;
    letter-spacing: .1px !important;
    line-height: 1.2 !important;
    display: flex !important;
    align-items: center !important;
    justify-content: center !important;
    text-align: center !important;
    white-space: normal !important;
    opacity: 1 !important;
    cursor: pointer !important;
    transition: transform .18s ease, filter .18s ease, box-shadow .18s ease !important;
}

/* ADD EXERCISE */
html .workout-toolbar .workout-day-actions .day-action-add {
    background: linear-gradient(135deg,#7834c9,#a855f7 58%,#c084fc) !important;
    color: #fff !important;
    border: 1px solid #d0a1ff !important;
    box-shadow: 0 5px 17px rgba(168,85,247,.28) !important;
}

/* START */
html .workout-toolbar .workout-day-actions .day-action-start {
    background: linear-gradient(135deg,#5521a5,#7938d1 58%,#9b5de5) !important;
    color: #fff !important;
    border: 1px solid #b78af0 !important;
    box-shadow: 0 5px 17px rgba(121,56,209,.27) !important;
}

/* EDIT DAY */
html .workout-toolbar .workout-day-actions .day-action-edit {
    background: linear-gradient(135deg,#382044,#50305f) !important;
    color: #f5eaff !important;
    border: 1px solid #9163a8 !important;
}

/* SKIP DAY */
html .workout-toolbar .workout-day-actions .day-action-skip {
    background: linear-gradient(135deg,#302039,#49304f) !important;
    color: #f0e2fa !important;
    border: 1px solid #805d91 !important;
}

/* RESET DAY */
html .workout-toolbar .workout-day-actions .day-action-reset {
    background: linear-gradient(135deg,#29213d,#40345c) !important;
    color: #e9e2ff !important;
    border: 1px solid #7565a2 !important;
}

/* DONE */
html .workout-toolbar .workout-day-actions .day-action-done {
    background: linear-gradient(135deg,#12623e,#15945b 65%,#20ad70) !important;
    color: #f0fff7 !important;
    border: 1px solid #45d49a !important;
    box-shadow: 0 5px 17px rgba(32,173,112,.22) !important;
}

html .workout-toolbar .workout-day-actions button.btn:hover {
    filter: brightness(1.13) !important;
    transform: translateY(-2px) !important;
}

html .workout-toolbar .workout-day-actions button.btn:active {
    transform: scale(.97) !important;
}

html .workout-toolbar .workout-day-actions button.btn:focus-visible {
    outline: 2px solid #d8b4fe !important;
    outline-offset: 3px !important;
}

@media (max-width: 1050px) {
    html .workout-toolbar .workout-day-actions {
        grid-template-columns: repeat(3, minmax(0, 1fr)) !important;
    }
}

@media (max-width: 600px) {
    html .workout-toolbar .workout-day-actions {
        grid-template-columns: repeat(2, minmax(0, 1fr)) !important;
        gap: 9px !important;
    }

    html .workout-toolbar .workout-day-actions button.btn {
        min-height: 49px !important;
        padding: 10px 6px !important;
        font-size: 12px !important;
        border-radius: 12px !important;
    }
}

@media (max-width: 350px) {
    html .workout-toolbar .workout-day-actions button.btn {
        font-size: 11px !important;
        padding: 9px 4px !important;
    }
}

@media (prefers-reduced-motion: reduce) {
    html .workout-toolbar .workout-day-actions button.btn {
        transition: none !important;
    }
}
/* END REPQORA FINAL SIX BUTTON DESIGN */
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
      <div class="topbar-right"><button class="search-trigger" data-action="global-search">&nbsp; Search <span>Ctrl K</span></button><div class="avatar">R</div></div></header>
      <main class="main-content" id="page-content"></main>
    </div>
  </div>
  <div id="modal-root"></div>
  <div id="toast-root"></div>`;

  applyDeviceMode();
  setupDeviceModeDetection();

  root.querySelectorAll("[data-page]").forEach(b => b.addEventListener("click", () => navigate(b.dataset.page)));
  root.addEventListener("click", handleClick);
  root.addEventListener("input", handleInput);
  root.addEventListener("change", handleChange);
  root.addEventListener("pointerdown", handleExercisePointerDown);
  root.addEventListener("pointermove", handleExercisePointerMove);
  root.addEventListener("pointerup", handleExercisePointerUp);
  root.addEventListener("pointercancel", handleExercisePointerCancel);
  document.addEventListener("keydown", handleKeys);
  navigate(state.selectedPage || "dashboard");
}

function navigate(pageName) {
    if (
    state.selectedPage === "planner" &&
    pageName !== "planner" &&
    repqoraPlannerDraft &&
    repqoraPlannerDirty &&
    !repqoraPlannerPromptOpen
  ) {
    repqoraPlannerShowExitPrompt(pageName);
    return;
  }
clearInterval(repqoraWorkoutTimerInterval);
  repqoraWorkoutTimerInterval = null;
  if (!pages[pageName]) pageName = "dashboard";
  state.selectedPage = pageName;
  save();
  root.querySelectorAll("[data-page]").forEach(b => b.classList.toggle("active", b.dataset.page === pageName));
  document.getElementById("top-label").textContent = "REPQORA / " + pages[pageName][0].toUpperCase();
  try {
    document.getElementById("page-content").innerHTML = pages[pageName][2]();
    if (pageName === "active") startRepqoraWorkoutTicker();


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
  const videoHTML = `
    <a class="btn btn-primary" target="_blank" rel="noopener noreferrer"
       href="https://www.youtube.com/results?search_query=${encodeURIComponent(name + " exercise tutorial")}">
      Find demonstration on YouTube →
    </a>`;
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
function repqoraExportPreferences() {
  const p = getPreferences();
  return {
    theme: p.theme,
    language: p.language,
    font: p.font,
    units: p.units,
    density: p.density,
    motion: p.motion
  };
}

function repqoraCleanProgram(days) {
  return days.map((day, i) => ({
    id: "shared-day-" + (i + 1),
    name: String(day.name || "Training Day " + (i + 1)),
    description: String(day.description || ""),
    restSeconds: Number(day.restSeconds) || 0,
    exercises: (Array.isArray(day.exercises) ? day.exercises : []).map((exercise, j) => ({
      id: "shared-ex-" + i + "-" + j,
      name: String(exercise.name || ""),
      sets: (Array.isArray(exercise.sets) ? exercise.sets : []).map(set => ({
        reps: Number(set.reps) || 0
      }))
    }))
  }));
}

function repqoraOpenExportPicker() {
  const root = document.getElementById("modal-root");
  if (!root) return notify("Could not open export options.");

  const categories = [
    { id: "programs", title: "Workout Programs", description: "Training days, exercise names, sets and reps.", icon: "💪", recommended: true },
    { id: "history", title: "Workout History", description: "Completed workouts and recorded progress.", icon: "📊" },
    { id: "customExercises", title: "Custom Exercises", description: "Exercises you added to your library.", icon: "🏋️" },
    { id: "preferences", title: "Personal Preferences", description: "Theme, language, units and appearance.", icon: "⚙️" }
  ];

  root.innerHTML = `
    <div class="modal-backdrop">
      <div class="modal panel" style="width:min(620px,94vw);max-height:88vh;overflow-y:auto;padding:26px;border:1px solid rgba(168,85,247,.28);background:linear-gradient(145deg,#171020,#100b18);box-shadow:0 24px 80px rgba(0,0,0,.55);border-radius:22px;">
        <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:22px;">
          <div>
            <span class="eyebrow" style="color:#c084fc;">REPQORA / DATA MANAGEMENT</span>
            <h2 style="font-size:27px;margin:8px 0 5px;">Export your data</h2>
            <p class="muted" style="margin:0;">Choose exactly what goes into your backup.</p>
          </div>
          <button type="button" class="modal-close" data-action="close-modal">×</button>
        </div>

        <div style="padding:15px 17px;border:1px solid rgba(168,85,247,.3);background:rgba(168,85,247,.09);border-radius:14px;margin-bottom:18px;">
          <div style="display:flex;justify-content:space-between;align-items:center;gap:12px;">
            <div>
              <strong style="display:block;">Select All</strong>
              <span class="muted" style="font-size:12px;">Include every available category</span>
            </div>
            <input id="export-select-all" type="checkbox" checked style="width:19px;height:19px;accent-color:#a855f7;cursor:pointer;">
          </div>
        </div>

        <div style="display:grid;gap:11px;">
          ${categories.map(item => `
            <label style="display:flex;align-items:center;gap:14px;padding:16px;border:1px solid rgba(255,255,255,.09);background:rgba(255,255,255,.035);border-radius:15px;cursor:pointer;transition:border-color .2s,background .2s;">
              <span style="font-size:25px;width:35px;text-align:center;">${item.icon}</span>
              <span style="flex:1;min-width:0;">
                <strong style="display:block;font-size:14px;">${item.title}</strong>
                <span style="display:block;font-size:12px;color:#a89bb8;margin-top:4px;">${item.description}</span>
                ${item.recommended ? '<span style="display:inline-block;margin-top:7px;padding:3px 8px;border-radius:20px;background:rgba(168,85,247,.15);color:#c084fc;font-size:10px;font-weight:700;">PROGRAM SHARING</span>' : ""}
              </span>
              <input type="checkbox" data-export-category="${item.id}" ${item.recommended ? "checked" : ""} style="width:19px;height:19px;accent-color:#a855f7;cursor:pointer;flex-shrink:0;">
            </label>
          `).join("")}
        </div>

        <div style="display:flex;justify-content:space-between;align-items:center;margin-top:19px;padding:13px 0;border-top:1px solid rgba(255,255,255,.09);">
          <span id="export-selected-count" style="font-size:12px;color:#c4b5d2;">1 of ${categories.length} categories selected</span>
          <span style="font-size:11px;color:#8f829c;">JSON BACKUP</span>
        </div>

        <div style="display:flex;gap:10px;margin-top:8px;">
          <button type="button" class="btn btn-quiet" data-action="close-modal" style="flex:1;">Cancel</button>
          <button type="button" class="btn btn-primary" id="confirm-selective-export" style="flex:1;">Export Selected →</button>
        </div>
      </div>
    </div>`;

  const checkboxes = [...root.querySelectorAll("[data-export-category]")];
  const selectAll = root.querySelector("#export-select-all");
  const count = root.querySelector("#export-selected-count");

  function updateExportSelection() {
    const selectedCount = checkboxes.filter(input => input.checked).length;
    selectAll.checked = selectedCount === checkboxes.length;
    selectAll.indeterminate = selectedCount > 0 && selectedCount < checkboxes.length;
    count.textContent = `${selectedCount} of ${checkboxes.length} categories selected`;
  }

  selectAll.addEventListener("change", () => {
    checkboxes.forEach(input => input.checked = selectAll.checked);
    updateExportSelection();
  });

  checkboxes.forEach(input => input.addEventListener("change", updateExportSelection));

  root.querySelectorAll('[data-action="close-modal"]').forEach(button => {
    button.addEventListener("click", () => root.innerHTML = "");
  });

  root.querySelector("#confirm-selective-export").addEventListener("click", () => {
    const selected = checkboxes
      .filter(input => input.checked)
      .map(input => input.dataset.exportCategory);

    if (!selected.length) return notify("Choose at least one category.");

    const backup = {
      format: "REPQORA_SELECTIVE_BACKUP",
      version: 1,
      exportedAt: new Date().toISOString(),
      categories: {}
    };

    if (selected.includes("programs")) {
      backup.categories.programs = repqoraCleanProgram(state.days || []);
    }
    if (selected.includes("history")) {
      backup.categories.history = state.history || [];
    }
    if (selected.includes("customExercises")) {
      backup.categories.customExercises = (state.customExercises || []).map(ex => ({
        name: String(ex.name || ""),
        muscle: String(ex.muscle || "")
      }));
    }
    if (selected.includes("preferences")) {
      backup.categories.preferences = repqoraExportPreferences();
    }

    const blob = new Blob([JSON.stringify(backup, null, 2)], { type: "application/json" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = "repqora-selected-backup.json";
    a.click();
    setTimeout(() => URL.revokeObjectURL(url), 1000);

    root.innerHTML = "";
    notify("Selected data exported.");
  });

  updateExportSelection();
}

function repqoraOpenImportPicker(imported) {
  const root = document.getElementById("modal-root");
  if (!root) return notify("Could not open import options.");

  const categories = imported.categories || {};
  const available = Object.keys(categories).filter(key =>
    ["programs", "history", "customExercises", "preferences"].includes(key)
  );

  if (!available.length) return notify("No supported data found in this backup.");

  const labels = {
    programs: "Workout Programs",
    history: "Workout History",
    customExercises: "Custom Exercises",
    preferences: "Personal Preferences"
  };

  root.innerHTML = `
    <div class="modal-backdrop">
      <div class="modal panel">
        <button class="modal-close" data-action="close-modal">×</button>
        <span class="eyebrow">DATA MANAGEMENT</span>
        <h2>Choose what to import</h2>
        <p class="muted">Unselected categories will remain unchanged.</p>
        ${available.map(key => `
          <label class="setting-row">
            <input type="checkbox" data-import-category="${key}" checked>
            ${labels[key]}
          </label>
        `).join("")}
        <div class="modal-actions">
          <button class="btn btn-quiet" data-action="close-modal">Cancel</button>
          <button class="btn btn-primary" id="confirm-selective-import">Import selected</button>
        </div>
      </div>
    </div>`;

  root.querySelectorAll('[data-action="close-modal"]').forEach(button => {
    button.addEventListener("click", () => root.innerHTML = "");
  });

  root.querySelector("#confirm-selective-import").addEventListener("click", () => {
    const selected = [...root.querySelectorAll("[data-import-category]:checked")]
      .map(input => input.dataset.importCategory);

    if (!selected.length) return notify("Choose at least one category.");

    try {
      if (selected.includes("programs")) {
        if (!Array.isArray(categories.programs)) throw new Error("Invalid programs");

        state.days = categories.programs.map((day, i) => ({
          id: "day-" + (i + 1),
          name: String(day.name || "Training Day " + (i + 1)),
          description: String(day.description || ""),
          restSeconds: Number(day.restSeconds) || 0,
          exercises: (Array.isArray(day.exercises) ? day.exercises : []).map((ex, j) => ({
            id: "ex-" + i + "-" + j,
            name: String(ex.name || ""),
            sets: (Array.isArray(ex.sets) ? ex.sets : []).map(set => ({
              reps: Number(set.reps) || 0,
              weight: "",
              done: false
            })),
            status: "pending"
          })),
          status: "pending",
          notes: ""
        }));

        state.activeDay = 0;
      }

      if (selected.includes("history")) {
        if (!Array.isArray(categories.history)) throw new Error("Invalid history");
        state.history = categories.history;
      }

      if (selected.includes("customExercises")) {
        if (!Array.isArray(categories.customExercises)) throw new Error("Invalid exercises");
        state.customExercises = categories.customExercises;
      }

      if (selected.includes("preferences")) {
        const p = categories.preferences;
        if (!p || typeof p !== "object" || Array.isArray(p)) {
          throw new Error("Invalid preferences");
        }
        savePreferences({
          ...getPreferences(),
          theme: p.theme || getPreferences().theme,
          language: p.language || getPreferences().language,
          font: p.font || getPreferences().font,
          units: p.units || getPreferences().units,
          density: p.density || getPreferences().density,
          motion: p.motion || getPreferences().motion
        });
      }

      save();
      root.innerHTML = "";
      navigate("dashboard");
      notify("Selected data imported.");
    } catch (error) {
      console.error("REPQORA import error:", error);
      notify("Could not import the selected data.");
    }
  });
}
function handleClick(event) {

  const clickedPicker = event.target.closest(".repqora-picker");
  document.querySelectorAll(".repqora-picker.open").forEach(p => {
    if (p !== clickedPicker) {
      p.classList.remove("open");
      p.querySelector("[data-picker-toggle]")?.setAttribute("aria-expanded", "false");
      const menu = p.querySelector(".repqora-picker-menu");
      if (menu) menu.hidden = true;
    }
  });

  const pickerToggle = event.target.closest("[data-picker-toggle]");
  if (pickerToggle) {
    const picker = pickerToggle.closest(".repqora-picker");
    const menu = picker.querySelector(".repqora-picker-menu");
    const opening = !picker.classList.contains("open");
    picker.classList.toggle("open", opening);
    pickerToggle.setAttribute("aria-expanded", String(opening));
    menu.hidden = !opening;
    if (opening) picker.querySelector("[data-picker-search]")?.focus();
    return;
  }

  const pickerOption = event.target.closest("[data-picker-option]");
  if (pickerOption) {
    const type = pickerOption.dataset.pickerOption;
    const id = type === "theme" ? "repqora-theme" : "repqora-app-ui";
    const hiddenInput = document.getElementById(id);
    if (!hiddenInput) return;

    hiddenInput.value = pickerOption.dataset.label;
    hiddenInput.dispatchEvent(new Event("change", { bubbles: true }));
    navigate("settings");
    return;
  }



  const actionEl = event.target.closest("[data-action]");
  if (!actionEl) return;
  const action = actionEl.dataset.action;

    if (action.startsWith("planner-")) {
    const draft = repqoraPlannerDraft;
    if (!draft && action !== "planner-exit-discard") return;

    const dayIndex = Number(actionEl.dataset.day);
    const exerciseIndex = Number(actionEl.dataset.ex);

    if (action === "planner-save") {
      repqoraPlannerSave();
      navigate("planner");
      return;
    }

    if (action === "planner-discard") {
      repqoraPlannerDiscard();
      navigate("planner");
      return;
    }

    if (action === "planner-exit-stay") {
      repqoraPlannerPromptOpen = false;
      repqoraPlannerPendingPage = null;
      document.getElementById("modal-root").innerHTML = "";
      return;
    }

    if (action === "planner-exit-save" || action === "planner-exit-discard") {
      const target = repqoraPlannerPendingPage || "dashboard";
      if (action === "planner-exit-save") repqoraPlannerSave();
      else repqoraPlannerDiscard();

      repqoraPlannerPromptOpen = false;
      repqoraPlannerPendingPage = null;
      document.getElementById("modal-root").innerHTML = "";
      navigate(target);
      return;
    }

    if (action === "planner-move-day-up") {
      repqoraPlannerMoveDay(dayIndex, -1);
      return;
    }

    if (action === "planner-move-day-down") {
      repqoraPlannerMoveDay(dayIndex, 1);
      return;
    }

    if (action === "planner-add-day") {
      draft.days.push({
        id: "day-" + Date.now() + "-" + Math.random().toString(36).slice(2, 7),
        name: "New Training Day",
        description: "",
        restSeconds: 60,
        exercises: [],
        status: "pending",
        notes: ""
      });
      repqoraPlannerChanged();
      navigate("planner");
      return;
    }

    if (action === "planner-duplicate-day") {
      const original = draft.days[dayIndex];
      if (!original) return;
      const copy = JSON.parse(JSON.stringify(original));
      copy.id = "day-" + Date.now() + "-" + Math.random().toString(36).slice(2, 7);
      copy.name = original.name + " Copy";
      copy.status = "pending";
      copy.notes = "";
      copy.exercises.forEach(exercise => {
        exercise.id = "exercise-" + Date.now() + "-" + Math.random().toString(36).slice(2, 7);
        exercise.status = "pending";
        exercise.sets = exercise.sets.map(set => ({ ...set, done: false }));
      });
      draft.days.splice(dayIndex + 1, 0, copy);
      repqoraPlannerChanged();
      navigate("planner");
      return;
    }

    if (action === "planner-delete-day") {
      if (draft.days.length <= 1) return notify("Keep at least one training day.");
      const removed = draft.days.splice(dayIndex, 1)[0];
      Object.keys(draft.schedule).forEach(key => {
        if (draft.schedule[key] === removed.id) draft.schedule[key] = "Rest";
      });
      repqoraPlannerChanged();
      navigate("planner");
      return;
    }

    if (action === "planner-add-exercise") {
      const name = window.prompt("Enter the exercise name:");
      if (!name || !name.trim()) return;
      if (!draft.days[dayIndex]) return;
      draft.days[dayIndex].exercises.push({
        id: "exercise-" + Date.now(),
        name: name.trim(),
        status: "pending",
        sets: [12, 10, 8, 6].map(reps => ({ reps, weight: "", done: false }))
      });
      repqoraPlannerChanged();
      navigate("planner");
      return;
    }

    if (action === "planner-exercise-up") {
      repqoraPlannerMoveExercise(dayIndex, exerciseIndex, -1);
      return;
    }

    if (action === "planner-exercise-down") {
      repqoraPlannerMoveExercise(dayIndex, exerciseIndex, 1);
      return;
    }

    if (action === "planner-exercise-delete") {
      draft.days[dayIndex]?.exercises.splice(exerciseIndex, 1);
      repqoraPlannerChanged();
      navigate("planner");
      return;
    }
  }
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
        sets: [],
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
  }
  if (action === "edit-training-day") {
    const index = actionEl.dataset.day === undefined ? Number(state.activeDay) : Number(actionEl.dataset.day);
    const targetDay = state.days[index];
    if (!targetDay) return notify("Training day not found.");

    const modalRoot = document.getElementById("modal-root");
    const currentRest = targetDay.restSeconds ?? 60;

    modalRoot.innerHTML = `
      <div class="modal-backdrop" data-action="close-modal">
        <div class="modal exercise-detail-modal" role="dialog"
             aria-modal="true"
             onclick="event.stopPropagation()"
             style="max-width:480px;width:calc(100% - 32px);">
          <button class="modal-close" data-action="close-modal">×</button>

          <span class="eyebrow">WORKOUT BUILDER</span>
          <h2 style="margin-top:12px;">Edit training day</h2>
          <p>Customize the details of this training day.</p>

          <label for="edit-day-name"
                 style="display:block;margin:22px 0 8px;font-size:13px;">
            DAY NAME *
          </label>
          <input id="edit-day-name" type="text" maxlength="40"
                 required autocomplete="off"
                 style="width:100%;padding:14px;border-radius:10px;"
                 value="${escapeHTML(targetDay.name)}">

          <label for="edit-day-description"
                 style="display:block;margin:18px 0 8px;font-size:13px;">
            DESCRIPTION <span style="opacity:.55;">(OPTIONAL)</span>
          </label>
          <textarea id="edit-day-description" rows="3"
                    placeholder="Describe this training day..."
                    style="width:100%;padding:14px;border-radius:10px;resize:vertical;">${escapeHTML(targetDay.description || "")}</textarea>

          <label for="edit-day-rest"
                 style="display:block;margin:18px 0 8px;font-size:13px;">
            REST TIME IN SECONDS <span style="opacity:.55;">(OPTIONAL)</span>
          </label>
          <input id="edit-day-rest" type="number" min="0" max="600"
                 placeholder="Default: 60"
                 style="width:100%;padding:14px;border-radius:10px;"
                 value="${targetDay.restSeconds ?? ""}">

          <div style="display:flex;justify-content:flex-end;gap:10px;margin-top:22px;">
            <button class="btn btn-quiet" data-action="close-modal">Cancel</button>
            <button class="btn btn-primary" id="save-edit-day">Save Changes</button>
          </div>
        </div>
      </div>`;

    const nameInput = document.getElementById("edit-day-name");
    const descriptionInput = document.getElementById("edit-day-description");
    const restInput = document.getElementById("edit-day-rest");
    const saveButton = document.getElementById("save-edit-day");

    function saveDayChanges() {
      const name = nameInput.value.trim();
      const description = descriptionInput.value.trim();
      const restText = restInput.value.trim();

      if (!name) {
        nameInput.focus();
        nameInput.style.borderColor = "#ef4444";
        return notify("The training day name is required.");
      }

      if (state.days.some((item, i) =>
        i !== index && item.name.toLowerCase() === name.toLowerCase()
      )) {
        nameInput.focus();
        return notify("A training day with this name already exists.");
      }

      let restSeconds = 60;

      if (restText !== "") {
        restSeconds = Number(restText);

        if (!Number.isInteger(restSeconds) || restSeconds < 0 || restSeconds > 600) {
          restInput.focus();
          return notify("Rest time must be between 0 and 600 seconds.");
        }
      }

      targetDay.name = name;
      targetDay.description = description;
      targetDay.restSeconds = restSeconds;

      save();
      modalRoot.innerHTML = "";
      navigate("workouts");
      notify("Training day updated.");
    }

    saveButton.addEventListener("click", saveDayChanges);

    modalRoot.querySelectorAll('[data-action="close-modal"]').forEach(closeButton => {
      closeButton.addEventListener("click", event => {
        event.preventDefault();
        modalRoot.innerHTML = "";
      });
    });

    nameInput.addEventListener("keydown", event => {
      if (event.key === "Enter") saveDayChanges();
    });

    nameInput.focus();
    nameInput.select();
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
  if (action === "finish-timer-session") {
    const elapsed = getRepqoraWorkoutElapsed();

    if (elapsed <= 0) {
      return notify("No workout time to save.");
    }

    clearInterval(repqoraWorkoutTimerInterval);
    repqoraWorkoutTimerInterval = null;

    state.manualGymTimeSeconds =
      Math.max(0, Number(state.manualGymTimeSeconds) || 0) + elapsed;

    state.workoutStarted = null;
    state.workoutPausedAt = null;

    save();
    navigate("active");
    notify(`Saved ${formatRepqoraWorkoutTime(elapsed)} to Total Gym Time.`);
    return;
  }

  if (action === "toggle-workout-timer") {
    const now = Date.now();
    if (!Number.isFinite(state.workoutStarted)) {
      state.workoutStarted = now;
      state.workoutPausedAt = null;
      day.status = "in-progress";
      notify("Workout started.");
    } else if (Number.isFinite(state.workoutPausedAt)) {
      state.workoutStarted += now - state.workoutPausedAt;
      state.workoutPausedAt = null;
      notify("Workout resumed.");
    } else {
      state.workoutPausedAt = now;
      notify("Workout paused.");
    }
    save();
    navigate("active");
    return;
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
      reps: lastSet ? lastSet.reps : "",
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
      "Complete workout?",
      "Your completed workout will be saved to your training history.",
      "Done",
      () => {
                const completedAt = new Date();
        const completedAtMs = completedAt.getTime();

        state.history.push({
          id: "session-" + completedAtMs,
          name: day.name,
          date: completedAt.toLocaleString(),
          completedAt: completedAt.toISOString(),
          status: "completed",
          durationSeconds: getRepqoraWorkoutElapsed(),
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
        state.workoutPausedAt = null;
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
    repqoraOpenExportPicker();
    return;
  }
  if (action === "import-data") document.getElementById("import-file").click();
}


let exercisePointerDrag = null;

function clearExerciseDragStyles() {
  root.querySelectorAll(".exercise-card").forEach(card => {
    card.classList.remove("dragging", "drop-before", "drop-after");
    card.style.display = "";
  });
  document.querySelectorAll(".exercise-drag-ghost, .exercise-drop-placeholder").forEach(node => node.remove());
}

function animateExerciseStack(stack, mutate) {
  const cards = [...stack.querySelectorAll(".exercise-card")].filter(card => card.style.display !== "none");
  const before = new Map(cards.map(card => [card, card.getBoundingClientRect().top]));
  mutate();
  cards.forEach(card => {
    const delta = before.get(card) - card.getBoundingClientRect().top;
    if (Math.abs(delta) < 1) return;
    card.style.transition = "none";
    card.style.transform = `translateY(${delta}px)`;
    card.getBoundingClientRect();
    requestAnimationFrame(() => {
      card.style.transition = "";
      card.style.transform = "";
    });
  });
}

function handleExercisePointerDown(event) {
  const handle = event.target.closest("[data-exercise-drag-handle]");
  const card = handle?.closest(".exercise-card");
  const stack = card?.closest(".exercise-stack");
  if (!handle || !card || !stack || (event.pointerType === "mouse" && event.button !== 0)) return;

  event.preventDefault();
  const rect = card.getBoundingClientRect();
  const placeholder = document.createElement("div");
  placeholder.className = "exercise-drop-placeholder";
  placeholder.innerHTML = '<span class="drop-placeholder-kicker">DROP POSITION</span><strong>Move here</strong><small>Release to place exercise</small>';
  placeholder.style.height = "82px";

  const ghost = card.cloneNode(true);
  ghost.classList.remove("dragging", "drop-before", "drop-after");
  ghost.classList.add("exercise-drag-ghost");
  ghost.style.width = `${rect.width}px`;
  ghost.style.left = `${event.clientX}px`;
  ghost.style.top = `${event.clientY}px`;
  document.body.appendChild(ghost);

  stack.insertBefore(placeholder, card);
  card.style.display = "none";
  exercisePointerDrag = {
    pointerId: event.pointerId,
    fromIndex: Number(card.dataset.exerciseIndex),
    card,
    stack,
    placeholder,
    ghost,
    targetIndex: Number(card.dataset.exerciseIndex)
  };
  handle.setPointerCapture?.(event.pointerId);
}

function handleExercisePointerMove(event) {
  const drag = exercisePointerDrag;
  if (!drag || drag.pointerId !== event.pointerId) return;
  event.preventDefault();

  drag.ghost.style.left = `${event.clientX}px`;
  drag.ghost.style.top = `${event.clientY}px`;

  const target = document.elementFromPoint(event.clientX, event.clientY);
  const targetCard = target?.closest(".exercise-card");
  if (!targetCard || targetCard === drag.card || targetCard.closest(".exercise-stack") !== drag.stack) return;

  const rect = targetCard.getBoundingClientRect();
  const insertAfter = event.clientY >= rect.top + rect.height / 2;
  const targetName = targetCard.querySelector("h3")?.textContent?.trim() || "this exercise";
  drag.placeholder.innerHTML = `<span class="drop-placeholder-kicker">DROP POSITION</span><strong>${insertAfter ? "After" : "Before"}: ${escapeHTML(targetName)}</strong><small>This is where the exercise will be placed</small>`;
  drag.targetIndex = Number(targetCard.dataset.exerciseIndex);

  const shouldMove = insertAfter
    ? drag.placeholder !== targetCard.nextElementSibling
    : drag.placeholder !== targetCard;
  if (!shouldMove) return;

  animateExerciseStack(drag.stack, () => {
    if (insertAfter) targetCard.after(drag.placeholder);
    else targetCard.before(drag.placeholder);
  });
}

function finishExercisePointerMove(event, shouldCommit = true) {
  const drag = exercisePointerDrag;
  if (!drag || drag.pointerId !== event.pointerId) return;
  exercisePointerDrag = null;

  const day = state.days[state.activeDay];
  if (!shouldCommit || !day || !drag.placeholder.isConnected) {
    clearExerciseDragStyles();
    return;
  }

  const childrenBeforePlaceholder = [...drag.stack.children]
    .slice(0, [...drag.stack.children].indexOf(drag.placeholder));
  const insertIndex = childrenBeforePlaceholder.filter(node =>
    node.classList?.contains("exercise-card") && node !== drag.card
  ).length;

  const [movedExercise] = day.exercises.splice(drag.fromIndex, 1);
  day.exercises.splice(Math.max(0, Math.min(insertIndex, day.exercises.length)), 0, movedExercise);

  clearExerciseDragStyles();
  save();
  navigate("active");
  notify("Exercise order updated.");
}

function handleExercisePointerUp(event) {
  finishExercisePointerMove(event, true);
}

function handleExercisePointerCancel(event) {
  finishExercisePointerMove(event, false);
}

function applyWorkoutHistoryFilters() {
  const container = document.getElementById("page-content");
  const list = container?.querySelector("[data-history-list]");
  if (!list) return;
  const term = container.querySelector("[data-history-search]")?.value.trim().toLowerCase() || "";
  const period = container.querySelector("[data-history-period]")?.value || "all";
  const sort = container.querySelector("[data-history-sort]")?.value || "newest";
  const rows = [...list.querySelectorAll("[data-history-record]")];
  const cutoff = period === "all" ? 0 : Date.now() - Number(period) * 86400000;
  rows.forEach(row => {
    const timestamp = Number(row.dataset.date) || 0;
    const matchesText = !term || (row.dataset.search || "").includes(term);
    const matchesDate = !cutoff || (timestamp && timestamp >= cutoff);
    row.hidden = !(matchesText && matchesDate);
  });
  const visible = rows.filter(row => !row.hidden);
  visible.sort((a,b) => {
    if (sort === "oldest") return Number(a.dataset.date)-Number(b.dataset.date);
    if (sort === "duration") return Number(b.dataset.duration)-Number(a.dataset.duration);
    if (sort === "volume") return Number(b.dataset.volume)-Number(a.dataset.volume);
    return Number(b.dataset.date)-Number(a.dataset.date);
  }).forEach(row => list.appendChild(row));
  const empty = container.querySelector("[data-history-empty]");
  if (empty) empty.hidden = visible.length > 0;
}

function handleInput(event) {

  if (event.target.matches("[data-picker-search]")) {
    const term = event.target.value.trim().toLowerCase();
    const picker = event.target.closest(".repqora-picker");
    picker?.querySelectorAll("[data-picker-option]").forEach(option => {
      option.hidden = !option.dataset.search.includes(term);
    });
    return;
  }


  if (event.target.matches("[data-pr-search]")) {
    const term = event.target.value.trim().toLowerCase();
    const container = document.getElementById("page-content");
    const rows = container?.querySelectorAll("[data-pr-record]") || [];
    let visible = 0;

    rows.forEach(row => {
      const name = (row.querySelector(".pr-name")?.textContent || row.querySelector("strong")?.textContent || "").toLowerCase();
      const matches = !term || name.includes(term);

      row.style.display = matches ? "" : "none";

      if (matches) visible++;
    });

    const noMatch = container?.querySelector("[data-pr-no-match]");
    if (noMatch) noMatch.hidden = visible > 0 || rows.length === 0;

    const count = container?.querySelector("[data-pr-count]");
    if (count) {
      count.textContent = term
        ? `${visible} matching exercises`
        : `${rows.length} exercises with recorded records`;
    }

    const list = container?.querySelector("[data-pr-list]");
    list?.querySelectorAll("[data-pr-record] .pr-rank").forEach((rank, index) => { rank.textContent = String(index + 1).padStart(2, "0"); });
    return;
  }

  if (event.target.matches("[data-history-search]")) {
    applyWorkoutHistoryFilters();
    return;
  }


    if (event.target.matches("[data-planner-day-name]")) {
    const day = repqoraPlannerDraft?.days[Number(event.target.dataset.plannerDayName)];
    if (day) { day.name = event.target.value; repqoraPlannerChanged(); }
  }

  if (event.target.matches("[data-planner-description]")) {
    const day = repqoraPlannerDraft?.days[Number(event.target.dataset.plannerDescription)];
    if (day) { day.description = event.target.value; repqoraPlannerChanged(); }
  }

  if (event.target.matches("[data-planner-rest]")) {
    const day = repqoraPlannerDraft?.days[Number(event.target.dataset.plannerRest)];
    if (day) {
      const value = Number(event.target.value);
      if (Number.isInteger(value) && value >= 0 && value <= 600) {
        day.restSeconds = value;
        repqoraPlannerChanged();
      }
    }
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

  if (event.target.matches("[data-reps]")) {
    const exercise = state.days[state.activeDay].exercises[Number(event.target.dataset.reps)];
    const set = exercise?.sets[Number(event.target.dataset.set)];
    if (!set) return;

    const value = event.target.value;
    set.reps = value === "" ? "" : Math.max(0, Math.floor(Number(value)));
    save();
  }

  if (event.target.matches("[data-weight]")) {
    const e = state.days[state.activeDay].exercises[Number(event.target.dataset.weight)];
    e.sets[Number(event.target.dataset.set)].weight = event.target.value;
    save();
  }
}

function handleChange(event) {
  if (event.target.matches("[data-analytics-period]")) {
    const nextPeriod = event.target.value;
    if (["all","7","30","90"].includes(nextPeriod)) {
      repqoraAnalyticsPeriod = nextPeriod;
      navigate("analytics");
    }
    return;
  }
  if (event.target.matches("[data-history-period], [data-history-sort]")) {
    applyWorkoutHistoryFilters();
    return;
  }

  if (event.target.matches("[data-pr-sort]")) {
    const list = document.querySelector("[data-pr-list]");
    if (!list) return;
    const rows = [...list.querySelectorAll("[data-pr-record]")];
    const sort = event.target.value;
    rows.sort((a,b) => {
      if (sort === "recent") return Number(b.dataset.date)-Number(a.dataset.date);
      if (sort === "gain") return Number(b.dataset.gain)-Number(a.dataset.gain);
      if (sort === "name") return (a.querySelector(".pr-name")?.textContent || "").localeCompare(b.querySelector(".pr-name")?.textContent || "");
      return Number(b.dataset.weight)-Number(a.dataset.weight);
    }).forEach(row => list.appendChild(row));
  }



  if (event.target.id === "repqora-device-mode") {
    const mode = event.target.value;

    if (!["auto", "desktop", "mobile"].includes(mode)) {
      return;
    }

    try {
      localStorage.setItem(REPQORA_DEVICE_MODE_KEY, mode);
    } catch (error) {
      console.error("Could not save REPQORA device mode:", error);
      notify("Could not save device preference.");
      return;
    }

    applyDeviceMode();

    notify(
      mode === "auto" ? "Automatic device detection enabled." :
      mode === "mobile" ? "Mobile mode enabled." :
      "Desktop mode enabled."
    );

    return;
  }

    if (event.target.matches("[data-planner-schedule]")) {
    const day = event.target.dataset.plannerSchedule;
    if (repqoraPlannerDraft) {
      repqoraPlannerDraft.schedule[day] = event.target.value;
      repqoraPlannerChanged();
    }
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
    "repqora-app-ui",
    "repqora-font",
    "repqora-units",
    "repqora-density",
    "repqora-motion"
  ].includes(event.target.id)) {
    const prefs = getPreferences();
    if (event.target.id === "repqora-theme") {
      const themeKeys = {
        "Midnight Purple":"purple", "Ocean Blue":"blue", "Emerald":"green",
        "Crimson":"red", "Sunset":"sunset", "Electric Cyan":"cyan",
        "Neon Pink":"pink", "Royal Gold":"gold", "Tangerine":"orange",
        "Turquoise":"teal", "Electric Violet":"violet", "Lime":"lime",
        "Coral":"coral", "Ruby":"ruby", "Sapphire":"sapphire",
        "Lavender":"lavender", "Copper":"copper", "Magenta":"magenta",
        "Arctic Blue":"arctic", "Cherry":"cherry", "Fresh Mint":"mint",
        "Deep Indigo":"indigo", "Lemon":"lemon", "Platinum":"platinum",
        "Blood Orange":"blood", "Ice Fire":"icefire",
        "Electric Blue":"electric", "Peach":"peach", "Jade":"jade",
        "Amethyst":"amethyst"
      };
      const selectedTheme = themeKeys[event.target.value];
      if (!selectedTheme) {
        notify("Choose a Color Theme from the suggestions.");
        event.target.value = ({purple:"Midnight Purple",blue:"Ocean Blue",green:"Emerald",red:"Crimson",sunset:"Sunset",cyan:"Electric Cyan",pink:"Neon Pink",gold:"Royal Gold",orange:"Tangerine",teal:"Turquoise",violet:"Electric Violet",lime:"Lime",coral:"Coral",ruby:"Ruby",sapphire:"Sapphire",lavender:"Lavender",copper:"Copper",magenta:"Magenta",arctic:"Arctic Blue",cherry:"Cherry",mint:"Fresh Mint",indigo:"Deep Indigo",lemon:"Lemon",platinum:"Platinum",blood:"Blood Orange",icefire:"Ice Fire",electric:"Electric Blue",peach:"Peach",jade:"Jade",amethyst:"Amethyst"})[prefs.theme] || "Midnight Purple";
        return;
      }
      prefs.theme = selectedTheme;
    }
    if (event.target.id === "repqora-app-ui") {
      const styleKeys = {
        "Midnight Purple":"midnight", "Classic Dark":"dark",
        "Classic White":"light", "Glass UI":"glass", "Cyber UI":"cyber",
        "Luxury":"luxury", "Gradient Flow":"gradient", "Monochrome":"mono",
        "Soft Beige":"soft-beige", "Deep Navy":"deep-navy",
        "Forest":"forest", "Burgundy":"burgundy", "Slate":"slate",
        "Rose":"rose", "Amber":"amber", "Ice":"ice",
        "Obsidian":"obsidian", "AMOLED Black":"amoled", "Nordic":"nordic",
        "Sakura":"sakura", "Aurora":"aurora", "Carbon Fiber":"carbon",
        "Paper":"paper", "Retro":"retro", "Material Design":"material",
        "Industrial":"industrial", "Holographic":"holographic",
        "Soft Neumorphism":"neumorphism"
      };
      const selectedStyle = styleKeys[event.target.value];
      if (!selectedStyle) {
        notify("Choose an App UI Style from the suggestions.");
        event.target.value = ({midnight:"Midnight Purple",dark:"Classic Dark",light:"Classic White",glass:"Glass UI",cyber:"Cyber UI",luxury:"Luxury",gradient:"Gradient Flow",mono:"Monochrome","soft-beige":"Soft Beige","deep-navy":"Deep Navy",forest:"Forest",burgundy:"Burgundy",slate:"Slate",rose:"Rose",amber:"Amber",ice:"Ice",obsidian:"Obsidian",amoled:"AMOLED Black",nordic:"Nordic",sakura:"Sakura",aurora:"Aurora",carbon:"Carbon Fiber",paper:"Paper",retro:"Retro",material:"Material Design",industrial:"Industrial",holographic:"Holographic",neumorphism:"Soft Neumorphism"})[prefs.appUi || "midnight"] || "Midnight Purple";
        return;
      }
      prefs.appUi = selectedStyle;
    }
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

        if (imported.format === "REPQORA_SELECTIVE_BACKUP" && imported.categories) {
          repqoraOpenImportPicker(imported);
          return;
        }

        if (!Array.isArray(imported.days) || !Array.isArray(imported.history)) {
          throw new Error("Invalid backup");
        }

        if (!imported.schedule) imported.schedule = {};
        if (!Array.isArray(imported.customExercises)) imported.customExercises = [];

        state = imported;
        save();
        navigate("dashboard");
        notify("Full backup imported.");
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
