const storageKey = "forge-physique-lab";

const nutritionData = {
  proteins: [
    "Chicken breast",
    "Chicken thighs",
    "93/7 lean ground beef",
    "Lean ground turkey",
    "Steak 1-2x per week",
    "Chicken tenderloin",
    "Greek yogurt",
    "Cottage cheese",
    "Whey protein",
    "Fairlife high-protein milk",
  ],
  boosters: [
    "Protein shakes",
    "High-protein wraps",
    "Protein pasta",
    "String cheese",
    "Skyr yogurt",
  ],
  carbs: [
    "White rice",
    "Jasmine rice",
    "Potatoes",
    "Sweet potatoes",
    "Oats",
    "Bagels",
    "Whole grain bread",
    "Pasta",
    "Bananas",
    "Frozen fruit",
  ],
  fats: ["Olive oil", "Peanut butter", "Almonds", "Avocados", "Cheese"],
  supplements: [
    "Creatine monohydrate: 5 g daily",
    "Citrulline malate: 6-8 g pre-workout",
    "Whey protein: as needed to hit protein",
    "Magnesium glycinate: 300-400 mg at night",
    "Vitamin D3: 2,000-4,000 IU daily",
    "Fish oil: 2 g combined EPA/DHA daily",
  ],
  supplementTiming: [
    "Morning: vitamin D, fish oil, creatine",
    "Pre-workout: citrulline, sodium or electrolytes, optional pre-workout",
    "Night: magnesium glycinate",
    "Whey: use whenever protein intake is short",
  ],
  meals: [
    {
      name: "Meal 1",
      details: "8 oz chicken or turkey, 2 cups rice, vegetables, 1 tbsp olive oil",
      macros: "~900 kcal and ~50 g protein",
    },
    {
      name: "Pre/Post Workout Shake",
      details: "2 cups milk, 1 scoop whey, 1 banana, 1 tbsp peanut butter",
      macros: "~600-700 kcal and ~45 g protein",
    },
    {
      name: "Dinner",
      details: "8 oz lean ground beef or steak, potatoes or rice, vegetables",
      macros: "~800-900 kcal and ~50 g protein",
    },
    {
      name: "Before Bed",
      details: "Greek yogurt or cottage cheese with almonds",
      macros: "~300-400 kcal and ~25-30 g protein",
    },
  ],
};

const workoutDays = [
  {
    title: "Day 1 - Push (Heavy)",
    focus: "Chest, shoulders, triceps",
    exercises: [
      { name: "Incline Bench", sets: ["Top Set", "Back-Off 1", "Back-Off 2"] },
      { name: "Machine Chest Press", sets: ["Set 1", "Set 2", "Set 3"] },
      { name: "DB Shoulder Press", sets: ["Set 1", "Set 2", "Set 3"] },
      { name: "Cable Crossovers", sets: ["Set 1", "Set 2"] },
      { name: "Lateral Raise", sets: ["Set 1", "Set 2", "Set 3"] },
      { name: "Overhead Triceps Extension", sets: ["Set 1", "Set 2", "Set 3"] },
      { name: "Pushdown", sets: ["Set 1", "Set 2"] },
    ],
  },
  {
    title: "Day 2 - Pull (Heavy)",
    focus: "Lats, upper back, biceps",
    exercises: [
      { name: "Weighted Pull-Ups", sets: ["Top Set", "Back-Off 1", "Back-Off 2"] },
      { name: "Chest Supported Row", sets: ["Set 1", "Set 2", "Set 3"] },
      { name: "Lat Pulldown", sets: ["Set 1", "Set 2", "Set 3"] },
      { name: "Rear Delt Fly", sets: ["Set 1", "Set 2", "Set 3"] },
      { name: "Face Pull", sets: ["Set 1", "Set 2"] },
      { name: "Incline Curl", sets: ["Set 1", "Set 2", "Set 3"] },
      { name: "Hammer Curl", sets: ["Set 1", "Set 2", "Set 3"] },
    ],
  },
  {
    title: "Day 3 - Legs (Heavy Quads)",
    focus: "Quads, hamstrings, calves",
    exercises: [
      { name: "Hack Squat", sets: ["Top Set", "Back-Off 1", "Back-Off 2"] },
      { name: "Bulgarian Split Squat", sets: ["Set 1", "Set 2", "Set 3"] },
      { name: "RDL", sets: ["Set 1", "Set 2", "Set 3"] },
      { name: "Hamstring Curl", sets: ["Set 1", "Set 2", "Set 3"] },
      { name: "Leg Extension", sets: ["Set 1", "Set 2"] },
      { name: "Calves", sets: ["Set 1", "Set 2", "Set 3", "Set 4"] },
    ],
  },
  {
    title: "Day 4 - Push (Volume)",
    focus: "Higher reps and controlled tempo",
    exercises: [
      { name: "Chest Press", sets: ["Set 1", "Set 2", "Set 3"] },
      { name: "Chest Fly", sets: ["Set 1", "Set 2", "Set 3"] },
      { name: "Shoulder Press", sets: ["Set 1", "Set 2", "Set 3"] },
      { name: "Lateral Raise", sets: ["Set 1", "Set 2", "Set 3", "Set 4"] },
      { name: "Pushdown", sets: ["Set 1", "Set 2", "Set 3"] },
      { name: "Overhead Extension", sets: ["Set 1", "Set 2", "Set 3"] },
    ],
  },
  {
    title: "Day 5 - Pull (Volume)",
    focus: "Lat width, upper back, and arms",
    exercises: [
      { name: "Lat Pulldown", sets: ["Set 1", "Set 2", "Set 3"] },
      { name: "Seated Row", sets: ["Set 1", "Set 2", "Set 3"] },
      { name: "Straight-Arm Pullover", sets: ["Set 1", "Set 2", "Set 3"] },
      { name: "Face Pull", sets: ["Set 1", "Set 2", "Set 3"] },
      { name: "EZ Curl", sets: ["Set 1", "Set 2", "Set 3"] },
      { name: "Hammer Curl", sets: ["Set 1", "Set 2", "Set 3"] },
    ],
  },
  {
    title: "Day 6 - Legs (Hams/Glutes)",
    focus: "Posterior chain with quad touch-up",
    exercises: [
      { name: "Leg Curl", sets: ["Set 1", "Set 2", "Set 3"] },
      { name: "RDL", sets: ["Set 1", "Set 2", "Set 3"] },
      { name: "Hip Thrust", sets: ["Set 1", "Set 2", "Set 3"] },
      { name: "Leg Extension", sets: ["Set 1", "Set 2", "Set 3"] },
      { name: "Calves", sets: ["Set 1", "Set 2", "Set 3", "Set 4"] },
    ],
  },
];

const defaultState = {
  profile: {
    weight: 180,
    heightFeet: 5,
    heightInches: 10,
    gender: "male",
    age: 25,
    activity: 1.55,
    goal: "bulk",
    experience: "intermediate",
    trainingDays: 4,
  },
  weekLabel: "",
  tracker: {},
  progress: {
    weights: [],
    energy: [],
    labels: [],
  },
  generatedOverrides: {},
  generatedPlan: [],
  planVariantSeed: 0,
  weeklyCheckin: {
    previousWeight: 180,
    currentWeight: 180,
    performance: "flat",
    recovery: "good",
    adherence: "high",
  },
};

const page = document.body.dataset.page;
const state = loadState();

function cloneData(value) {
  return JSON.parse(JSON.stringify(value));
}

let progressChartInstance = null;

initSharedProfile();

if (page === "dashboard") {
  renderMetrics();
  renderCoachSignals();
  renderDashboardOverview();
  renderCoachingNotes();
  renderProgressChart();
  initDashboardGenerator();
  initWeeklyAdjustments();
}

if (page === "calculators") {
  renderMetrics();
  renderCoachingNotes();
  initOneRepMaxCalculator();
  initPlateCalculator();
}

if (page === "nutrition") {
  renderMetrics();
  renderNutritionMacroCycle();
  renderNutritionPage();
}

if (page === "workouts") {
  initWorkoutPage();
}

function loadState() {
  const stored = localStorage.getItem(storageKey);
  if (!stored) return cloneData(defaultState);

  try {
    const saved = JSON.parse(stored);
    return {
      ...cloneData(defaultState),
      ...saved,
      profile: {
        ...cloneData(defaultState.profile),
        ...(saved.profile || {}),
      },
      progress: {
        ...cloneData(defaultState.progress),
        ...(saved.progress || {}),
      },
      weeklyCheckin: {
        ...cloneData(defaultState.weeklyCheckin),
        ...(saved.weeklyCheckin || {}),
      },
    };
  } catch {
    return cloneData(defaultState);
  }
}

function persistState() {
  localStorage.setItem(storageKey, JSON.stringify(state));
}

function initSharedProfile() {
  const form = document.getElementById("profile-form");
  if (!form) return;

  document.getElementById("weight").value = state.profile.weight;
  document.getElementById("height-feet").value = state.profile.heightFeet;
  document.getElementById("height-inches").value = state.profile.heightInches;
  document.getElementById("gender").value = state.profile.gender;
  document.getElementById("age").value = state.profile.age;
  document.getElementById("activity").value = String(state.profile.activity);
  document.getElementById("goal").value = state.profile.goal;
  const experienceEl = document.getElementById("experience");
  if (experienceEl) {
    experienceEl.value = state.profile.experience;
  }

  form.addEventListener("input", () => {
    state.profile = {
      weight: Number(document.getElementById("weight").value) || defaultState.profile.weight,
      heightFeet: Number(document.getElementById("height-feet").value) || defaultState.profile.heightFeet,
      heightInches: Number(document.getElementById("height-inches").value) || 0,
      gender: document.getElementById("gender").value,
      age: Number(document.getElementById("age").value) || defaultState.profile.age,
      activity: Number(document.getElementById("activity").value) || defaultState.profile.activity,
      goal: document.getElementById("goal").value,
      experience: experienceEl ? experienceEl.value : defaultState.profile.experience,
      trainingDays: state.profile.trainingDays || defaultState.profile.trainingDays,
    };

    renderMetrics();
    renderCoachSignals();
    renderDashboardOverview();
    renderCoachingNotes();
    renderNutritionMacroCycle();
    persistState();
  });
}

function renderMetrics() {
  const metricsEl = document.getElementById("metrics");
  if (!metricsEl) return;

  const metrics = calculateMetrics(state.profile);
  metricsEl.innerHTML = [
    metricCard("Maintenance", `${metrics.maintenance} kcal`),
    metricCard(goalLabel(state.profile.goal), `${metrics.targetCalories} kcal`),
    metricCard("Protein", `${metrics.proteinMin}-${metrics.proteinMax} g`),
    metricCard("Fats", `${metrics.fatMin}-${metrics.fatMax} g`),
    metricCard("Carbs", `${metrics.carbs} g`),
    metricCard("Water", `${metrics.water} oz+`),
  ].join("");
}

function getWorkoutCompletionRate() {
  const totalSets = workoutDays.reduce((sum, day) => sum + day.exercises.reduce((dayTotal, exercise) => dayTotal + exercise.sets.length, 0), 0);
  const completedSets = Object.values(state.tracker).filter((entry) => entry.weight && entry.reps).length;
  if (!totalSets) return 0;
  return Math.round((completedSets / totalSets) * 100);
}

function getTrainingStreak() {
  let streak = 0;

  for (let dayIndex = 0; dayIndex < workoutDays.length; dayIndex += 1) {
    const completedForDay = Object.entries(state.tracker).some(([key, entry]) => key.startsWith(`${dayIndex}-`) && entry.weight && entry.reps);
    if (!completedForDay) break;
    streak += 1;
  }

  return streak;
}

function getReadinessScore() {
  const energyLogs = state.progress.energy || [];
  const recentEnergy = energyLogs.length
    ? energyLogs.slice(-3).reduce((sum, value) => sum + Number(value || 0), 0) / Math.min(energyLogs.length, 3)
    : 7;
  const completionRate = getWorkoutCompletionRate();
  const recoveryScore = {
    good: 12,
    mixed: 4,
    poor: -12,
  }[state.weeklyCheckin.recovery] || 0;
  const performanceScore = {
    up: 8,
    flat: 2,
    down: -8,
  }[state.weeklyCheckin.performance] || 0;
  const adherenceScore = {
    high: 8,
    medium: 2,
    low: -8,
  }[state.weeklyCheckin.adherence] || 0;

  const readiness = Math.round(Math.max(40, Math.min(98, 42 + recentEnergy * 4 + recoveryScore + performanceScore + adherenceScore + completionRate * 0.12)));
  return {
    score: readiness,
    label: readiness >= 82 ? "Primed" : readiness >= 68 ? "Ready" : readiness >= 55 ? "Manageable" : "Deload bias",
  };
}

function getCoachInsight() {
  const readiness = getReadinessScore();
  const completionRate = getWorkoutCompletionRate();
  const recommendation = getWeeklyAdjustmentRecommendation(state.profile, state.weeklyCheckin);

  if (completionRate >= 80 && readiness.score >= 78) {
    return "Your consistency is high and recovery looks solid, so this is a good week to push progression on your first compound lift.";
  }

  if (completionRate < 65) {
    return "The biggest unlock this week is execution. Hit more planned sessions before making bigger calorie or program changes.";
  }

  if (readiness.score < 60) {
    return "Recovery is the limiting factor right now. Clean up sleep, keep sets honest, and let the plan come to you for a few days.";
  }

  return recommendation.summary;
}

function renderCoachSignals() {
  const target = document.getElementById("coach-signals");
  if (!target) return;

  const readiness = getReadinessScore();
  const completionRate = getWorkoutCompletionRate();
  const streak = getTrainingStreak();
  const recommendation = getWeeklyAdjustmentRecommendation(state.profile, state.weeklyCheckin);

  target.innerHTML = `
    <article class="signal-card signal-card-strong">
      <span class="eyebrow">Readiness</span>
      <strong>${readiness.score}<small>/100</small></strong>
      <p>${readiness.label}</p>
      <div class="signal-meter"><span style="width: ${readiness.score}%"></span></div>
    </article>
    <article class="signal-card">
      <span class="eyebrow">Completion</span>
      <strong>${completionRate}%</strong>
      <p>Workout sets logged this week</p>
    </article>
    <article class="signal-card">
      <span class="eyebrow">Streak</span>
      <strong>${streak} day${streak === 1 ? "" : "s"}</strong>
      <p>Consecutive workout days with completed set logs</p>
    </article>
    <article class="signal-card insight-card">
      <span class="eyebrow">Coach Insight</span>
      <strong>${recommendation.title}</strong>
      <p>${getCoachInsight()}</p>
    </article>
  `;
}

function renderDashboardOverview() {
  const target = document.getElementById("dashboard-overview");
  if (!target) return;

  const metrics = calculateMetrics(state.profile);
  const trainingDays = state.profile.trainingDays || recommendedDaysFromExperience(state.profile.experience);
  const splitSummary = getSplitSummary(trainingDays);
  const trend = getProgressTrendData(state.profile, state.weeklyCheckin);
  const recommendation = getWeeklyAdjustmentRecommendation(state.profile, state.weeklyCheckin);
  const readiness = getReadinessScore();
  const topMeals = nutritionData.meals.slice(0, 2).map((meal) => meal.name).join(" and ");

  target.innerHTML = `
    <article class="overview-card">
      <span class="eyebrow">Workout Engine</span>
      <h3>${splitSummary.name}</h3>
      <p>Built around ${trainingDays} training day${trainingDays === 1 ? "" : "s"}, ${goalLabel(state.profile.goal).toLowerCase()}, and ${state.profile.experience} experience.</p>
      <div class="mini-stat-row">
        <span class="inline-stat">Hybrid sets</span>
        <span class="inline-stat">RPE + rest targets</span>
      </div>
      <div class="overview-footer">
        <strong>${splitSummary.note}</strong>
        <a class="secondary-link overview-link" href="workouts.html">Open workout log</a>
      </div>
    </article>
    <article class="overview-card">
      <span class="eyebrow">Nutrition Snapshot</span>
      <h3>${metrics.targetCalories} kcal target</h3>
      <p>${metrics.proteinMin}-${metrics.proteinMax} g protein, ${metrics.carbs} g carbs, and ${metrics.fatMin}-${metrics.fatMax} g fats with separate training and rest day guidance.</p>
      <div class="mini-stat-row">
        <span class="inline-stat">Meals: ${topMeals}</span>
        <span class="inline-stat">Supplements built in</span>
      </div>
      <div class="overview-footer">
        <strong>${metrics.goalNote}</strong>
        <a class="secondary-link overview-link" href="nutrition.html">Open nutrition page</a>
      </div>
    </article>
    <article class="overview-card">
      <span class="eyebrow">Progress Engine</span>
      <h3>${recommendation.title}</h3>
      <p>${recommendation.summary}</p>
      <div class="mini-stat-row">
        <span class="inline-stat">${trend.source}</span>
        <span class="inline-stat">Readiness ${readiness.score}/100</span>
      </div>
      <div class="overview-footer">
        <strong>${trend.difference >= 0 ? "+" : ""}${trend.difference.toFixed(1)} lb vs previous check</strong>
        <a class="secondary-link overview-link" href="#checkin-form">Weekly check-in</a>
      </div>
    </article>
  `;
}

function renderNutritionMacroCycle() {
  const target = document.getElementById("macro-cycle");
  if (!target) return;

  const metrics = calculateMetrics(state.profile);
  const protein = metrics.proteinMax;
  const fats = metrics.fatMin;
  const carbShift = state.profile.goal === "bulk" ? 35 : state.profile.goal === "cut" ? 20 : 25;
  const calorieShift = carbShift * 4;

  const trainingDay = {
    calories: metrics.targetCalories + calorieShift,
    protein,
    carbs: Math.round(metrics.carbs + carbShift),
    fats,
    note: "Higher carbs around lifting to support performance, recovery, and harder training output.",
  };

  const restDay = {
    calories: Math.max(metrics.targetCalories - calorieShift, 0),
    protein,
    carbs: Math.max(metrics.carbs - carbShift, 0),
    fats,
    note: "Lower carbs on non-training days while keeping protein steady for recovery and muscle retention.",
  };

  target.innerHTML = `
    <article class="macro-card">
      <span class="eyebrow">Training Day</span>
      <strong>${trainingDay.calories} kcal</strong>
      <ul>
        <li>Protein: ${trainingDay.protein} g</li>
        <li>Carbs: ${trainingDay.carbs} g</li>
        <li>Fats: ${trainingDay.fats} g</li>
      </ul>
      <p>${trainingDay.note}</p>
    </article>
    <article class="macro-card">
      <span class="eyebrow">Rest Day</span>
      <strong>${restDay.calories} kcal</strong>
      <ul>
        <li>Protein: ${restDay.protein} g</li>
        <li>Carbs: ${restDay.carbs} g</li>
        <li>Fats: ${restDay.fats} g</li>
      </ul>
      <p>${restDay.note}</p>
    </article>
  `;
}

function renderCoachingNotes() {
  const notesEl = document.getElementById("coaching-notes");
  if (!notesEl) return;

  const metrics = calculateMetrics(state.profile);
  const frequencyNote = recommendedDaysFromExperience(state.profile.experience);
  const weeklyHeadline = getWeeklyAdjustmentHeadline();
  notesEl.innerHTML = [
    coachingTip("Compounds work best with one hard top set around RPE 8-9, then one or two back-off sets 5-10% lighter."),
    coachingTip("Most accessory work grows well in the 6-15 rep range with 0-3 reps in reserve instead of constant all-out failure."),
    coachingTip(`${metrics.goalNote} Try to keep weekly scale change around ${metrics.rateNote}.`),
    coachingTip(`Based on your current experience level, LiftLogic would usually start you around ${frequencyNote} training days per week.`),
    coachingTip(`<strong>Weekly adjustment:</strong> ${weeklyHeadline}`),
  ].join("");
}

function initDashboardGenerator() {
  const modeInputs = document.querySelectorAll("input[name='mode']");
  const manualOptions = document.getElementById("manualOptions");
  const generateButton = document.getElementById("generate-plan");
  const regenerateButton = document.getElementById("regenerate-sets");
  const splitChoice = document.getElementById("splitChoice");
  if (!modeInputs.length || !manualOptions || !generateButton) return;

  if (splitChoice) {
    splitChoice.value = String(state.profile.trainingDays || recommendedDaysFromExperience(state.profile.experience));
  }

  const syncMode = () => {
    const manual = document.querySelector("input[name='mode'][value='manual']").checked;
    manualOptions.classList.toggle("is-hidden", !manual);
  };

  modeInputs.forEach((input) => input.addEventListener("change", syncMode));
  generateButton.addEventListener("click", handleGeneratePlan);
  if (regenerateButton) {
    regenerateButton.addEventListener("click", () => {
      state.planVariantSeed += 1;
      state.generatedOverrides = {};
      persistState();
      handleGeneratePlan();
    });
  }
  syncMode();
  handleGeneratePlan();
}

function handleGeneratePlan() {
  const container = document.getElementById("workoutOutput");
  if (!container) return;

  const mode = document.querySelector("input[name='mode']:checked").value;
  let days = 4;

  if (mode === "manual") {
    days = Number(document.getElementById("splitChoice").value);
  } else {
    days = recommendedDaysFromExperience(state.profile.experience);
  }

  state.profile.trainingDays = days;

  const plan = generateWorkout(days, state.profile.goal, state.profile.experience);
  state.generatedPlan = plan;
  persistState();
  const splitSummary = getSplitSummary(days);
  container.innerHTML = `
    <div class="plan-summary">
      <span class="plan-chip">${days} training days</span>
      <span class="plan-chip">${splitSummary.name}</span>
      <span class="plan-chip">Hybrid sets</span>
      <p class="plan-note">${mode === "manual" ? "Manual split selected." : "Auto-generated from your current experience level."} ${splitSummary.note} LiftLogic suggests sets and reps first, and you can edit any field below to make it your own.</p>
    </div>
    ${plan.map((day, index) => renderGeneratedDay(day, index)).join("")}
  `;
  bindGeneratedPlanInputs(container);
  renderDashboardOverview();
}

function bindGeneratedPlanInputs(container) {
  container.querySelectorAll(".set-input").forEach((input) => {
    input.addEventListener("change", (event) => {
      const key = event.target.dataset.planKey;
      const value = event.target.value.trim();

      if (!value) {
        delete state.generatedOverrides[key];
      } else {
        state.generatedOverrides[key] = value;
      }

      persistState();
    });
  });
}

function initWeeklyAdjustments() {
  const form = document.getElementById("checkin-form");
  const output = document.getElementById("adjustment-output");
  const history = document.getElementById("progress-history");
  const logButton = document.getElementById("log-week");
  const weeklyWeight = document.getElementById("weekly-weight");
  const energyLevel = document.getElementById("energy-level");
  if (!form || !output) return;

  const previousWeight = document.getElementById("last-week-weight");
  const currentWeight = document.getElementById("current-week-weight");
  const performance = document.getElementById("performance-trend");
  const recovery = document.getElementById("recovery-score");
  const adherence = document.getElementById("adherence-score");

  previousWeight.value = state.weeklyCheckin.previousWeight;
  currentWeight.value = state.weeklyCheckin.currentWeight;
  performance.value = state.weeklyCheckin.performance;
  recovery.value = state.weeklyCheckin.recovery;
  adherence.value = state.weeklyCheckin.adherence;
  if (weeklyWeight) {
    weeklyWeight.value = state.weeklyCheckin.currentWeight || state.profile.weight;
  }

  const render = () => {
    state.weeklyCheckin = {
      previousWeight: Number(previousWeight.value) || state.profile.weight,
      currentWeight: Number(currentWeight.value) || state.profile.weight,
      performance: performance.value,
      recovery: recovery.value,
      adherence: adherence.value,
    };

    persistState();
    renderWeeklyAdjustment(output);
    renderProgressHistory(history);
    renderProgressChart();
    renderCoachSignals();
    renderDashboardOverview();
    renderCoachingNotes();
  };

  if (logButton && weeklyWeight && energyLevel) {
    logButton.addEventListener("click", () => {
      const weight = Number(weeklyWeight.value);
      const energy = Number(energyLevel.value);

      if (!weight) return;

      state.progress.weights.push(weight);
      state.progress.labels.push(new Intl.DateTimeFormat("en-US", { month: "short", day: "numeric" }).format(new Date()));
      if (energy) {
        state.progress.energy.push(Math.max(1, Math.min(10, energy)));
      }

      state.progress.weights = state.progress.weights.slice(-8);
      state.progress.energy = state.progress.energy.slice(-8);
      state.progress.labels = state.progress.labels.slice(-8);

      const previousLogged = state.progress.weights.length > 1
        ? state.progress.weights[state.progress.weights.length - 2]
        : state.weeklyCheckin.previousWeight;

      state.weeklyCheckin.previousWeight = previousLogged || weight;
      state.weeklyCheckin.currentWeight = weight;
      previousWeight.value = state.weeklyCheckin.previousWeight;
      currentWeight.value = weight;
      weeklyWeight.value = weight;
      energyLevel.value = "";

      persistState();
      renderWeeklyAdjustment(output);
      renderProgressHistory(history);
      renderProgressChart();
      renderCoachSignals();
      renderDashboardOverview();
      renderCoachingNotes();
    });
  }

  form.addEventListener("input", render);
  form.addEventListener("change", render);
  render();
}

function renderWeeklyAdjustment(output) {
  const checkin = state.weeklyCheckin;
  const recommendation = getWeeklyAdjustmentRecommendation(state.profile, checkin);

  output.innerHTML = `
    <article class="adjustment-card">
      <span class="adjustment-kpi">${recommendation.weightChangeLabel}</span>
      <span class="adjustment-kpi">${recommendation.rateLabel}</span>
      <span class="adjustment-kpi">${recommendation.energyLabel}</span>
      <h3>${recommendation.title}</h3>
      <p>${recommendation.summary}</p>
    </article>
    <article class="adjustment-card">
      <strong>What to do next week</strong>
      <ul>
        ${recommendation.actions.map((action) => `<li>${action}</li>`).join("")}
      </ul>
    </article>
    <article class="adjustment-card">
      <strong>Why LiftLogic is recommending this</strong>
      <ul>
        ${recommendation.explanations.map((item) => `<li>${item}</li>`).join("")}
      </ul>
    </article>
  `;
}

function renderProgressHistory(history) {
  if (!history) return;

  const weightLogs = state.progress.weights || [];
  const energyLogs = state.progress.energy || [];
  const labels = getProgressLabels(weightLogs.length);

  if (!weightLogs.length) {
    history.innerHTML = '<p class="progress-history-empty">No weekly logs yet. Save your body weight and energy to unlock trend-based adjustments.</p>';
    return;
  }

  const items = weightLogs
    .map((weight, index) => {
      const energy = energyLogs[index];
      const weekLabel = labels[index] || `Week ${index + 1}`;
      return `
        <div class="history-row">
          <strong>${weekLabel}</strong>
          <span>${weight.toFixed(1)} lb${energy ? ` • Energy ${energy}/10` : ""}</span>
        </div>
      `;
    })
    .reverse()
    .join("");

  history.innerHTML = `
    <div class="history-header">
      <strong>Recent logs</strong>
      <span>${weightLogs.length} saved week${weightLogs.length === 1 ? "" : "s"}</span>
    </div>
    <div class="history-list">${items}</div>
  `;
}

function getProgressLabels(count) {
  const labels = state.progress.labels || [];
  return Array.from({ length: count }, (_, index) => labels[index] || `Week ${index + 1}`);
}

function renderProgressChart() {
  const canvas = document.getElementById("progressChart");
  const emptyState = document.getElementById("progress-chart-empty");
  if (!canvas) return;

  const weightLogs = state.progress.weights || [];
  const labels = getProgressLabels(weightLogs.length);

  if (progressChartInstance) {
    progressChartInstance.destroy();
    progressChartInstance = null;
  }

  if (!weightLogs.length || typeof Chart === "undefined") {
    canvas.classList.add("is-hidden");
    if (emptyState) {
      emptyState.textContent = !weightLogs.length
        ? "Log weekly body weight to unlock your trend chart."
        : "Chart library unavailable.";
      emptyState.classList.remove("is-hidden");
    }
    return;
  }

  canvas.classList.remove("is-hidden");
  if (emptyState) {
    emptyState.classList.add("is-hidden");
  }

  progressChartInstance = new Chart(canvas, {
    type: "line",
    data: {
      labels,
      datasets: [
        {
          label: "Body weight",
          data: weightLogs,
          borderColor: "#22c55e",
          backgroundColor: "rgba(34, 197, 94, 0.14)",
          fill: true,
          tension: 0.32,
          pointRadius: 4,
          pointHoverRadius: 5,
          pointBackgroundColor: "#3b82f6",
          pointBorderWidth: 0,
        },
      ],
    },
    options: {
      responsive: true,
      maintainAspectRatio: false,
      plugins: {
        legend: {
          labels: {
            color: "#e2e8f0",
          },
        },
      },
      scales: {
        x: {
          ticks: {
            color: "#94a3b8",
          },
          grid: {
            color: "rgba(148, 163, 184, 0.08)",
          },
        },
        y: {
          ticks: {
            color: "#94a3b8",
          },
          grid: {
            color: "rgba(148, 163, 184, 0.08)",
          },
        },
      },
    },
  });
}

function getProgressTrendData(profile, checkin) {
  const weights = state.progress.weights || [];
  const energyLogs = state.progress.energy || [];

  if (weights.length >= 4) {
    const previousAverage = (Number(weights[weights.length - 4]) + Number(weights[weights.length - 3])) / 2;
    const currentAverage = (Number(weights[weights.length - 2]) + Number(weights[weights.length - 1])) / 2;
    const difference = currentAverage - previousAverage;
    const rate = previousAverage ? (difference / previousAverage) * 100 : 0;
    const avgEnergy = energyLogs.length
      ? energyLogs.slice(-4).reduce((sum, value) => sum + Number(value || 0), 0) / Math.min(energyLogs.length, 4)
      : null;

    return {
      previousWeight: previousAverage,
      currentWeight: currentAverage,
      difference,
      rate,
      avgEnergy,
      source: "2-week trend",
      historyCount: weights.length,
    };
  }

  if (weights.length >= 2) {
    const previousWeight = Number(weights[weights.length - 2]) || profile.weight;
    const currentWeight = Number(weights[weights.length - 1]) || profile.weight;
    const difference = currentWeight - previousWeight;
    const rate = previousWeight ? (difference / previousWeight) * 100 : 0;
    const avgEnergy = energyLogs.length
      ? energyLogs.slice(-3).reduce((sum, value) => sum + Number(value || 0), 0) / Math.min(energyLogs.length, 3)
      : null;

    return {
      previousWeight,
      currentWeight,
      difference,
      rate,
      avgEnergy,
      source: "logged trend",
      historyCount: weights.length,
    };
  }

  const previousWeight = Number(checkin.previousWeight) || profile.weight;
  const currentWeight = Number(checkin.currentWeight) || profile.weight;
  const difference = currentWeight - previousWeight;
  const rate = previousWeight ? (difference / previousWeight) * 100 : 0;

  return {
    previousWeight,
    currentWeight,
    difference,
    rate,
    avgEnergy: null,
    source: "check-in only",
    historyCount: 0,
  };
}

function getWeeklyAdjustmentHeadline() {
  const recommendation = getWeeklyAdjustmentRecommendation(state.profile, state.weeklyCheckin);
  return `${recommendation.title}. ${recommendation.summary}`;
}

function getWeeklyAdjustmentRecommendation(profile, checkin) {
  const trend = getProgressTrendData(profile, checkin);
  const difference = trend.difference;
  const rate = trend.rate;
  const metrics = calculateMetrics(profile);
  const adherence = checkin.adherence;
  const performance = checkin.performance;
  const recovery = checkin.recovery;
  const avgEnergy = trend.avgEnergy;
  const completionRate = getWorkoutCompletionRate();
  const goodExecution = adherence === "high" && completionRate >= 80;

  const weightChangeLabel = `${difference >= 0 ? "+" : ""}${difference.toFixed(1)} lb this week`;
  const rateLabel = `${difference >= 0 ? "+" : ""}${rate.toFixed(2)}% body weight`;
  const energyLabel = avgEnergy ? `Avg energy ${avgEnergy.toFixed(1)}/10` : "Energy not logged";

  let title = "Hold your calories steady";
  let summary = "Your current trend is close enough to target that the next best move is to stay consistent and let another week of data come in.";
  let actions = [
    `Keep calories around ${metrics.targetCalories} per day.`,
    "Repeat the same split and try to progress 1 to 2 lifts.",
  ];
  let explanations = [];

  if (profile.goal === "bulk") {
    const tooSlow = rate < 0.18;
    const tooFast = rate > 0.65;
    const goodGain = rate >= 0.2 && rate <= 0.55;

    if (tooSlow && goodExecution && performance !== "up") {
      title = "Increase calories slightly";
      summary = "Your scale trend and gym performance both suggest you need a little more fuel to keep a lean bulk moving.";
      actions = [
        `Add 150 calories per day on top of your ${metrics.targetCalories} calorie target.`,
        "Keep protein steady and place most of the extra food around training.",
        "Try to beat last week on your first compound lift if recovery stays good.",
      ];
    } else if (tooFast) {
      title = "Trim calories slightly";
      summary = "You are gaining faster than a clean muscle-gain pace, so a small reduction should improve the quality of the gain.";
      actions = [
        `Reduce calories by 150 calories per day from your ${metrics.targetCalories} target.`,
        "Keep compounds heavy and cut fluff volume before cutting effort.",
        "Aim to keep weekly gain closer to 0.25 to 0.5% of body weight.",
      ];
    } else if (goodGain && avgEnergy && avgEnergy >= 7 && completionRate >= 80) {
      title = "Keep calories steady and push intensity";
      summary = "Your bulk is moving at a good pace and recovery markers look strong, so the best move is to keep food the same and push performance.";
      actions = [
        `Hold calories at about ${metrics.targetCalories} per day.`,
        "Push one extra rep or a small load increase on your first primary lift this week.",
        "Keep accessory work around the same volume unless recovery starts slipping.",
      ];
    }

    explanations = [
      `For a lean bulk, LiftLogic is looking for roughly 0.25 to 0.5% weekly gain. Your current trend is ${rate.toFixed(2)}% from your ${trend.source}.`,
      `Workout completion is ${completionRate}%, which helps decide whether calories or execution are the main lever.`,
      performance === "up"
        ? "Performance is rising, which supports keeping intensity high if recovery allows."
        : "Performance is not clearly rising yet, which makes nutrition and recovery more important decision points.",
    ];
  }

  if (profile.goal === "cut") {
    const tooSlow = rate > -0.25;
    const tooFast = rate < -1.0;
    const goodLoss = rate <= -0.45 && rate >= -0.85;

    if (tooSlow && goodExecution) {
      title = "Tighten the deficit slightly";
      summary = "You have been consistent, but fat loss is not moving enough, so a small calorie drop should restart progress without crushing performance.";
      actions = [
        `Reduce calories by 150 calories per day from your ${metrics.targetCalories} target.`,
        "Keep protein high and place carbs around training sessions.",
        "Hold training intensity steady while you watch the next 2 weeks of trend data.",
      ];
    } else if (tooSlow && completionRate < 80) {
      title = "Fix consistency before cutting harder";
      summary = "The scale is not moving fast, but execution has room to improve, so the first win is better consistency rather than a harsher deficit.";
      actions = [
        `Keep calories around ${metrics.targetCalories} per day for now.`,
        "Aim to complete at least 80% of planned training and hit protein every day.",
        "Recheck the next 2 weeks before changing calories again.",
      ];
    } else if (tooFast || recovery === "poor") {
      title = "Ease the deficit a little";
      summary = "Fat loss is moving fast enough that recovery could start slipping, so slowing the rate should help you keep more muscle and training quality.";
      actions = [
        `Add 100-150 calories per day to your current ${metrics.targetCalories} target.`,
        "Keep compounds in and stop chasing extra fatigue from accessories.",
        "Use the extra recovery to maintain performance while the cut continues.",
      ];
    } else if (goodLoss && avgEnergy && avgEnergy >= 7 && completionRate >= 80) {
      title = "Keep the cut steady";
      summary = "The trend is right where it should be and your recovery markers still look decent, so the best move is to stay the course.";
      actions = [
        `Hold calories at about ${metrics.targetCalories} per day.`,
        "Keep steps and training structure consistent so the trend stays predictable.",
        "Use the extra confidence to push quality reps rather than more fatigue.",
      ];
    }

    explanations = [
      `For fat loss, LiftLogic is looking for roughly 0.5 to 0.75% body weight loss per week. Your current trend is ${rate.toFixed(2)}% from your ${trend.source}.`,
      `Workout completion is ${completionRate}%, which helps separate a real plateau from inconsistent execution.`,
      recovery === "poor"
        ? "Recovery is already strained, so a larger deficit would likely cost training quality."
        : "Recovery is not severely compromised, which means only small changes are needed when the trend is off.",
    ];
  }

  if (profile.goal === "maintain") {
    const drifting = Math.abs(rate) > 0.35;

    if (drifting && goodExecution) {
      title = difference > 0 ? "Slightly reduce calories" : "Slightly increase calories";
      summary = "Your body weight is drifting away from maintenance, so a small change should bring you back toward a stable trend.";
      actions = [
        difference > 0
          ? `Reduce calories by about 100-150 per day from ${metrics.targetCalories}.`
          : `Increase calories by about 100-150 per day from ${metrics.targetCalories}.`,
        "Keep training volume steady and use performance as the tie-breaker.",
        "Recheck the trend over the next 2 weeks before making another change.",
      ];
    } else if (completionRate >= 80 && performance === "up") {
      title = "Hold steady and push performance";
      summary = "Your body weight is stable enough and gym performance is moving up, so the best move is to leave nutrition alone and train hard.";
      actions = [
        `Keep calories around ${metrics.targetCalories} per day.`,
        "Use this week to push a small load or rep jump on your main lifts.",
        "Only change food if the next 2 weeks drift away from maintenance.",
      ];
    }

    explanations = [
      `Maintenance usually means staying within about plus or minus 0.25 to 0.35% each week. Your current trend is ${rate.toFixed(2)}% from your ${trend.source}.`,
      `Workout completion is ${completionRate}%, which helps show whether stable weight is coming from the plan or just low execution.`,
      performance === "up"
        ? "Performance is improving, which is a good sign your current intake is supporting training."
        : "Performance is not clearly improving, so the recommendation stays conservative and recovery-aware.",
    ];
  }

  if ((avgEnergy && avgEnergy < 5) || completionRate < 65) {
    actions = [
      actions[0],
      "Reduce weekly training volume slightly or add one more rest day to improve recovery and session quality.",
      ...actions.slice(1),
    ].slice(0, 3);
    explanations.push(
      avgEnergy && avgEnergy < 5
        ? `Your recent logged energy is ${avgEnergy.toFixed(1)}/10, which is low enough to justify a fatigue-management adjustment.`
        : `Your workout completion is only ${completionRate}%, which suggests recovery or consistency is limiting progress more than calories right now.`
    );
  }

  if (adherence !== "high") {
    actions = [
      actions[0],
      "Prioritize hitting your calories and protein consistently for 6 to 7 days before making bigger changes.",
      ...actions.slice(1),
    ].slice(0, 3);
  }

  if (!trend.historyCount) {
    explanations.unshift("You do not have enough saved weekly data yet, so this recommendation is using the current check-in form instead of a longer trend.");
  } else {
    explanations.unshift(`This recommendation is using ${trend.source} logic from your last ${Math.min(trend.historyCount, 8)} saved weekly log${trend.historyCount === 1 ? "" : "s"}.`);
  }

  return {
    title,
    summary,
    actions,
    explanations,
    weightChangeLabel,
    rateLabel,
    energyLabel,
  };
}

function recommendedDaysFromExperience(experience) {
  return {
    beginner: 3,
    intermediate: 4,
    advanced: 5,
  }[experience] || 4;
}

function createTemplateExercise(name, category) {
  return { name, category };
}

function getSplitSummary(days) {
  if (days === 3) {
    return {
      name: "Full Body",
      note: "Each session hits the whole body so beginners can practice the main lifts more often without excessive fatigue.",
    };
  }

  if (days === 4) {
    return {
      name: "Upper / Lower",
      note: "Upper and lower days balance frequency and recovery well for most intermediate lifters.",
    };
  }

  if (days === 5) {
    return {
      name: "Push Pull Legs + Upper / Lower",
      note: "This adds hypertrophy-friendly volume while still keeping recovery manageable across the week.",
    };
  }

  return {
    name: "Push Pull Legs x2",
    note: "A six-day split works best when recovery, sleep, and nutrition are already consistent.",
  };
}

function getExerciseVariation(name) {
  const rotationIndex = state.planVariantSeed % 2;
  const variations = {
    "Bench Press": ["Bench Press", "Paused Bench Press"],
    "Incline Bench Press": ["Incline Bench Press", "Incline Smith Press"],
    "Chest Supported Row": ["Chest Supported Row", "Seal Row"],
    "Lat Pulldown": ["Lat Pulldown", "Neutral Grip Pulldown"],
    "Back Squat": ["Back Squat", "High-Bar Back Squat"],
    "Romanian Deadlift": ["Romanian Deadlift", "Dumbbell Romanian Deadlift"],
    "Lateral Raise": ["Lateral Raise", "Cable Lateral Raise"],
  };

  if (!variations[name]) return name;
  return variations[name][rotationIndex % variations[name].length];
}

function getSetRepPrescription(category, goal, experience) {
  const advancedBonus = experience === "advanced" ? 1 : 0;

  const guide = {
    primary: {
      sets: 3 + advancedBonus,
      reps: goal === "cut" ? "5-7" : "5-8",
      rpe: "8",
      rest: "2-3 min",
      progression: "Add load next week if every set lands at the top of the rep range.",
    },
    compound: {
      sets: 3,
      reps: goal === "bulk" ? "8-12" : "6-10",
      rpe: "7-8",
      rest: "90-120 sec",
      progression: "Add reps first, then make a small weight jump once all sets are clean.",
    },
    accessory: {
      sets: 3,
      reps: "10-15",
      rpe: "8-9",
      rest: "60-90 sec",
      progression: "Keep the weight steady until you own the top end of the range.",
    },
    isolation: {
      sets: experience === "beginner" ? 2 : 3,
      reps: "12-15",
      rpe: "8-9",
      rest: "45-75 sec",
      progression: "Chase smooth reps and tension before increasing load.",
    },
    calves: {
      sets: 4,
      reps: "12-20",
      rpe: "9",
      rest: "45-60 sec",
      progression: "Add reps before load and pause at the stretch each set.",
    },
  };

  return guide[category] || guide.compound;
}

function applyPrescription(exercises, goal, experience) {
  return exercises.map((exercise) => {
    const prescription = getSetRepPrescription(exercise.category, goal, experience);
    return {
      ...exercise,
      name: getExerciseVariation(exercise.name),
      sets: prescription.sets,
      reps: prescription.reps,
      rpe: prescription.rpe,
      rest: prescription.rest,
      progression: prescription.progression,
    };
  });
}

function generateWorkout(days, goal, experience) {
  const templates = {
    3: [
      {
        day: "Full Body A",
        focus: "Squat strength, horizontal press, and upper-back basics.",
        exercises: [
          createTemplateExercise("Back Squat", "primary"),
          createTemplateExercise("Bench Press", "primary"),
          createTemplateExercise("Chest Supported Row", "compound"),
          createTemplateExercise("Romanian Deadlift", "compound"),
          createTemplateExercise("Lateral Raise", "isolation"),
          createTemplateExercise("Cable Pushdown", "isolation"),
        ],
      },
      {
        day: "Full Body B",
        focus: "Hip hinge strength with vertical pressing and pulling.",
        exercises: [
          createTemplateExercise("Deadlift", "primary"),
          createTemplateExercise("Overhead Press", "compound"),
          createTemplateExercise("Lat Pulldown", "compound"),
          createTemplateExercise("Bulgarian Split Squat", "compound"),
          createTemplateExercise("Hamstring Curl", "accessory"),
          createTemplateExercise("EZ Bar Curl", "isolation"),
        ],
      },
      {
        day: "Full Body C",
        focus: "Quad bias with extra chest, back, and calf volume.",
        exercises: [
          createTemplateExercise("Hack Squat", "primary"),
          createTemplateExercise("Incline Dumbbell Press", "compound"),
          createTemplateExercise("Seated Cable Row", "compound"),
          createTemplateExercise("Leg Press", "compound"),
          createTemplateExercise("Rear Delt Fly", "isolation"),
          createTemplateExercise("Standing Calf Raise", "calves"),
        ],
      },
    ],
    4: [
      {
        day: "Upper 1",
        focus: "Chest, back, and shoulder strength.",
        exercises: [
          createTemplateExercise("Bench Press", "primary"),
          createTemplateExercise("Weighted Pull-Up", "primary"),
          createTemplateExercise("Incline Dumbbell Press", "compound"),
          createTemplateExercise("Chest Supported Row", "compound"),
          createTemplateExercise("Lateral Raise", "isolation"),
          createTemplateExercise("Cable Pushdown", "isolation"),
        ],
      },
      {
        day: "Lower 1",
        focus: "Heavy quads with hamstring support.",
        exercises: [
          createTemplateExercise("Back Squat", "primary"),
          createTemplateExercise("Romanian Deadlift", "compound"),
          createTemplateExercise("Leg Press", "compound"),
          createTemplateExercise("Hamstring Curl", "accessory"),
          createTemplateExercise("Leg Extension", "accessory"),
          createTemplateExercise("Standing Calf Raise", "calves"),
        ],
      },
      {
        day: "Upper 2",
        focus: "Upper-body hypertrophy with more shoulder and arm work.",
        exercises: [
          createTemplateExercise("Overhead Press", "primary"),
          createTemplateExercise("Seated Cable Row", "compound"),
          createTemplateExercise("Lat Pulldown", "compound"),
          createTemplateExercise("Machine Chest Press", "accessory"),
          createTemplateExercise("Face Pull", "isolation"),
          createTemplateExercise("Hammer Curl", "isolation"),
        ],
      },
      {
        day: "Lower 2",
        focus: "Posterior-chain emphasis with unilateral work.",
        exercises: [
          createTemplateExercise("Deadlift", "primary"),
          createTemplateExercise("Bulgarian Split Squat", "compound"),
          createTemplateExercise("Hip Thrust", "compound"),
          createTemplateExercise("Leg Curl", "accessory"),
          createTemplateExercise("Walking Lunge", "accessory"),
          createTemplateExercise("Seated Calf Raise", "calves"),
        ],
      },
    ],
    5: [
      {
        day: "Push",
        focus: "Heavy pressing with delt and triceps support.",
        exercises: [
          createTemplateExercise("Incline Bench Press", "primary"),
          createTemplateExercise("Machine Chest Press", "compound"),
          createTemplateExercise("Seated Dumbbell Shoulder Press", "compound"),
          createTemplateExercise("Cable Fly", "accessory"),
          createTemplateExercise("Lateral Raise", "isolation"),
          createTemplateExercise("Overhead Triceps Extension", "isolation"),
        ],
      },
      {
        day: "Pull",
        focus: "Upper-back thickness and vertical pulling.",
        exercises: [
          createTemplateExercise("Weighted Pull-Up", "primary"),
          createTemplateExercise("Chest Supported Row", "compound"),
          createTemplateExercise("Lat Pulldown", "compound"),
          createTemplateExercise("Rear Delt Fly", "isolation"),
          createTemplateExercise("Face Pull", "isolation"),
          createTemplateExercise("Incline Curl", "isolation"),
        ],
      },
      {
        day: "Legs",
        focus: "Heavy lower body with quad priority.",
        exercises: [
          createTemplateExercise("Hack Squat", "primary"),
          createTemplateExercise("Bulgarian Split Squat", "compound"),
          createTemplateExercise("Romanian Deadlift", "compound"),
          createTemplateExercise("Hamstring Curl", "accessory"),
          createTemplateExercise("Leg Extension", "accessory"),
          createTemplateExercise("Standing Calf Raise", "calves"),
        ],
      },
      {
        day: "Upper",
        focus: "Balanced upper-body volume and pump work.",
        exercises: [
          createTemplateExercise("Flat Dumbbell Press", "compound"),
          createTemplateExercise("Seated Cable Row", "compound"),
          createTemplateExercise("Machine Shoulder Press", "accessory"),
          createTemplateExercise("Straight-Arm Pulldown", "accessory"),
          createTemplateExercise("Cable Lateral Raise", "isolation"),
          createTemplateExercise("Cable Curl", "isolation"),
        ],
      },
      {
        day: "Lower",
        focus: "Posterior-chain bias with extra unilateral volume.",
        exercises: [
          createTemplateExercise("Romanian Deadlift", "primary"),
          createTemplateExercise("Front Squat", "compound"),
          createTemplateExercise("Hip Thrust", "compound"),
          createTemplateExercise("Leg Curl", "accessory"),
          createTemplateExercise("Walking Lunge", "accessory"),
          createTemplateExercise("Seated Calf Raise", "calves"),
        ],
      },
    ],
    6: [
      {
        day: "Push 1",
        focus: "Strength-focused chest and triceps.",
        exercises: [
          createTemplateExercise("Bench Press", "primary"),
          createTemplateExercise("Incline Dumbbell Press", "compound"),
          createTemplateExercise("Seated Dumbbell Shoulder Press", "compound"),
          createTemplateExercise("Cable Fly", "accessory"),
          createTemplateExercise("Lateral Raise", "isolation"),
          createTemplateExercise("Cable Pushdown", "isolation"),
        ],
      },
      {
        day: "Pull 1",
        focus: "Heavy rows and upper-back strength.",
        exercises: [
          createTemplateExercise("Weighted Pull-Up", "primary"),
          createTemplateExercise("Barbell Row", "primary"),
          createTemplateExercise("Lat Pulldown", "compound"),
          createTemplateExercise("Face Pull", "isolation"),
          createTemplateExercise("Incline Curl", "isolation"),
          createTemplateExercise("Hammer Curl", "isolation"),
        ],
      },
      {
        day: "Legs 1",
        focus: "Quad-dominant strength work.",
        exercises: [
          createTemplateExercise("Back Squat", "primary"),
          createTemplateExercise("Hack Squat", "compound"),
          createTemplateExercise("Romanian Deadlift", "compound"),
          createTemplateExercise("Leg Extension", "accessory"),
          createTemplateExercise("Hamstring Curl", "accessory"),
          createTemplateExercise("Standing Calf Raise", "calves"),
        ],
      },
      {
        day: "Push 2",
        focus: "Higher-volume chest, shoulders, and triceps.",
        exercises: [
          createTemplateExercise("Machine Chest Press", "compound"),
          createTemplateExercise("Incline Smith Press", "compound"),
          createTemplateExercise("Machine Shoulder Press", "accessory"),
          createTemplateExercise("Cable Lateral Raise", "isolation"),
          createTemplateExercise("Overhead Triceps Extension", "isolation"),
          createTemplateExercise("Cable Fly", "accessory"),
        ],
      },
      {
        day: "Pull 2",
        focus: "Lat bias with rear-delt and biceps volume.",
        exercises: [
          createTemplateExercise("Chest Supported Row", "compound"),
          createTemplateExercise("Neutral Grip Pulldown", "compound"),
          createTemplateExercise("Single-Arm Cable Row", "accessory"),
          createTemplateExercise("Rear Delt Fly", "isolation"),
          createTemplateExercise("EZ Bar Curl", "isolation"),
          createTemplateExercise("Hammer Curl", "isolation"),
        ],
      },
      {
        day: "Legs 2",
        focus: "Hamstrings, glutes, and single-leg volume.",
        exercises: [
          createTemplateExercise("Deadlift", "primary"),
          createTemplateExercise("Bulgarian Split Squat", "compound"),
          createTemplateExercise("Hip Thrust", "compound"),
          createTemplateExercise("Leg Curl", "accessory"),
          createTemplateExercise("Walking Lunge", "accessory"),
          createTemplateExercise("Seated Calf Raise", "calves"),
        ],
      },
    ],
  };

  const split = templates[Math.max(3, Math.min(days, 6))] || templates[4];

  return split.map((day) => ({
    ...day,
    goal,
    exercises: applyPrescription(day.exercises, goal, experience),
  }));
}

function renderGeneratedDay(day, index) {
  const repGuide = {
    cut: "Keep intensity high, use only the volume you can recover from, and protect performance.",
    maintain: "Train hard enough to improve skill and strength without turning every session into fatigue debt.",
    bulk: "Push progressive overload while keeping 1 to 2 reps in reserve on most hard work.",
  }[day.goal];

  return `
    <article class="plan-card">
      <h3>Day ${index + 1} - ${day.day}</h3>
      <p class="plan-focus">${day.focus}</p>
      <p class="plan-note">${repGuide}</p>
      <ul class="exercise-prescription-list">
        ${day.exercises
          .map((exercise, exerciseIndex) => {
            const planKey = `${index}-${exerciseIndex}`;
            const setScheme = state.generatedOverrides[planKey] || `${exercise.sets}x${exercise.reps}`;
            return `
              <li class="exercise-prescription">
                <div class="exercise-main">
                  <strong>${exercise.name}</strong>
                  <span>${exercise.sets} sets x ${exercise.reps} reps • RPE ${exercise.rpe}</span>
                  <div class="set-editor">
                    <label for="set-${planKey}">Edit sets and reps</label>
                    <input id="set-${planKey}" class="set-input" type="text" data-plan-key="${planKey}" value="${setScheme}" placeholder="3x8-10" />
                  </div>
                </div>
                <div class="exercise-support">
                  <span>Rest ${exercise.rest}</span>
                  <small>${exercise.progression}</small>
                </div>
              </li>
            `;
          })
          .join("")}
      </ul>
    </article>
  `;
}

function renderNutritionPage() {
  fillList("protein-list", nutritionData.proteins);
  fillList("booster-list", nutritionData.boosters);
  fillList("carb-list", nutritionData.carbs);
  fillList("fat-list", nutritionData.fats);
  fillList("supplement-list", nutritionData.supplements);
  fillList("timing-list", nutritionData.supplementTiming);

  const mealsEl = document.getElementById("meal-list");
  mealsEl.innerHTML = nutritionData.meals
    .map(
      (meal) => `
        <article class="meal-card">
          <strong>${meal.name}</strong>
          <p>${meal.details}</p>
          <span>${meal.macros}</span>
        </article>
      `
    )
    .join("");
}

function fillList(id, items) {
  const target = document.getElementById(id);
  if (!target) return;
  target.innerHTML = items.map((item) => `<li>${item}</li>`).join("");
}

function initOneRepMaxCalculator() {
  const weightInput = document.getElementById("orm-weight");
  const repsInput = document.getElementById("orm-reps");
  const result = document.getElementById("orm-result");
  if (!weightInput || !repsInput || !result) return;

  const render = () => {
    const weight = Number(weightInput.value) || 0;
    const reps = Number(repsInput.value) || 0;
    if (!weight || !reps) {
      result.textContent = "Enter a lifted weight and reps to estimate your 1RM.";
      return;
    }

    const estimated = Math.round(weight * (1 + reps / 30));
    result.innerHTML = `<strong>${estimated} lb</strong><span>Estimated 1RM using the Epley formula.</span>`;
  };

  weightInput.addEventListener("input", render);
  repsInput.addEventListener("input", render);
  render();
}

function initPlateCalculator() {
  const totalInput = document.getElementById("plate-total");
  const barInput = document.getElementById("plate-bar");
  const result = document.getElementById("plate-result");
  if (!totalInput || !barInput || !result) return;

  const render = () => {
    const total = Number(totalInput.value) || 0;
    const bar = Number(barInput.value) || 0;
    const sideWeight = (total - bar) / 2;
    if (sideWeight < 0 || !total) {
      result.textContent = "Enter a target barbell weight.";
      return;
    }

    const plates = [45, 35, 25, 10, 5, 2.5];
    let remaining = sideWeight;
    const stack = [];

    plates.forEach((plate) => {
      const count = Math.floor(remaining / plate + 1e-9);
      if (count > 0) {
        stack.push(`${count} x ${plate}`);
        remaining -= count * plate;
      }
    });

    result.innerHTML = `
      <strong>${sideWeight.toFixed(1)} lb per side</strong>
      <span>${stack.length ? stack.join(", ") : "No plates needed"}</span>
    `;
  };

  totalInput.addEventListener("input", render);
  barInput.addEventListener("input", render);
  render();
}

function initWorkoutPage() {
  const weekLabelInput = document.getElementById("week-label");
  const daysEl = document.getElementById("workout-days");
  const resetButton = document.getElementById("reset-tracker");
  const overviewEl = document.getElementById("tracker-overview");

  if (!weekLabelInput || !daysEl || !resetButton || !overviewEl) return;

  weekLabelInput.value = state.weekLabel;
  weekLabelInput.addEventListener("input", (event) => {
    state.weekLabel = event.target.value;
    persistState();
    renderWorkoutPage(daysEl, overviewEl);
  });

  resetButton.addEventListener("click", () => {
    state.tracker = {};
    persistState();
    renderWorkoutPage(daysEl, overviewEl);
  });

  renderWorkoutPage(daysEl, overviewEl);
}

function renderWorkoutPage(daysEl, overviewEl) {
  const completedSets = Object.values(state.tracker).filter((entry) => entry.weight || entry.reps).length;
  overviewEl.innerHTML = [
    metricCard("Week", state.weekLabel || "Not named"),
    metricCard("Logged sets", String(completedSets)),
    metricCard("Split", "6 days"),
  ].join("");

  daysEl.innerHTML = workoutDays
    .map((day, dayIndex) => {
      const exercisesHtml = day.exercises
        .map((exercise, exerciseIndex) => renderExercise(dayIndex, exerciseIndex, exercise))
        .join("");

      return `
        <article class="day-card">
          <div class="day-card-head">
            <div>
              <h3>${day.title}</h3>
              <p>${day.focus}</p>
            </div>
            <span class="day-pill">${state.weekLabel || "This week"}</span>
          </div>
          ${exercisesHtml}
        </article>
      `;
    })
    .join("");

  daysEl.querySelectorAll("input[data-track]").forEach((input) => {
    input.addEventListener("input", handleTrackerChange);
  });
}

function renderExercise(dayIndex, exerciseIndex, exercise) {
  const rows = exercise.sets
    .map((setName, setIndex) => {
      const key = `${dayIndex}-${exerciseIndex}-${setIndex}`;
      const saved = state.tracker[key] || { weight: "", reps: "" };

      return `
        <div class="set-row">
          <span>${setName}</span>
          <input type="text" placeholder="Weight" value="${saved.weight}" data-track="${key}" data-field="weight" />
          <input type="text" placeholder="Reps" value="${saved.reps}" data-track="${key}" data-field="reps" />
        </div>
      `;
    })
    .join("");

  return `
    <div class="exercise-block">
      <strong>${exercise.name}</strong>
      ${rows}
    </div>
  `;
}

function handleTrackerChange(event) {
  const key = event.target.dataset.track;
  const field = event.target.dataset.field;
  const entry = state.tracker[key] || { weight: "", reps: "" };
  entry[field] = event.target.value;
  state.tracker[key] = entry;
  persistState();
}

function calculateMetrics(profile) {
  const weightKg = profile.weight / 2.20462;
  const heightCm = ((profile.heightFeet * 12) + profile.heightInches) * 2.54;
  const base = profile.gender === "male"
    ? 10 * weightKg + 6.25 * heightCm - 5 * profile.age + 5
    : 10 * weightKg + 6.25 * heightCm - 5 * profile.age - 161;
  const maintenance = Math.round(base * profile.activity);

  let targetCalories = maintenance;
  let goalNote = "Maintenance is useful when you want stable recovery and cleaner performance trends.";
  let rateNote = "0 to 0.25% of body weight";

  if (profile.goal === "bulk") {
    targetCalories = maintenance + 250;
    goalNote = "A lean-bulk surplus tends to give the best muscle gain to fat gain balance.";
    rateNote = "0.25 to 0.5% of body weight";
  }

  if (profile.goal === "cut") {
    targetCalories = maintenance - 350;
    goalNote = "A moderate cut is usually much better for muscle retention than aggressive dieting.";
    rateNote = "0.5 to 0.75% of body weight";
  }

  const proteinMin = Math.round(profile.weight * 0.8);
  const proteinMax = Math.round(profile.weight * 1.0);
  const fatMin = Math.round(profile.weight * 0.3);
  const fatMax = Math.round(profile.weight * 0.4);
  const proteinCalories = proteinMax * 4;
  const fatCalories = fatMin * 9;
  const carbs = Math.max(0, Math.round((targetCalories - proteinCalories - fatCalories) / 4));
  const water = Math.round(profile.weight * 0.6);

  return {
    maintenance,
    targetCalories,
    proteinMin,
    proteinMax,
    fatMin,
    fatMax,
    carbs,
    water,
    goalNote,
    rateNote,
  };
}

function metricCard(label, value) {
  return `<article class="metric-card"><span>${label}</span><strong>${value}</strong></article>`;
}

function coachingTip(text) {
  return `<div class="coaching-tip"><p>${text}</p></div>`;
}

function goalLabel(goal) {
  return {
    bulk: "Lean bulk",
    cut: "Cut target",
    maintain: "Maintenance target",
  }[goal];
}
