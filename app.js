'use strict';

/* ============================================================
   قوة — App Logic
   Vanilla JS + localStorage
============================================================ */

// ── EXERCISE LIBRARY DATA ──────────────────────────────────
const EXERCISES_DB = [
  { id:'ex1',  name:'بنش برس | Bench Press',          nameEn:'Bench Press',          muscle:'chest',     equipment:'barbell',   difficulty:'intermediate', icon:'🏋️', steps:['استلقِ على المقعد المسطح، الظهر مستوٍ.','أمسك البار بعرض أوسع قليلاً من الكتف.','أنزل البار ببطء حتى يلامس الصدر.','ادفع البار للأعلى بشكل انفجاري.'], muscles:['الصدر الكبير','الأكتاف الأمامية','الترايسبس'] },
  { id:'ex2',  name:'دمبل برس | Dumbbell Press',       nameEn:'Dumbbell Bench Press', muscle:'chest',     equipment:'dumbbell',  difficulty:'intermediate', icon:'💪', steps:['استلقِ ممسكاً الدمبل على مستوى الصدر.','ادفع الدمبل للأعلى حتى يمتد الذراعان.','أنزل ببطء مع إحساس بالتمدد.'], muscles:['الصدر الكبير','الترايسبس'] },
  { id:'ex3',  name:'إنكلاين بنش برس | Incline Press', nameEn:'Incline Bench Press',  muscle:'chest',     equipment:'barbell',   difficulty:'intermediate', icon:'📐', steps:['اضبط المقعد على زاوية 30-45 درجة.','أمسك البار وأنزله نحو الجزء العلوي من الصدر.','ادفع للأعلى مع تقريب عضلات الصدر.'], muscles:['الصدر العلوي','الأكتاف'] },
  { id:'ex4',  name:'فلاي / فتحة الصدر | Fly',         nameEn:'Dumbbell Fly',         muscle:'chest',     equipment:'dumbbell',  difficulty:'beginner',     icon:'🦋', steps:['استلقِ ممسكاً الدمبل فوق الصدر.','أبعد الذراعين للجانب مع انحناء طفيف في الكوع.','أعِد الذراعين للوضع الابتدائي.'], muscles:['الصدر الكبير'] },
  { id:'ex5',  name:'عقلة / بول أب | Pull-up',         nameEn:'Pull-up',              muscle:'back',      equipment:'bodyweight', difficulty:'intermediate', icon:'🔝', steps:['أمسك العارضة بعرض الكتف.','اشد جسمك للأعلى حتى يتجاوز الذقن العارضة.','أنزل ببطء.'], muscles:['عضلة العريضة','ثنائية العضد'] },
  { id:'ex6',  name:'لات بول داون | Lat Pulldown',     nameEn:'Lat Pulldown',         muscle:'back',      equipment:'cable',     difficulty:'beginner',     icon:'⬇️', steps:['اجلس وأمسك البار بعرض الكتف.','اشد البار نحو الصدر مع انحناء طفيف للخلف.','أعِد البار ببطء.'], muscles:['عضلة العريضة','ثنائية العضد'] },
  { id:'ex7',  name:'رويينج بالبار | Barbell Row',     nameEn:'Barbell Row',          muscle:'back',      equipment:'barbell',   difficulty:'intermediate', icon:'🚣', steps:['انحنِ للأمام بزاوية 45 درجة.','اشد البار نحو البطن.','أعِد البطيء مع إحساس بالتمدد.'], muscles:['العضلة ذات الرأسين','المنحوتة','الخطافية'] },
  { id:'ex8',  name:'رويينج بدمبل | Single Row',       nameEn:'Single Arm Row',       muscle:'back',      equipment:'dumbbell',  difficulty:'beginner',     icon:'💪', steps:['ضع ركبة ويداً على المقعد.','اشد الدمبل نحو الخصر.','ركّز على العضلة.'], muscles:['العضلة العريضة','المعيّنية'] },
  { id:'ex9',  name:'أوفر هيد برس | Overhead Press',   nameEn:'Overhead Press',       muscle:'shoulders', equipment:'barbell',   difficulty:'intermediate', icon:'🏆', steps:['أمسك البار عند مستوى الكتف.','ادفع البار للأعلى حتى يمتد الذراعان.','أنزل ببطء.'], muscles:['الكتف الأمامية','الجانبية','الترايسبس'] },
  { id:'ex10', name:'شولدر برس دمبل | DB Press',       nameEn:'Dumbbell Shoulder Press',muscle:'shoulders',equipment:'dumbbell',  difficulty:'beginner',     icon:'💪', steps:['أمسك الدمبل على مستوى الأذن.','ادفع للأعلى حتى يلتقي الدمبلان.','أنزل ببطء.'], muscles:['الأكتاف','الترايسبس'] },
  { id:'ex11', name:'لاترال ريز | Lateral Raise',      nameEn:'Lateral Raise',        muscle:'shoulders', equipment:'dumbbell',  difficulty:'beginner',     icon:'↔️', steps:['أمسك الدمبل بجانبك.','ارفع الذراعين للجانب حتى مستوى الكتف.','أنزل ببطء.'], muscles:['الكتف الجانبية'] },
  { id:'ex12', name:'كيرل بالبار | Barbell Curl',      nameEn:'Barbell Curl',         muscle:'biceps',    equipment:'barbell',   difficulty:'beginner',     icon:'💪', steps:['أمسك البار بعرض الكتف، الراحتان للأعلى.','اثنِ المرفق لأعلى.','أنزل ببطء.'], muscles:['ثنائية العضد'] },
  { id:'ex13', name:'كيرل دمبل | Dumbbell Curl',       nameEn:'Dumbbell Curl',        muscle:'biceps',    equipment:'dumbbell',  difficulty:'beginner',     icon:'💪', steps:['أمسك الدمبل بيد واحدة.','اثنِ المرفق ببطء.','دوّر المعصم لأعلى عند الذروة.'], muscles:['ثنائية العضد','العضلة العضدية'] },
  { id:'ex14', name:'بوش داون | Cable Pushdown',       nameEn:'Cable Tricep Pushdown', muscle:'triceps',   equipment:'cable',     difficulty:'beginner',     icon:'🔻', steps:['أمسك البار بعرض الكتف.','اثنِ المرفق حتى يمتد الذراع.','أعِد ببطء.'], muscles:['ثلاثية العضد'] },
  { id:'ex15', name:'أوفر هيد إكستنشن | OH Extension', nameEn:'Overhead Tricep Ext.', muscle:'triceps',   equipment:'dumbbell',  difficulty:'beginner',     icon:'🔼', steps:['ارفع الدمبل فوق الرأس.','أنزل الدمبل خلف الرأس.','ارفع ببطء.'], muscles:['ثلاثية العضد'] },
  { id:'ex16', name:'سكوات | Squat',                   nameEn:'Barbell Squat',        muscle:'legs',      equipment:'barbell',   difficulty:'intermediate', icon:'🦵', steps:['ضع البار على الأكتاف.','انحنِ الركبتين حتى تتوازى الأفخاذ مع الأرض.','ادفع للأعلى.'], muscles:['الرباعية','المؤخرة','أوتار الركبة'] },
  { id:'ex17', name:'ديدليفت | Deadlift',              nameEn:'Deadlift',             muscle:'back',      equipment:'barbell',   difficulty:'advanced',     icon:'⚡', steps:['قف أمام البار، القدمان بعرض الكتف.','انحنِ وأمسك البار.','ارفع البار مع تثبيت الظهر.'], muscles:['أسفل الظهر','المؤخرة','الرباعية','أوتار الركبة'] },
  { id:'ex18', name:'لانج | Lunge',                    nameEn:'Dumbbell Lunge',       muscle:'legs',      equipment:'dumbbell',  difficulty:'beginner',     icon:'🚶', steps:['أمسك الدمبل بجانبك.','خطوة للأمام مع انخفاض الركبة.','ادفع للخلف.'], muscles:['الرباعية','المؤخرة'] },
  { id:'ex19', name:'ليج برس | Leg Press',             nameEn:'Leg Press',            muscle:'legs',      equipment:'machine',   difficulty:'beginner',     icon:'🦵', steps:['اجلس على جهاز الليج برس.','ادفع بالقدمين.','أعِد ببطء.'], muscles:['الرباعية','المؤخرة'] },
  { id:'ex20', name:'كالف ريز | Calf Raise',           nameEn:'Calf Raise',           muscle:'legs',      equipment:'bodyweight', difficulty:'beginner',    icon:'👟', steps:['قف على حافة مرتفعة.','ارتفع على رؤوس الأصابع.','أنزل ببطء.'], muscles:['عضلة الساق الخلفية'] },
  { id:'ex21', name:'كرانش | Crunch',                  nameEn:'Crunch',               muscle:'core',      equipment:'bodyweight', difficulty:'beginner',    icon:'🔄', steps:['استلقِ على ظهرك.','ارفع كتفيك عن الأرض.','أنزل ببطء.'], muscles:['عضلة البطن المستقيمة'] },
  { id:'ex22', name:'بلانك | Plank',                   nameEn:'Plank',                muscle:'core',      equipment:'bodyweight', difficulty:'beginner',    icon:'📏', steps:['استلقِ على بطنك.','ارفع جسمك على المرفقين والأصابع.','ثبّت الجسم مستقيماً.'], muscles:['عضلة البطن العميقة','أسفل الظهر'] },
  { id:'ex23', name:'دراجة ثابتة | Stationary Bike',   nameEn:'Stationary Bike',      muscle:'cardio',    equipment:'machine',   difficulty:'beginner',     icon:'🚴', steps:['اضبط المقعد.','ابدأ بسرعة متوسطة.','حافظ على ثبات الجذع.'], muscles:['القلب والأوعية الدموية','الرجلان'] },
  { id:'ex24', name:'تريدميل | Treadmill',             nameEn:'Treadmill Run',        muscle:'cardio',    equipment:'machine',   difficulty:'beginner',     icon:'🏃', steps:['ابدأ بالمشي ثم ارفع السرعة.','حافظ على وضعية سليمة.','تنفس بانتظام.'], muscles:['القلب','الرجلان'] },
  { id:'ex25', name:'روماني ديدليفت | Romanian DL',    nameEn:'Romanian Deadlift',    muscle:'legs',      equipment:'barbell',   difficulty:'intermediate', icon:'🔃', steps:['أمسك البار أمامك.','انحنِ للأمام مع إبقاء الظهر مستقيماً.','أعِد للوقوف.'], muscles:['أوتار الركبة','المؤخرة'] },
];

// ── PROGRAMS DATA ──────────────────────────────────────────
const PROGRAMS_DB = [
  {
    id:'ppl', name:'Push Pull Legs', icon:'🔄', days:6, level:'intermediate',
    goal:'hypertrophy', duration:75, description:'نظام 6 أيام يقسم التدريب حسب الحركة.',
    muscles:['الصدر','الظهر','الأكتاف','الذراعين','الأرجل'],
    equipment:['barbell','dumbbell','cable','machine'],
    schedule:[
      { day:'الأحد',    name:'Push — صدر وأكتاف وترايسبس', exercises:[
        {id:'ex1',sets:4,reps:'6-8'},{id:'ex3',sets:3,reps:'8-10'},{id:'ex9',sets:4,reps:'8'},{id:'ex11',sets:3,reps:'12-15'},{id:'ex14',sets:3,reps:'12'}
      ]},
      { day:'الاثنين', name:'Pull — ظهر وبايسبس', exercises:[
        {id:'ex5',sets:4,reps:'6-8'},{id:'ex7',sets:4,reps:'8-10'},{id:'ex6',sets:3,reps:'10-12'},{id:'ex12',sets:3,reps:'10'},{id:'ex13',sets:3,reps:'12'}
      ]},
      { day:'الثلاثاء', name:'Legs — أرجل', exercises:[
        {id:'ex16',sets:4,reps:'6-8'},{id:'ex25',sets:3,reps:'10'},{id:'ex19',sets:3,reps:'12'},{id:'ex18',sets:3,reps:'12'},{id:'ex20',sets:4,reps:'15'}
      ]},
      { day:'الأربعاء', name:'راحة 🛌', exercises:[] },
      { day:'الخميس',  name:'Push — صدر وأكتاف وترايسبس', exercises:[
        {id:'ex2',sets:4,reps:'8-10'},{id:'ex4',sets:3,reps:'12'},{id:'ex10',sets:4,reps:'10'},{id:'ex11',sets:3,reps:'15'},{id:'ex15',sets:3,reps:'12'}
      ]},
      { day:'الجمعة',  name:'Pull — ظهر وبايسبس', exercises:[
        {id:'ex5',sets:4,reps:'8'},{id:'ex8',sets:4,reps:'10'},{id:'ex6',sets:3,reps:'12'},{id:'ex12',sets:3,reps:'12'},{id:'ex13',sets:3,reps:'15'}
      ]},
      { day:'السبت',   name:'Legs — أرجل', exercises:[
        {id:'ex16',sets:4,reps:'8'},{id:'ex17',sets:3,reps:'5'},{id:'ex19',sets:3,reps:'15'},{id:'ex18',sets:3,reps:'12'},{id:'ex20',sets:4,reps:'20'}
      ]},
    ]
  },
  {
    id:'ul', name:'Upper Lower', icon:'↕️', days:4, level:'intermediate',
    goal:'strength', duration:60, description:'4 أيام، يومان للجزء العلوي ويومان للسفلي.',
    muscles:['الجزء العلوي','الجزء السفلي'],
    equipment:['barbell','dumbbell'],
    schedule:[
      { day:'الأحد',    name:'Upper A', exercises:[{id:'ex1',sets:4,reps:'5'},{id:'ex7',sets:4,reps:'5'},{id:'ex9',sets:3,reps:'6'},{id:'ex5',sets:3,reps:'6'}]},
      { day:'الاثنين', name:'Lower A', exercises:[{id:'ex16',sets:4,reps:'5'},{id:'ex17',sets:3,reps:'5'},{id:'ex25',sets:3,reps:'8'}]},
      { day:'الثلاثاء', name:'راحة', exercises:[] },
      { day:'الأربعاء', name:'Upper B', exercises:[{id:'ex2',sets:4,reps:'8'},{id:'ex8',sets:4,reps:'8'},{id:'ex10',sets:3,reps:'10'}]},
      { day:'الخميس',  name:'Lower B', exercises:[{id:'ex19',sets:4,reps:'10'},{id:'ex18',sets:3,reps:'12'},{id:'ex20',sets:3,reps:'20'}]},
    ]
  },
  {
    id:'fullbody', name:'Full Body', icon:'🌐', days:3, level:'beginner',
    goal:'general', duration:50, description:'3 أيام، تدريب جميع العضلات في كل حصة.',
    muscles:['كامل الجسم'],
    equipment:['barbell','dumbbell','bodyweight'],
    schedule:[
      { day:'الأحد',    name:'Full Body A', exercises:[{id:'ex1',sets:3,reps:'8'},{id:'ex7',sets:3,reps:'8'},{id:'ex16',sets:3,reps:'10'},{id:'ex12',sets:2,reps:'12'}]},
      { day:'الثلاثاء', name:'Full Body B', exercises:[{id:'ex2',sets:3,reps:'10'},{id:'ex8',sets:3,reps:'10'},{id:'ex19',sets:3,reps:'12'},{id:'ex14',sets:2,reps:'15'}]},
      { day:'الخميس',  name:'Full Body C', exercises:[{id:'ex9',sets:3,reps:'8'},{id:'ex6',sets:3,reps:'10'},{id:'ex18',sets:3,reps:'12'},{id:'ex21',sets:3,reps:'20'}]},
    ]
  },
  {
    id:'brosplit', name:'Bro Split', icon:'💪', days:5, level:'intermediate',
    goal:'hypertrophy', duration:60, description:'نظام كلاسيكي، عضلة واحدة لكل يوم.',
    muscles:['الصدر','الظهر','الأكتاف','الذراعين','الأرجل'],
    equipment:['barbell','dumbbell','cable','machine'],
    schedule:[
      { day:'الأحد',    name:'صدر', exercises:[{id:'ex1',sets:5,reps:'8'},{id:'ex3',sets:4,reps:'10'},{id:'ex2',sets:4,reps:'12'},{id:'ex4',sets:3,reps:'15'}]},
      { day:'الاثنين', name:'ظهر', exercises:[{id:'ex5',sets:5,reps:'8'},{id:'ex7',sets:4,reps:'10'},{id:'ex8',sets:4,reps:'12'},{id:'ex6',sets:3,reps:'15'}]},
      { day:'الثلاثاء', name:'أكتاف', exercises:[{id:'ex9',sets:4,reps:'8'},{id:'ex10',sets:4,reps:'10'},{id:'ex11',sets:4,reps:'15'}]},
      { day:'الأربعاء', name:'ذراعان', exercises:[{id:'ex12',sets:4,reps:'10'},{id:'ex13',sets:4,reps:'12'},{id:'ex14',sets:4,reps:'12'},{id:'ex15',sets:4,reps:'15'}]},
      { day:'الخميس',  name:'أرجل', exercises:[{id:'ex16',sets:5,reps:'8'},{id:'ex17',sets:3,reps:'5'},{id:'ex19',sets:4,reps:'12'},{id:'ex18',sets:3,reps:'12'},{id:'ex20',sets:4,reps:'20'}]},
    ]
  },
  {
    id:'beginner', name:'نظام المبتدئين', icon:'🌱', days:3, level:'beginner',
    goal:'general', duration:45, description:'مثالي للبداية، يركز على الحركات الأساسية.',
    muscles:['كامل الجسم'],
    equipment:['barbell','dumbbell','bodyweight'],
    schedule:[
      { day:'الأحد',    name:'اليوم الأول', exercises:[{id:'ex16',sets:3,reps:'8'},{id:'ex1',sets:3,reps:'8'},{id:'ex7',sets:3,reps:'8'},{id:'ex21',sets:2,reps:'15'}]},
      { day:'الأربعاء', name:'اليوم الثاني', exercises:[{id:'ex17',sets:3,reps:'5'},{id:'ex9',sets:3,reps:'8'},{id:'ex6',sets:3,reps:'10'},{id:'ex22',sets:2,reps:'30s'}]},
      { day:'الجمعة',  name:'اليوم الثالث', exercises:[{id:'ex16',sets:3,reps:'10'},{id:'ex1',sets:3,reps:'10'},{id:'ex12',sets:3,reps:'12'},{id:'ex14',sets:3,reps:'12'}]},
    ]
  },
  {
    id:'fatloss', name:'نظام حرق الدهون', icon:'🔥', days:5, level:'intermediate',
    goal:'fat_loss', duration:55, description:'دمج تدريب الأثقال مع الكارديو لحرق أكبر.',
    muscles:['كامل الجسم','قلب وأوعية'],
    equipment:['barbell','dumbbell','bodyweight','machine'],
    schedule:[
      { day:'الأحد',    name:'أثقال + كارديو', exercises:[{id:'ex1',sets:3,reps:'12'},{id:'ex7',sets:3,reps:'12'},{id:'ex16',sets:3,reps:'15'},{id:'ex23',sets:1,reps:'20 دقيقة'}]},
      { day:'الاثنين', name:'كارديو', exercises:[{id:'ex24',sets:1,reps:'30 دقيقة'}]},
      { day:'الثلاثاء', name:'أثقال', exercises:[{id:'ex9',sets:3,reps:'12'},{id:'ex6',sets:3,reps:'12'},{id:'ex18',sets:3,reps:'15'}]},
      { day:'الأربعاء', name:'راحة نشطة', exercises:[]},
      { day:'الخميس',  name:'أثقال + كارديو', exercises:[{id:'ex2',sets:3,reps:'12'},{id:'ex8',sets:3,reps:'12'},{id:'ex19',sets:3,reps:'15'},{id:'ex23',sets:1,reps:'20 دقيقة'}]},
    ]
  },
  {
    id:'homebodyweight', name:'تدريب منزلي', icon:'🏠', days:4, level:'beginner',
    goal:'general', duration:40, description:'لا معدات، يمكن تنفيذه في المنزل.',
    muscles:['الصدر','الظهر','الأرجل','البطن'],
    equipment:['bodyweight'],
    schedule:[
      { day:'الأحد',    name:'صدر وترايسبس', exercises:[{id:'ex4',sets:4,reps:'15'},{id:'ex15',sets:3,reps:'15'}]},
      { day:'الثلاثاء', name:'ظهر وبايسبس', exercises:[{id:'ex5',sets:4,reps:'سقف القدرة'},{id:'ex13',sets:3,reps:'12'}]},
      { day:'الخميس',  name:'أرجل', exercises:[{id:'ex18',sets:4,reps:'12'},{id:'ex20',sets:4,reps:'25'}]},
      { day:'السبت',   name:'بطن وكارديو', exercises:[{id:'ex21',sets:4,reps:'20'},{id:'ex22',sets:3,reps:'30s'},{id:'ex24',sets:1,reps:'20 دقيقة'}]},
    ]
  },
];

// ── MUSCLE LABELS ──────────────────────────────────────────
const MUSCLE_LABELS = {
  chest:'الصدر', back:'الظهر', shoulders:'الأكتاف',
  biceps:'البايسبس', triceps:'الترايسبس', legs:'الأرجل',
  core:'البطن', cardio:'كارديو', other:'أخرى'
};

const GOAL_TYPE_LABELS = {
  weight:'وزن الجسم', lose_weight:'خسارة وزن', muscle:'كتلة عضلية',
  bodyfat:'نسبة الدهون', lift:'رفع وزن', sessions:'تمارين أسبوعية',
  streak:'الالتزام الأسبوعي'
};

const LEVEL_LABELS = { beginner:'مبتدئ', intermediate:'متوسط', advanced:'متقدم' };
const GOAL_LABELS  = { strength:'قوة', hypertrophy:'ضخامة', fat_loss:'حرق دهون', general:'لياقة عامة', endurance:'تحمّل' };

// ── STATE ──────────────────────────────────────────────────
const DB_KEY = 'quwwa_v1';

function defaultState() {
  return {
    profile: {
      name:'', age:25, gender:'male', height:175, weight:80,
      level:'beginner', mainGoal:'general', weeklyDays:3,
      restDuration:90, weekStart:'sun', units:'metric',
      theme:'dark'
    },
    activeProgramId: null,
    customPrograms: [],
    goals: [],
    sessions: [],        // completed workout sessions
    draftSession: null,  // active/draft session
    measurements: [],
    personalRecords: {}, // { exId: { weight, reps, date } }
    smartTipDismissed: false,
    onboardingDone: false,
  };
}

let STATE = loadState();

function loadState() {
  try {
    const raw = localStorage.getItem(DB_KEY);
    if (!raw) return defaultState();
    return Object.assign(defaultState(), JSON.parse(raw));
  } catch { return defaultState(); }
}

function saveState() {
  try { localStorage.setItem(DB_KEY, JSON.stringify(STATE)); } catch {}
}

// ── ACTIVE SESSION (in-memory, long-lived) ─────────────────
let activeSession = STATE.draftSession ? { ...STATE.draftSession } : null;
let sessionTimerInterval = null;
let sessionSeconds = 0;
let restTimerInterval = null;
let restSecondsLeft = 0;
let currentExerciseIndex = 0;   // index into activeSession.exercises

// ── HELPERS ───────────────────────────────────────────────
function $(id) { return document.getElementById(id); }
function getEx(id) { return EXERCISES_DB.find(e => e.id === id) || null; }
function today() { return new Date().toISOString().slice(0,10); }

function formatTime(seconds) {
  const m = String(Math.floor(seconds/60)).padStart(2,'0');
  const s = String(seconds%60).padStart(2,'0');
  return `${m}:${s}`;
}

function formatDate(iso) {
  if (!iso) return '';
  const d = new Date(iso + 'T12:00:00');
  return d.toLocaleDateString('ar-SA', { weekday:'long', year:'numeric', month:'long', day:'numeric' });
}

function formatShortDate(iso) {
  if (!iso) return '';
  const d = new Date(iso + 'T12:00:00');
  return d.toLocaleDateString('ar-SA', { month:'short', day:'numeric' });
}

function uid() { return Date.now().toString(36) + Math.random().toString(36).slice(2,6); }

function calcPct(current, target, invert) {
  if (!target) return 0;
  const pct = invert ? ((current - target) / target * 100) : (current / target * 100);
  return Math.min(Math.max(Math.round(pct * 10) / 10, 0), 100);
}

function goalProgress(goal) {
  if (goal.type === 'weight') return calcPct(goal.current, goal.target);
  if (goal.type === 'lose_weight') {
    const lost = goal.startVal - goal.current;
    const total = goal.startVal - goal.target;
    return total <= 0 ? 0 : Math.min(100, Math.round(lost / total * 100));
  }
  return calcPct(goal.current, goal.target);
}

function getWeekDays() {
  const days = ['الأحد','الاثنين','الثلاثاء','الأربعاء','الخميس','الجمعة','السبت'];
  return days;
}

function getThisWeekDates() {
  const now = new Date();
  const day = now.getDay(); // 0=sun
  const dates = [];
  for (let i = 0; i < 7; i++) {
    const d = new Date(now);
    d.setDate(now.getDate() - day + i);
    dates.push(d.toISOString().slice(0,10));
  }
  return dates;
}

function calcStreak() {
  const dates = STATE.sessions.map(s => s.date).sort().reverse();
  if (!dates.length) return 0;
  let streak = 0, cur = new Date(); cur.setHours(0,0,0,0);
  const unique = [...new Set(dates)];
  for (let i = 0; i < 30; i++) {
    const iso = cur.toISOString().slice(0,10);
    if (unique.includes(iso)) { streak++; }
    else if (i > 0) break;
    cur.setDate(cur.getDate() - 1);
  }
  return streak;
}

function getWeekSessions() {
  const dates = getThisWeekDates();
  return STATE.sessions.filter(s => dates.includes(s.date));
}

function sessionVolume(session) {
  return session.exercises.reduce((total, ex) =>
    total + ex.sets.reduce((t, set) =>
      t + ((parseFloat(set.weight)||0) * (parseInt(set.reps)||0)), 0), 0);
}

function updatePR(exId, weight, reps) {
  const cur = STATE.personalRecords[exId];
  const newVol = weight * reps;
  const curVol = cur ? (cur.weight * cur.reps) : 0;
  if (newVol > curVol) {
    STATE.personalRecords[exId] = { weight, reps, date: today() };
    return true;
  }
  return false;
}

// ── TOAST ─────────────────────────────────────────────────
let toastTimeout;
function showToast(msg, icon='✓') {
  const el = $('toast');
  $('toast-icon').textContent = icon;
  $('toast-msg').textContent = msg;
  el.hidden = false;
  clearTimeout(toastTimeout);
  toastTimeout = setTimeout(() => { el.hidden = true; }, 2800);
}

// ── NAVIGATION ────────────────────────────────────────────
const PAGE_TITLES = {
  home:'قوة', 'workout-log':'تمرين جديد', active:'جلسة نشطة',
  programs:'الأنظمة', history:'السجل', progress:'التقدم',
  goals:'الأهداف', library:'المكتبة', measurements:'القياسات', profile:'الملف الشخصي'
};

function navigate(page, pushState=true) {
  document.querySelectorAll('.page').forEach(p => p.classList.remove('active'));
  const target = $(`pg-${page}`);
  if (!target) return;
  target.classList.add('active');

  // update header
  $('hdr-title').textContent = PAGE_TITLES[page] || 'قوة';
  $('hdr-back').hidden = page === 'home';

  // update bottom nav
  document.querySelectorAll('.nav-item').forEach(btn => btn.classList.remove('nav-item--active'));
  const navMap = { home:'home', 'workout-log':'workout-log', history:'history', progress:'progress', profile:'profile' };
  const navKey = navMap[page];
  if (navKey) {
    const navBtn = document.querySelector(`.nav-item[data-nav="${navKey}"]`);
    if (navBtn) navBtn.classList.add('nav-item--active');
  }

  // render page
  const renders = {
    home: renderHome,
    history: renderHistory,
    progress: renderProgress,
    goals: renderGoals,
    library: renderLibrary,
    programs: renderPrograms,
    measurements: renderMeasurements,
    profile: renderProfile,
    'workout-log': renderWorkoutLog,
  };
  if (renders[page]) renders[page]();

  $('main').scrollTo(0,0);
}

// ── RENDER: HOME ───────────────────────────────────────────
function renderHome() {
  const p = STATE.profile;
  $('hero-name').textContent = p.name || 'مرحباً';

  const streak = calcStreak();
  $('streak-num').textContent = streak;

  // today's workout
  const prog = getActiveProgram();
  let todayName = 'لا يوجد نظام نشط';
  if (prog) {
    const dayIdx = new Date().getDay();
    const day = prog.schedule[dayIdx % prog.schedule.length];
    if (day) todayName = day.name;
  }
  $('today-workout-name').textContent = todayName;

  // week sessions
  const weekSessions = getWeekSessions();
  $('week-sessions').textContent = weekSessions.length;
  $('week-goal-sub').textContent = `من هدف ${p.weeklyDays}`;

  // volume
  const vol = weekSessions.reduce((t, s) => t + sessionVolume(s), 0);
  $('week-volume').textContent = vol >= 1000 ? (vol/1000).toFixed(1)+'k' : vol;

  // last weight
  const lastMeas = [...STATE.measurements].sort((a,b) => b.date.localeCompare(a.date))[0];
  $('last-weight').textContent = lastMeas ? lastMeas.weight : p.weight || '--';

  // latest PR
  const prs = Object.entries(STATE.personalRecords).sort((a,b) => b[1].date?.localeCompare(a[1].date||''));
  if (prs.length) {
    const [exId, pr] = prs[0];
    const ex = getEx(exId);
    $('latest-pr-val').textContent = pr.weight;
    $('latest-pr-lbl').textContent = (ex?.name || exId) + ' — رقم شخصي';
  }

  // week days strip
  renderWeekStrip();

  // muscle chips
  renderMuscleChips();

  // goal card
  renderHomeGoal();

  // smart tip
  renderSmartTip();
}

function renderWeekStrip() {
  const dayNames = ['أحد','إثن','ثلا','أرب','خمس','جمع','سبت'];
  const dates = getThisWeekDates();
  const sessionDates = new Set(STATE.sessions.map(s => s.date));
  const todayIso = today();

  const wrap = $('week-days-strip');
  wrap.innerHTML = dates.map((date, i) => {
    const done = sessionDates.has(date);
    const isToday = date === todayIso;
    return `<div class="week-day">
      <span class="week-day__label">${dayNames[i]}</span>
      <div class="week-day__dot ${done ? 'week-day__dot--done' : ''} ${isToday && !done ? 'week-day__dot--today' : ''}">
        ${done ? '✓' : (isToday ? '•' : '')}
      </div>
    </div>`;
  }).join('');
}

function renderMuscleChips() {
  const recentSessions = [...STATE.sessions].sort((a,b) => b.date.localeCompare(a.date)).slice(0,5);
  const muscles = new Set();
  recentSessions.forEach(s => s.exercises.forEach(e => {
    const ex = getEx(e.id);
    if (ex) muscles.add(ex.muscle);
  }));

  const wrap = $('muscle-chips');
  if (!muscles.size) {
    wrap.innerHTML = '<span class="muscle-chip" style="color:var(--txt-4)">لا يوجد تمارين مسجلة بعد</span>';
    return;
  }
  wrap.innerHTML = [...muscles].map(m =>
    `<span class="muscle-chip">${MUSCLE_LABELS[m] || m}</span>`
  ).join('');
}

function renderHomeGoal() {
  const mainGoal = STATE.goals.find(g => g.status !== 'done');
  const card = $('home-goal-card');
  if (!mainGoal) {
    card.innerHTML = `<div style="text-align:center;padding:var(--sp-4);color:var(--txt-4)">
      <p>لم تحدد أهدافاً بعد</p>
      <button class="btn-ghost btn-sm" style="margin-top:8px" onclick="navigate('goals')">إضافة هدف</button>
    </div>`;
    return;
  }
  const pct = goalProgress(mainGoal);
  card.innerHTML = `
    <div class="goal-card-hd">
      <div><div class="goal-card-name">${mainGoal.name}</div></div>
      <div class="goal-card-pct">${pct}%</div>
    </div>
    <div class="goal-bar-wrap"><div class="goal-bar-fill" style="width:${pct}%"></div></div>
    <div class="goal-card-meta">${mainGoal.current} ← ${mainGoal.target} ${getGoalUnit(mainGoal.type)}</div>`;
}

function getGoalUnit(type) {
  if (type==='weight'||type==='lose_weight') return 'كجم';
  if (type==='bodyfat') return '%';
  if (type==='lift') return 'كجم';
  if (type==='sessions') return 'تمارين';
  return '';
}

function renderSmartTip() {
  if (STATE.smartTipDismissed) return;
  const tips = [];
  const weekS = getWeekSessions();
  if (weekS.length >= STATE.profile.weeklyDays) tips.push('🎯 أنهيت هدفك الأسبوعي! استرح أو أضف تمريناً إضافياً.');
  else if (weekS.length === 0 && new Date().getDay() > 1) tips.push('⏰ لم تبدأ تدريبك هذا الأسبوع بعد. ابدأ اليوم!');

  const lastSession = STATE.sessions.slice(-1)[0];
  if (lastSession) {
    const daysSince = Math.floor((Date.now() - new Date(lastSession.date+'T12:00:00')) / 86400000);
    if (daysSince >= 4) tips.push(`لم تتدرب منذ ${daysSince} أيام. جسمك جاهز!`);
  }

  if (!tips.length) { $('smart-tip').hidden = true; return; }
  $('smart-tip-text').textContent = tips[0];
  $('smart-tip').hidden = false;
}

// ── RENDER: WORKOUT LOG ────────────────────────────────────
function renderWorkoutLog() {
  if (!activeSession) {
    startNewSession();
  }
  renderSessionExercises();
  startSessionTimer();
}

function startNewSession() {
  activeSession = {
    id: uid(),
    date: today(),
    name: getTodaySessionName(),
    programId: STATE.activeProgramId,
    exercises: [],
    startTime: Date.now(),
    seconds: 0,
  };
}

function getTodaySessionName() {
  const prog = getActiveProgram();
  if (prog) {
    const dayIdx = new Date().getDay();
    const day = prog.schedule[dayIdx % prog.schedule.length];
    if (day && day.exercises.length > 0) return day.name;
  }
  return 'تمرين ' + formatDate(today()).split('،')[0];
}

function startSessionTimer() {
  if (sessionTimerInterval) clearInterval(sessionTimerInterval);
  sessionSeconds = activeSession ? Math.floor((Date.now() - activeSession.startTime) / 1000) : 0;
  const timerEl = $('log-timer');
  sessionTimerInterval = setInterval(() => {
    sessionSeconds++;
    if (timerEl) timerEl.textContent = formatTime(sessionSeconds);
  }, 1000);
}

function renderSessionExercises() {
  const list = $('log-exercises-list');
  const empty = $('log-empty');
  if (!activeSession || !activeSession.exercises.length) {
    list.innerHTML = '';
    empty.style.display = 'flex';
    return;
  }
  empty.style.display = 'none';

  list.innerHTML = activeSession.exercises.map((ex, exIdx) => {
    const exData = getEx(ex.id);
    const pr = STATE.personalRecords[ex.id];
    return `
    <div class="log-exercise-block" data-ex-idx="${exIdx}">
      <div class="log-ex-header">
        <div>
          <div class="log-ex-name">${exData?.name || ex.name || ex.id}</div>
          <div class="log-ex-muscle">${MUSCLE_LABELS[exData?.muscle] || ''}</div>
        </div>
        <div class="log-ex-actions">
          <button class="icon-btn btn-remove-ex" data-ex-idx="${exIdx}" aria-label="حذف">
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><polyline points="3,6 5,6 21,6"/><path d="M19,6l-1,14H6L5,6"/><path d="M10,11v6"/><path d="M14,11v6"/></svg>
          </button>
        </div>
      </div>
      <div class="sets-table">
        <div class="sets-table-hd">
          <span>#</span><span>وزن</span><span>تكرار</span><span>ملاحظة</span><span>✓</span>
        </div>
        ${ex.sets.map((set, setIdx) => `
          <div class="set-row ${set.done ? 'set-row--done' : ''} ${set.isWarmup ? 'set-row--warmup' : ''}" data-ex-idx="${exIdx}" data-set-idx="${setIdx}">
            <div class="set-num">${set.isWarmup ? 'إح' : setIdx + 1}</div>
            <div class="set-cell"><input type="number" value="${set.weight||''}" placeholder="كجم" inputmode="decimal" class="set-weight-input" data-ex="${exIdx}" data-set="${setIdx}"></div>
            <div class="set-cell"><input type="number" value="${set.reps||''}" placeholder="عدد" inputmode="numeric" class="set-reps-input" data-ex="${exIdx}" data-set="${setIdx}"></div>
            <div class="set-cell"><input type="text" value="${set.note||''}" placeholder="—" class="set-note-input" data-ex="${exIdx}" data-set="${setIdx}"></div>
            <div class="set-cell"><button class="set-check ${set.done ? 'set-check--done' : ''}" data-ex="${exIdx}" data-set="${setIdx}" aria-label="إكمال">✓</button></div>
          </div>
        `).join('')}
        <div class="set-row-add">
          <button class="btn-add-set" data-ex-idx="${exIdx}">
            <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5"><line x1="12" y1="5" x2="12" y2="19"/><line x1="5" y1="12" x2="19" y2="12"/></svg>
            إضافة مجموعة
          </button>
        </div>
        ${pr ? `<div style="font-size:12px;color:var(--warning);padding:4px 0 8px;text-align:center">🏆 رقمك الشخصي: ${pr.weight}كجم × ${pr.reps}</div>` : ''}
      </div>
    </div>`;
  }).join('');

  // bind events
  list.querySelectorAll('.set-weight-input').forEach(inp => {
    inp.addEventListener('change', e => {
      const { ex, set } = e.target.dataset;
      activeSession.exercises[+ex].sets[+set].weight = parseFloat(e.target.value) || 0;
    });
  });
  list.querySelectorAll('.set-reps-input').forEach(inp => {
    inp.addEventListener('change', e => {
      const { ex, set } = e.target.dataset;
      activeSession.exercises[+ex].sets[+set].reps = parseInt(e.target.value) || 0;
    });
  });
  list.querySelectorAll('.set-note-input').forEach(inp => {
    inp.addEventListener('change', e => {
      const { ex, set } = e.target.dataset;
      activeSession.exercises[+ex].sets[+set].note = e.target.value;
    });
  });
  list.querySelectorAll('.set-check').forEach(btn => {
    btn.addEventListener('click', e => {
      const { ex, set } = e.target.dataset;
      const exIdx = +ex, setIdx = +set;
      const s = activeSession.exercises[exIdx].sets[setIdx];
      s.done = !s.done;
      // read current inputs
      const row = e.target.closest('.set-row');
      const w = parseFloat(row.querySelector('.set-weight-input').value) || 0;
      const r = parseInt(row.querySelector('.set-reps-input').value) || 0;
      s.weight = w; s.reps = r;
      if (s.done && w && r) {
        const prUpdated = updatePR(activeSession.exercises[exIdx].id, w, r);
        if (prUpdated) setTimeout(() => showPRCelebration(activeSession.exercises[exIdx].id, w, r), 300);
      }
      renderSessionExercises();
    });
  });
  list.querySelectorAll('.btn-add-set').forEach(btn => {
    btn.addEventListener('click', e => {
      const exIdx = +e.currentTarget.dataset.exIdx;
      const last = activeSession.exercises[exIdx].sets.slice(-1)[0] || {};
      activeSession.exercises[exIdx].sets.push({ weight: last.weight||0, reps: last.reps||0, done:false, isWarmup:false });
      renderSessionExercises();
    });
  });
  list.querySelectorAll('.btn-remove-ex').forEach(btn => {
    btn.addEventListener('click', e => {
      const exIdx = +e.currentTarget.dataset.exIdx;
      confirmAction('حذف هذا التمرين من الجلسة؟', () => {
        activeSession.exercises.splice(exIdx, 1);
        renderSessionExercises();
      });
    });
  });
}

function addExerciseToSession(exId) {
  if (!activeSession) startNewSession();
  const existing = activeSession.exercises.find(e => e.id === exId);
  if (existing) { showToast('التمرين موجود بالفعل', '⚠️'); return; }
  const pr = STATE.personalRecords[exId];
  activeSession.exercises.push({
    id: exId,
    sets: [{ weight: pr?.weight||0, reps: pr?.reps||8, done:false, isWarmup:false }]
  });
  closeModal('modal-exercise-picker');
  navigate('workout-log');
}

function finishSession() {
  if (!activeSession || !activeSession.exercises.length) {
    showToast('لا توجد تمارين في الجلسة', '⚠️'); return;
  }
  clearInterval(sessionTimerInterval);
  activeSession.duration = sessionSeconds;
  showWorkoutSummary();
}

function showWorkoutSummary() {
  const s = activeSession;
  const totalSets = s.exercises.reduce((t, e) => t + e.sets.filter(st=>st.done).length, 0);
  const totalVol = sessionVolume(s);
  const newPRs = s.exercises.filter(e => {
    const doneSets = e.sets.filter(st => st.done && st.weight && st.reps);
    return doneSets.some(st => {
      const cur = STATE.personalRecords[e.id];
      return !cur || st.weight * st.reps > cur.weight * cur.reps;
    });
  });

  $('summary-body').innerHTML = `
    <div class="summary-hero">
      <div class="summary-hero__emoji">🏆</div>
      <div class="summary-hero__time">${formatTime(s.duration || sessionSeconds)}</div>
      <div class="summary-hero__label">مدة التمرين</div>
    </div>
    <div class="summary-stats">
      <div class="summary-stat"><div class="summary-stat__val">${s.exercises.length}</div><div class="summary-stat__lbl">تمارين</div></div>
      <div class="summary-stat"><div class="summary-stat__val">${totalSets}</div><div class="summary-stat__lbl">مجموعات</div></div>
      <div class="summary-stat"><div class="summary-stat__val">${totalVol >= 1000 ? (totalVol/1000).toFixed(1)+'k' : totalVol}</div><div class="summary-stat__lbl">حجم (كجم)</div></div>
    </div>
    ${newPRs.length ? `<div style="color:var(--warning);font-weight:700;text-align:center;margin-bottom:var(--sp-3)">🏆 ${newPRs.length} رقم شخصي جديد!</div>` : ''}
    <div class="summary-exercises">
      ${s.exercises.map(e => {
        const exData = getEx(e.id);
        const vol = e.sets.reduce((t,st)=>t+(parseFloat(st.weight)||0)*(parseInt(st.reps)||0),0);
        return `<div class="summary-ex-item">
          <span class="summary-ex-name">${exData?.name || e.id}</span>
          <span class="summary-ex-vol">${e.sets.filter(st=>st.done).length} مجموعات · ${vol}كجم</span>
        </div>`;
      }).join('')}
    </div>`;

  openModal('modal-workout-summary');
}

function saveSession() {
  if (!activeSession) return;
  activeSession.duration = activeSession.duration || sessionSeconds;
  // finalize PRs
  activeSession.exercises.forEach(e => {
    e.sets.filter(s => s.done && s.weight && s.reps)
      .forEach(s => updatePR(e.id, parseFloat(s.weight), parseInt(s.reps)));
  });
  STATE.sessions.push({ ...activeSession });
  activeSession = null;
  STATE.draftSession = null;
  saveState();
  closeModal('modal-workout-summary');
  clearInterval(sessionTimerInterval);
  showToast('تم حفظ التمرين! 💪');
  navigate('home');
}

// ── RENDER: HISTORY ────────────────────────────────────────
function renderHistory() {
  const list = $('history-list');
  const empty = $('history-empty');
  const sessions = [...STATE.sessions].sort((a,b) => b.date.localeCompare(a.date));

  if (!sessions.length) {
    list.innerHTML = '';
    empty.hidden = false;
    return;
  }
  empty.hidden = true;

  list.innerHTML = sessions.map(s => {
    const vol = sessionVolume(s);
    const sets = s.exercises.reduce((t, e) => t + e.sets.filter(st=>st.done).length, 0);
    const prCount = s.exercises.filter(e => {
      const cur = STATE.personalRecords[e.id];
      return cur && cur.date === s.date;
    }).length;
    return `
    <div class="history-session" data-session-id="${s.id}">
      <div class="history-session-hd">
        <div>
          <div class="history-session-date">${formatDate(s.date)}</div>
          <div class="history-session-name">${s.name || 'تمرين'}</div>
          ${prCount ? `<div class="history-session-pr">🏆 ${prCount} رقم شخصي جديد</div>` : ''}
        </div>
        <div class="history-session-meta">
          <span>${formatTime(s.duration || 0)}</span>
          <span style="font-size:11px;color:var(--txt-4)">${s.exercises.length} تمارين</span>
        </div>
      </div>
      <div class="history-session-stats">
        <div class="history-stat"><div class="history-stat__val">${sets}</div><div class="history-stat__lbl">مجموعات</div></div>
        <div class="history-stat"><div class="history-stat__val">${vol >= 1000 ? (vol/1000).toFixed(1)+'k' : vol}</div><div class="history-stat__lbl">كجم حجم</div></div>
        <div class="history-stat"><div class="history-stat__val">${s.exercises.reduce((t,e)=>t+e.sets.reduce((tt,st)=>tt+(parseInt(st.reps)||0),0),0)}</div><div class="history-stat__lbl">تكرارات</div></div>
      </div>
    </div>`;
  }).join('');

  list.querySelectorAll('.history-session').forEach(el => {
    el.addEventListener('click', () => {
      const sid = el.dataset.sessionId;
      showSessionDetail(sid);
    });
  });
}

function showSessionDetail(sid) {
  const s = STATE.sessions.find(x => x.id === sid);
  if (!s) return;
  const vol = sessionVolume(s);
  const modal = $('modal-workout-summary');
  $('summary-body').innerHTML = `
    <div class="summary-hero">
      <div class="summary-hero__emoji">📋</div>
      <div class="summary-hero__time">${formatTime(s.duration||0)}</div>
      <div class="summary-hero__label">${formatDate(s.date)}</div>
    </div>
    <div class="summary-stats">
      <div class="summary-stat"><div class="summary-stat__val">${s.exercises.length}</div><div class="summary-stat__lbl">تمارين</div></div>
      <div class="summary-stat"><div class="summary-stat__val">${s.exercises.reduce((t,e)=>t+e.sets.filter(st=>st.done).length,0)}</div><div class="summary-stat__lbl">مجموعات</div></div>
      <div class="summary-stat"><div class="summary-stat__val">${vol>=1000?(vol/1000).toFixed(1)+'k':vol}</div><div class="summary-stat__lbl">حجم (كجم)</div></div>
    </div>
    <div class="summary-exercises">
      ${s.exercises.map(e => {
        const exData = getEx(e.id);
        return `<div class="summary-ex-item">
          <span class="summary-ex-name">${exData?.name||e.id}</span>
          <span class="summary-ex-vol">${e.sets.filter(st=>st.done).length} مجموعات</span>
        </div>`;
      }).join('')}
    </div>
    <div style="display:flex;gap:8px;margin-top:8px">
      <button class="btn-ghost btn-sm" onclick="repeatSession('${s.id}');closeModal('modal-workout-summary')">🔁 تكرار الجلسة</button>
      <button class="btn-danger btn-sm" onclick="deleteSession('${s.id}')">🗑️ حذف</button>
    </div>`;

  $('btn-save-session').hidden = true;
  $('btn-discard-session').textContent = 'إغلاق';
  $('btn-discard-session').onclick = () => {
    closeModal('modal-workout-summary');
    $('btn-save-session').hidden = false;
    $('btn-discard-session').textContent = 'تجاهل';
    $('btn-discard-session').onclick = () => { activeSession=null; closeModal('modal-workout-summary'); navigate('home'); };
  };
  openModal('modal-workout-summary');
}

function repeatSession(sid) {
  const s = STATE.sessions.find(x => x.id === sid);
  if (!s) return;
  activeSession = {
    id: uid(), date: today(), name: s.name, programId: s.programId,
    startTime: Date.now(), seconds: 0,
    exercises: s.exercises.map(e => ({
      id: e.id,
      sets: e.sets.map(st => ({ weight: st.weight, reps: st.reps, done:false, isWarmup: st.isWarmup||false }))
    }))
  };
  navigate('workout-log');
}

function deleteSession(sid) {
  confirmAction('حذف هذه الجلسة نهائياً؟', () => {
    STATE.sessions = STATE.sessions.filter(s => s.id !== sid);
    saveState();
    closeModal('modal-workout-summary');
    renderHistory();
    showToast('تم حذف الجلسة');
  });
}

// ── RENDER: PROGRESS ───────────────────────────────────────
function renderProgress() {
  const sessions = STATE.sessions;
  $('total-sessions').textContent = sessions.length;

  const vol = sessions.reduce((t,s) => t + sessionVolume(s), 0);
  $('total-volume').textContent = vol >= 1000 ? (vol/1000).toFixed(0)+'k' : vol;

  const avg = sessions.length ? Math.round(sessions.reduce((t,s)=>t+(s.duration||0),0)/sessions.length/60) : 0;
  $('avg-duration').textContent = avg;

  const weeks = getConsistencyPct();
  $('consistency-pct').textContent = weeks + '%';

  renderPRsList();
  renderMuscleDistribution();
  renderWeightChart();
  renderVolumeChart();
}

function getConsistencyPct() {
  if (!STATE.sessions.length || !STATE.profile.weeklyDays) return 0;
  const weeks = {};
  STATE.sessions.forEach(s => {
    const d = new Date(s.date+'T12:00:00');
    const week = `${d.getFullYear()}-W${Math.ceil((d.getDate()+new Date(d.getFullYear(),d.getMonth(),1).getDay())/7)}`;
    if (!weeks[week]) weeks[week] = new Set();
    weeks[week].add(s.date);
  });
  const target = STATE.profile.weeklyDays;
  const achieved = Object.values(weeks).filter(days => days.size >= target).length;
  return Object.keys(weeks).length ? Math.round(achieved / Object.keys(weeks).length * 100) : 0;
}

function renderPRsList() {
  const prs = Object.entries(STATE.personalRecords).map(([id, pr]) => {
    const ex = getEx(id);
    return { id, name: ex?.name || id, ...pr };
  }).sort((a,b) => (b.weight * b.reps) - (a.weight * a.reps));

  const medals = ['🥇','🥈','🥉'];
  $('prs-list').innerHTML = prs.slice(0,10).map((pr, i) => `
    <div class="pr-item">
      <div class="pr-item__rank">${medals[i] || (i+1)}</div>
      <div class="pr-item__info">
        <div class="pr-item__name">${pr.name}</div>
        <div class="pr-item__date">${formatShortDate(pr.date)}</div>
      </div>
      <div class="pr-item__val">${pr.weight}كجم × ${pr.reps}</div>
    </div>`).join('') || '<p style="color:var(--txt-4);text-align:center;padding:16px">لا توجد أرقام شخصية بعد</p>';
}

function renderMuscleDistribution() {
  const counts = {};
  STATE.sessions.forEach(s => s.exercises.forEach(e => {
    const ex = getEx(e.id);
    if (ex) counts[ex.muscle] = (counts[ex.muscle] || 0) + e.sets.filter(st=>st.done).length;
  }));
  const total = Object.values(counts).reduce((t,c)=>t+c, 0) || 1;
  const sorted = Object.entries(counts).sort((a,b)=>b[1]-a[1]);
  $('muscle-distribution').innerHTML = sorted.map(([m, c]) => `
    <div class="muscle-dist-row">
      <div class="muscle-dist-name">${MUSCLE_LABELS[m]||m}</div>
      <div class="muscle-dist-bar-wrap"><div class="muscle-dist-bar-fill" style="width:${Math.round(c/total*100)}%"></div></div>
      <div class="muscle-dist-pct">${Math.round(c/total*100)}%</div>
    </div>`).join('') || '<p style="color:var(--txt-4);text-align:center;padding:16px">لا توجد بيانات</p>';
}

function renderWeightChart() {
  const canvas = $('chart-weight');
  if (!canvas) return;
  const data = [...STATE.measurements].sort((a,b)=>a.date.localeCompare(b.date)).slice(-12);
  drawLineChart(canvas, data.map(m=>m.date), data.map(m=>m.weight), '#C8FF47', 'كجم');
}

function renderVolumeChart() {
  const canvas = $('chart-volume');
  if (!canvas) return;
  const weeks = {};
  STATE.sessions.forEach(s => {
    const d = new Date(s.date+'T12:00:00');
    const key = `${d.getFullYear()}-${String(d.getMonth()+1).padStart(2,'0')}-W${Math.ceil(d.getDate()/7)}`;
    weeks[key] = (weeks[key]||0) + sessionVolume(s);
  });
  const sorted = Object.entries(weeks).sort((a,b)=>a[0].localeCompare(b[0])).slice(-8);
  drawBarChart(canvas, sorted.map(([k])=>k.split('-W')[1]?'أسبوع '+k.split('-W')[1]:''), sorted.map(([,v])=>v), '#C8FF47');
}

function drawLineChart(canvas, labels, data, color, unit='') {
  const ctx = canvas.getContext('2d');
  const W = canvas.offsetWidth || 300;
  const H = canvas.height;
  canvas.width = W;
  ctx.clearRect(0,0,W,H);
  if (!data.length) {
    ctx.fillStyle = 'rgba(255,255,255,0.2)';
    ctx.font = '14px IBM Plex Sans Arabic';
    ctx.textAlign = 'center';
    ctx.fillText('لا توجد بيانات', W/2, H/2);
    return;
  }
  const pad = { t:10, r:10, b:30, l:10 };
  const cw = W - pad.l - pad.r;
  const ch = H - pad.t - pad.b;
  const min = Math.min(...data) * 0.98;
  const max = Math.max(...data) * 1.02;
  const toX = i => pad.l + (i / Math.max(data.length-1,1)) * cw;
  const toY = v => pad.t + ch - ((v - min) / (max - min || 1)) * ch;

  // gradient fill
  const grad = ctx.createLinearGradient(0, pad.t, 0, pad.t + ch);
  grad.addColorStop(0, color + '40');
  grad.addColorStop(1, color + '00');
  ctx.beginPath();
  data.forEach((v,i) => i===0 ? ctx.moveTo(toX(i),toY(v)) : ctx.lineTo(toX(i),toY(v)));
  ctx.lineTo(toX(data.length-1), pad.t+ch);
  ctx.lineTo(toX(0), pad.t+ch);
  ctx.closePath();
  ctx.fillStyle = grad;
  ctx.fill();

  // line
  ctx.beginPath();
  data.forEach((v,i) => i===0 ? ctx.moveTo(toX(i),toY(v)) : ctx.lineTo(toX(i),toY(v)));
  ctx.strokeStyle = color;
  ctx.lineWidth = 2;
  ctx.lineJoin = 'round';
  ctx.stroke();

  // dots + labels
  data.forEach((v,i) => {
    ctx.beginPath();
    ctx.arc(toX(i), toY(v), 4, 0, Math.PI*2);
    ctx.fillStyle = color;
    ctx.fill();
    if (i === data.length-1) {
      ctx.fillStyle = color;
      ctx.font = '600 12px IBM Plex Sans Arabic';
      ctx.textAlign = 'center';
      ctx.fillText(v + (unit?' '+unit:''), toX(i), toY(v) - 10);
    }
  });

  // x labels
  ctx.fillStyle = 'rgba(255,255,255,0.3)';
  ctx.font = '11px IBM Plex Sans Arabic';
  ctx.textAlign = 'center';
  if (labels.length) {
    ctx.fillText(formatShortDate(labels[0]), toX(0), H-5);
    if (labels.length > 1) ctx.fillText(formatShortDate(labels[labels.length-1]), toX(labels.length-1), H-5);
  }
}

function drawBarChart(canvas, labels, data, color) {
  const ctx = canvas.getContext('2d');
  const W = canvas.offsetWidth || 300;
  const H = canvas.height;
  canvas.width = W;
  ctx.clearRect(0,0,W,H);
  if (!data.length) {
    ctx.fillStyle = 'rgba(255,255,255,0.2)';
    ctx.font = '14px IBM Plex Sans Arabic';
    ctx.textAlign = 'center';
    ctx.fillText('لا توجد بيانات', W/2, H/2);
    return;
  }
  const pad = { t:10, r:10, b:30, l:10 };
  const cw = W - pad.l - pad.r;
  const ch = H - pad.t - pad.b;
  const max = Math.max(...data) || 1;
  const bw = cw / data.length * 0.6;
  const gap = cw / data.length;

  data.forEach((v,i) => {
    const x = pad.l + i * gap + (gap-bw)/2;
    const bh = (v / max) * ch;
    const y = pad.t + ch - bh;
    const grad = ctx.createLinearGradient(0,y,0,y+bh);
    grad.addColorStop(0, color);
    grad.addColorStop(1, color+'66');
    ctx.fillStyle = grad;
    ctx.beginPath();
    ctx.roundRect(x, y, bw, bh, [4,4,0,0]);
    ctx.fill();
    if (labels[i]) {
      ctx.fillStyle = 'rgba(255,255,255,0.3)';
      ctx.font = '10px IBM Plex Sans Arabic';
      ctx.textAlign = 'center';
      ctx.fillText(labels[i], x+bw/2, H-5);
    }
  });
}

// ── RENDER: GOALS ──────────────────────────────────────────
function renderGoals() {
  const list = $('goals-list');
  const empty = $('goals-empty');
  if (!STATE.goals.length) {
    list.innerHTML = '';
    empty.hidden = false;
    return;
  }
  empty.hidden = true;

  list.innerHTML = STATE.goals.map(g => {
    const pct = goalProgress(g);
    const circumference = 2 * Math.PI * 22;
    const offset = circumference - (pct / 100) * circumference;
    const isDone = pct >= 100 || g.status === 'done';
    const isLate = g.deadline && new Date(g.deadline+'T12:00:00') < new Date() && !isDone;
    return `
    <div class="goal-card ${isDone ? 'goal-card--done' : ''} ${isLate ? 'goal-card--late' : ''}" data-goal-id="${g.id}">
      <div class="goal-card-row">
        <div>
          <div class="goal-card-name">${g.name}</div>
          <div class="goal-card-type">${GOAL_TYPE_LABELS[g.type]||g.type} · ${g.current} → ${g.target} ${getGoalUnit(g.type)}</div>
        </div>
        <div class="goal-ring">
          <svg viewBox="0 0 56 56">
            <circle class="goal-ring-track" cx="28" cy="28" r="22"/>
            <circle class="goal-ring-fill" cx="28" cy="28" r="22"
              stroke-dasharray="${circumference}"
              stroke-dashoffset="${offset}"
              transform="rotate(-90 28 28)"
              stroke="${isDone ? 'var(--success)' : isLate ? 'var(--danger)' : 'var(--accent)'}"/>
          </svg>
          <div class="goal-ring-text" style="color:${isDone ? 'var(--success)' : isLate ? 'var(--danger)' : 'var(--txt-1)'}">
            ${isDone ? '✓' : pct + '%'}
          </div>
        </div>
      </div>
      ${g.deadline ? `<div class="goal-deadline ${isLate ? 'goal-deadline--late' : ''}">الموعد: ${formatDate(g.deadline)} ${isLate ? '(متأخر)' : ''}</div>` : ''}
      <div class="goal-card-actions">
        <button class="btn-ghost btn-sm btn-update-goal" data-id="${g.id}">تحديث التقدم</button>
        <button class="btn-ghost btn-sm btn-edit-goal" data-id="${g.id}">تعديل</button>
        <button class="btn-danger btn-sm btn-delete-goal" data-id="${g.id}">حذف</button>
      </div>
    </div>`;
  }).join('');

  list.querySelectorAll('.btn-edit-goal').forEach(btn => {
    btn.addEventListener('click', e => openGoalModal(e.currentTarget.dataset.id));
  });
  list.querySelectorAll('.btn-delete-goal').forEach(btn => {
    btn.addEventListener('click', e => {
      const id = e.currentTarget.dataset.id;
      confirmAction('حذف هذا الهدف؟', () => {
        STATE.goals = STATE.goals.filter(g => g.id !== id);
        saveState(); renderGoals();
      });
    });
  });
  list.querySelectorAll('.btn-update-goal').forEach(btn => {
    btn.addEventListener('click', e => {
      const id = e.currentTarget.dataset.id;
      const g = STATE.goals.find(x => x.id === id);
      if (!g) return;
      const val = prompt(`القيمة الحالية لـ "${g.name}" (الحالية: ${g.current}):`);
      if (val === null) return;
      const n = parseFloat(val);
      if (isNaN(n)) { showToast('قيمة غير صحيحة', '⚠️'); return; }
      g.current = n;
      if (goalProgress(g) >= 100) { g.status = 'done'; showToast('🎉 أنجزت هدفك!'); }
      saveState(); renderGoals();
    });
  });
}

function openGoalModal(id) {
  const g = id ? STATE.goals.find(x => x.id === id) : null;
  $('modal-goal-title').textContent = g ? 'تعديل الهدف' : 'هدف جديد';
  $('goal-name').value = g?.name || '';
  $('goal-type').value = g?.type || 'weight';
  $('goal-current').value = g?.current || '';
  $('goal-target').value = g?.target || '';
  $('goal-deadline').value = g?.deadline || '';
  $('goal-edit-id').value = g?.id || '';
  openModal('modal-goal');
}

// ── RENDER: LIBRARY ────────────────────────────────────────
function renderLibrary(filter='all', search='') {
  let exercises = [...EXERCISES_DB, ...getCustomExercises()];
  if (filter !== 'all') exercises = exercises.filter(e => e.muscle === filter);
  if (search) {
    const q = search.toLowerCase();
    exercises = exercises.filter(e => e.name.includes(q) || (e.nameEn||'').toLowerCase().includes(q));
  }

  const grid = $('library-exercises-grid');
  grid.innerHTML = exercises.map(ex => {
    const pr = STATE.personalRecords[ex.id];
    return `
    <div class="exercise-card" data-ex-id="${ex.id}">
      <div class="exercise-card__icon">${ex.icon||'💪'}</div>
      <div class="exercise-card__body">
        <div class="exercise-card__name">${ex.name}</div>
        <div class="exercise-card__meta">
          <span>${MUSCLE_LABELS[ex.muscle]||ex.muscle}</span>
          <span>·</span>
          <span>${ex.equipment === 'barbell' ? 'بار' : ex.equipment === 'dumbbell' ? 'دمبل' : ex.equipment === 'cable' ? 'كيبل' : ex.equipment === 'machine' ? 'جهاز' : ex.equipment === 'bodyweight' ? 'وزن جسم' : ex.equipment}</span>
        </div>
      </div>
      ${pr ? `<div class="exercise-card__pr">🏆 ${pr.weight}×${pr.reps}</div>` : ''}
    </div>`;
  }).join('') || '<p style="color:var(--txt-4);text-align:center;padding:32px">لا توجد نتائج</p>';

  grid.querySelectorAll('.exercise-card').forEach(card => {
    card.addEventListener('click', () => openExerciseDetail(card.dataset.exId));
  });
}

function getCustomExercises() {
  return JSON.parse(localStorage.getItem('quwwa_custom_ex') || '[]');
}

function saveCustomExercise(ex) {
  const arr = getCustomExercises();
  arr.push(ex);
  localStorage.setItem('quwwa_custom_ex', JSON.stringify(arr));
}

function openExerciseDetail(exId, fromPicker=false) {
  const ex = getEx(exId) || getCustomExercises().find(e => e.id === exId);
  if (!ex) return;
  const pr = STATE.personalRecords[exId];

  $('detail-ex-name').textContent = ex.name;
  $('detail-ex-body').innerHTML = `
    <div class="ex-detail-header">
      <div class="ex-detail-icon">${ex.icon||'💪'}</div>
      <div class="ex-detail-info">
        <div class="ex-detail-name">${ex.name}</div>
        <div class="ex-detail-muscle">${MUSCLE_LABELS[ex.muscle]||ex.muscle}</div>
      </div>
    </div>
    <div class="ex-detail-tags">
      ${(ex.muscles||[]).map(m=>`<span class="ex-detail-tag">${m}</span>`).join('')}
      <span class="ex-detail-tag">${LEVEL_LABELS[ex.difficulty]||ex.difficulty}</span>
    </div>
    ${pr ? `<div class="ex-detail-pr-box">
      <div class="ex-detail-pr-label">رقمك الشخصي</div>
      <div class="ex-detail-pr-val">🏆 ${pr.weight}كجم × ${pr.reps}</div>
    </div>` : ''}
    ${(ex.steps||[]).length ? `
    <div>
      <div class="section-title" style="margin-bottom:12px">خطوات الأداء</div>
      <div class="ex-detail-steps">
        ${ex.steps.map((s,i)=>`<div class="ex-detail-step">
          <div class="ex-detail-step-num">${i+1}</div>
          <div class="ex-detail-step-text">${s}</div>
        </div>`).join('')}
      </div>
    </div>` : ''}`;

  $('btn-add-from-detail').dataset.exId = exId;
  $('btn-add-from-detail').textContent = fromPicker ? 'إضافة للتمرين' : (activeSession ? 'إضافة للتمرين النشط' : 'ابدأ تمريناً بهذا التمرين');
  openModal('modal-exercise-detail');
}

// ── RENDER: PROGRAMS ───────────────────────────────────────
function renderPrograms() {
  renderActiveProgramCard();
  const grid = $('programs-grid');
  grid.innerHTML = PROGRAMS_DB.map(p => `
    <div class="program-card ${STATE.activeProgramId === p.id ? 'program-card--active' : ''}" data-prog-id="${p.id}">
      <div class="program-card__icon">${p.icon}</div>
      <div class="program-card__body">
        <div class="program-card__name">${p.name}</div>
        <div class="program-card__meta">
          <span class="program-badge program-badge--${p.level}">${LEVEL_LABELS[p.level]}</span>
          <span>${p.days} أيام</span>
          <span>${p.duration} دقيقة</span>
        </div>
        <div class="program-card__goal">${GOAL_LABELS[p.goal]||p.goal}</div>
      </div>
    </div>`).join('');

  grid.querySelectorAll('.program-card').forEach(card => {
    card.addEventListener('click', () => openProgramDetail(card.dataset.progId));
  });

  // custom programs
  const myList = $('my-programs-list');
  const custom = STATE.customPrograms;
  if (!custom.length) {
    myList.innerHTML = '<p style="color:var(--txt-4);font-size:14px">لم تنشئ أنظمة مخصصة بعد.</p>';
    return;
  }
  myList.innerHTML = custom.map(p => `
    <div class="program-card ${STATE.activeProgramId === p.id ? 'program-card--active' : ''}" data-prog-id="${p.id}">
      <div class="program-card__icon">⚙️</div>
      <div class="program-card__body">
        <div class="program-card__name">${p.name}</div>
        <div class="program-card__meta">
          <span class="program-badge program-badge--${p.level}">${LEVEL_LABELS[p.level]||p.level}</span>
          <span>${p.days} أيام</span>
        </div>
      </div>
    </div>`).join('');

  myList.querySelectorAll('.program-card').forEach(card => {
    card.addEventListener('click', () => openProgramDetail(card.dataset.progId, true));
  });
}

function renderActiveProgramCard() {
  const prog = getActiveProgram();
  const block = $('active-program-card');
  if (!prog) {
    block.innerHTML = `<div style="color:var(--txt-4);text-align:center;padding:16px;background:var(--surface);border:1px solid var(--border);border-radius:var(--r-lg)">لا يوجد نظام نشط حالياً</div>`;
    return;
  }
  block.innerHTML = `
    <div class="active-prog-card">
      <div class="active-prog-info">
        <div class="active-prog-label">النشط</div>
        <div class="active-prog-name">${prog.name}</div>
        <div class="active-prog-meta">${prog.days} أيام · ${GOAL_LABELS[prog.goal]||prog.goal}</div>
      </div>
      <button class="btn-danger btn-sm" onclick="deactivateProgram()">إيقاف</button>
    </div>`;
}

function getActiveProgram() {
  if (!STATE.activeProgramId) return null;
  return PROGRAMS_DB.find(p => p.id === STATE.activeProgramId)
    || STATE.customPrograms.find(p => p.id === STATE.activeProgramId)
    || null;
}

function openProgramDetail(id, isCustom=false) {
  const prog = PROGRAMS_DB.find(p=>p.id===id) || STATE.customPrograms.find(p=>p.id===id);
  if (!prog) return;
  $('prog-detail-name').textContent = prog.name;
  $('btn-activate-program').dataset.progId = id;

  $('prog-detail-body').innerHTML = `
    <div class="prog-detail-stats">
      <div class="prog-detail-stat"><div class="prog-detail-stat__val">${prog.days}</div><div class="prog-detail-stat__lbl">أيام</div></div>
      <div class="prog-detail-stat"><div class="prog-detail-stat__val">${prog.duration||'—'}</div><div class="prog-detail-stat__lbl">دقيقة</div></div>
      <div class="prog-detail-stat"><div class="prog-detail-stat__val">${LEVEL_LABELS[prog.level]}</div><div class="prog-detail-stat__lbl">مستوى</div></div>
    </div>
    <p style="font-size:14px;color:var(--txt-3);margin-bottom:12px">${prog.description||''}</p>
    <div class="section-title" style="margin-bottom:12px">جدول الأيام</div>
    <div class="prog-detail-days">
      ${(prog.schedule||[]).map(day => `
        <div class="prog-day-block">
          <div class="prog-day-hd">
            <span>${day.day}</span>
            <span style="font-size:13px;color:var(--txt-3)">${day.name}</span>
          </div>
          ${day.exercises.length ? `<div class="prog-day-exercises">
            ${day.exercises.map(e => {
              const ex = getEx(e.id);
              return `<div class="prog-day-ex">
                <div class="prog-day-ex-dot"></div>
                <div class="prog-day-ex-name">${ex?.name||e.id}</div>
                <div class="prog-day-ex-sets">${e.sets}×${e.reps}</div>
              </div>`;
            }).join('')}
          </div>` : `<div style="padding:8px 16px;font-size:13px;color:var(--txt-4)">راحة</div>`}
        </div>`).join('')}
    </div>`;

  openModal('modal-program-detail');
}

function activateProgram(id) {
  STATE.activeProgramId = id;
  saveState();
  closeModal('modal-program-detail');
  showToast('تم تفعيل النظام! 🎯');
  renderPrograms();
}

function deactivateProgram() {
  STATE.activeProgramId = null;
  saveState();
  showToast('تم إيقاف النظام');
  renderPrograms();
}

// ── RENDER: MEASUREMENTS ───────────────────────────────────
function renderMeasurements() {
  const meas = [...STATE.measurements].sort((a,b)=>b.date.localeCompare(a.date));
  const latest = meas[0];
  const prev = meas[1];

  const fields = [
    { key:'weight', label:'الوزن', unit:'كجم' },
    { key:'bodyfat', label:'الدهون', unit:'%' },
    { key:'arm', label:'الذراع', unit:'سم' },
    { key:'chest', label:'الصدر', unit:'سم' },
    { key:'waist', label:'الخصر', unit:'سم' },
    { key:'thigh', label:'الفخذ', unit:'سم' },
  ];

  $('measurements-summary').innerHTML = fields.map(f => {
    if (!latest || latest[f.key] == null) return `
      <div class="meas-tile">
        <div class="meas-tile__label">${f.label}</div>
        <div class="meas-tile__val" style="color:var(--txt-4)">—</div>
      </div>`;
    const val = latest[f.key];
    const prevVal = prev?.[f.key];
    const delta = prevVal != null ? (val - prevVal) : null;
    const deltaClass = delta === null ? '' : (delta > 0 ? '' : 'meas-tile__delta--neg');
    const deltaSign = delta > 0 ? '+' : '';
    return `
      <div class="meas-tile">
        <div class="meas-tile__label">${f.label}</div>
        <div class="meas-tile__val">${val}<span class="meas-tile__unit"> ${f.unit}</span></div>
        ${delta !== null ? `<div class="meas-tile__delta ${deltaClass}">${deltaSign}${delta.toFixed(1)} ${f.unit}</div>` : ''}
      </div>`;
  }).join('');

  // chart
  const canvas = $('chart-measurements');
  const chartData = [...meas].reverse().slice(-10);
  drawLineChart(canvas, chartData.map(m=>m.date), chartData.map(m=>m.weight||0), '#C8FF47', 'كجم');

  // log
  $('measurements-log').innerHTML = meas.slice(0,20).map(m => `
    <div class="meas-log-item">
      <div class="meas-log-date">${formatDate(m.date)}</div>
      <div class="meas-log-vals">
        ${m.weight ? `<div class="meas-log-weight">${m.weight} كجم</div>` : ''}
        ${m.bodyfat ? `<div style="font-size:13px;color:var(--txt-3)">${m.bodyfat}%</div>` : ''}
        <button class="icon-btn" onclick="deleteMeasurement('${m.id}')" aria-label="حذف" style="width:28px;height:28px">🗑️</button>
      </div>
    </div>`).join('') || '<p style="color:var(--txt-4);text-align:center;padding:16px">لا توجد قياسات بعد</p>';
}

function deleteMeasurement(id) {
  confirmAction('حذف هذا القياس؟', () => {
    STATE.measurements = STATE.measurements.filter(m => m.id !== id);
    saveState(); renderMeasurements();
  });
}

// ── RENDER: PROFILE ────────────────────────────────────────
function renderProfile() {
  const p = STATE.profile;
  const initial = (p.name || 'م').slice(0,1);
  $('profile-avatar').textContent = initial;
  $('profile-name-display').textContent = p.name || 'ضيف';
  $('profile-level-display').textContent = `${LEVEL_LABELS[p.level]||'مبتدئ'} · هدف: ${GOAL_LABELS[p.mainGoal]||''}`;
  $('units-display').textContent = p.units === 'metric' ? 'كجم / سم' : 'رطل / إنش';
  $('rest-duration-display').textContent = (p.restDuration || 90) + ' ثانية';
  $('week-start-display').textContent = p.weekStart === 'sat' ? 'السبت' : 'الأحد';
  const themeToggle = $('theme-toggle');
  const isDark = document.documentElement.getAttribute('data-theme') !== 'light';
  themeToggle.setAttribute('aria-checked', isDark ? 'true' : 'false');
}

function openProfileEdit() {
  const p = STATE.profile;
  $('edit-name').value = p.name || '';
  $('edit-age').value = p.age || '';
  $('edit-gender').value = p.gender || 'male';
  $('edit-height').value = p.height || '';
  $('edit-weight').value = p.weight || '';
  $('edit-level').value = p.level || 'beginner';
  $('edit-main-goal').value = p.mainGoal || 'general';
  $('edit-weekly-days').value = p.weeklyDays || 3;
  openModal('modal-profile-edit');
}

// ── EXERCISE PICKER (for workout log) ─────────────────────
function openExercisePicker() {
  renderPickerList('all', '');
  openModal('modal-exercise-picker');
}

function renderPickerList(muscle='all', search='') {
  let exercises = [...EXERCISES_DB, ...getCustomExercises()];
  if (muscle !== 'all') exercises = exercises.filter(e => e.muscle === muscle);
  if (search) {
    const q = search.toLowerCase();
    exercises = exercises.filter(e => e.name.includes(q) || (e.nameEn||'').toLowerCase().includes(q));
  }
  $('picker-list').innerHTML = exercises.map(ex => `
    <div class="exercise-card" data-ex-id="${ex.id}" style="cursor:pointer">
      <div class="exercise-card__icon">${ex.icon||'💪'}</div>
      <div class="exercise-card__body">
        <div class="exercise-card__name">${ex.name}</div>
        <div class="exercise-card__meta"><span>${MUSCLE_LABELS[ex.muscle]||''}</span></div>
      </div>
    </div>`).join('');

  $('picker-list').querySelectorAll('.exercise-card').forEach(card => {
    card.addEventListener('click', () => addExerciseToSession(card.dataset.exId));
  });
}

// ── PR CELEBRATION ─────────────────────────────────────────
function showPRCelebration(exId, weight, reps) {
  const ex = getEx(exId);
  $('pr-ex-name').textContent = ex?.name || exId;
  $('pr-new-val').textContent = `${weight} كجم × ${reps}`;
  $('pr-celebration').hidden = false;
}

// ── MODAL HELPERS ──────────────────────────────────────────
function openModal(id) {
  const m = $(id);
  if (m) m.hidden = false;
}

function closeModal(id) {
  const m = $(id);
  if (m) m.hidden = true;
}

function confirmAction(msg, onOk) {
  $('confirm-msg').textContent = msg;
  openModal('modal-confirm');
  $('btn-confirm-ok').onclick = () => { closeModal('modal-confirm'); onOk(); };
}

// ── THEME ──────────────────────────────────────────────────
function applyTheme(theme) {
  document.documentElement.setAttribute('data-theme', theme);
  STATE.profile.theme = theme;
}

function toggleTheme() {
  const current = document.documentElement.getAttribute('data-theme');
  const next = current === 'light' ? 'dark' : 'light';
  applyTheme(next);
  saveState();
  renderProfile();
}

// ── DATA EXPORT / IMPORT ───────────────────────────────────
function exportData() {
  const json = JSON.stringify(STATE, null, 2);
  const blob = new Blob([json], { type:'application/json' });
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url;
  a.download = `quwwa-backup-${today()}.json`;
  a.click();
  URL.revokeObjectURL(url);
  showToast('تم التصدير بنجاح');
}

function importData() {
  const input = document.createElement('input');
  input.type = 'file';
  input.accept = '.json';
  input.onchange = e => {
    const file = e.target.files[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = ev => {
      try {
        const data = JSON.parse(ev.target.result);
        Object.assign(STATE, data);
        saveState();
        navigate('home');
        showToast('تم الاستيراد بنجاح ✓');
      } catch { showToast('ملف غير صحيح', '✕'); }
    };
    reader.readAsText(file);
  };
  input.click();
}

// ── ONBOARDING ─────────────────────────────────────────────
function showOnboarding() {
  openModal('modal-onboarding');
}

function completeOnboarding() {
  const name = $('onboard-name').value.trim();
  if (!name) { showToast('من فضلك أدخل اسمك', '⚠️'); return; }
  STATE.profile.name = name;
  STATE.profile.mainGoal = $('onboard-goal').value;
  STATE.profile.level = $('onboard-level').value;
  STATE.onboardingDone = true;

  // Suggest a program based on level
  if (STATE.profile.level === 'beginner') STATE.activeProgramId = 'beginner';
  else if (STATE.profile.mainGoal === 'fat_loss') STATE.activeProgramId = 'fatloss';
  else STATE.activeProgramId = 'ppl';

  saveState();
  closeModal('modal-onboarding');
  renderHome();
  showToast(`مرحباً ${name}! 💪`);

  // Add demo measurements for new users
  if (!STATE.measurements.length) {
    STATE.measurements.push({
      id: uid(), date: today(),
      weight: STATE.profile.weight || 80,
      bodyfat: null, arm: null, chest: null, waist: null, thigh: null
    });
    saveState();
  }
}

// ── SEED DEMO DATA ─────────────────────────────────────────
function seedDemoData() {
  if (STATE.sessions.length > 0) return;

  const daysAgo = n => {
    const d = new Date();
    d.setDate(d.getDate() - n);
    return d.toISOString().slice(0,10);
  };

  STATE.sessions = [
    { id:uid(), date:daysAgo(1), name:'Push — صدر وأكتاف', programId:'ppl', duration:3480,
      exercises:[
        { id:'ex1', sets:[{weight:80,reps:8,done:true},{weight:80,reps:7,done:true},{weight:75,reps:8,done:true},{weight:75,reps:8,done:true}] },
        { id:'ex9', sets:[{weight:50,reps:8,done:true},{weight:50,reps:8,done:true},{weight:47.5,reps:8,done:true}] },
        { id:'ex14', sets:[{weight:30,reps:12,done:true},{weight:30,reps:12,done:true},{weight:30,reps:10,done:true}] },
      ]},
    { id:uid(), date:daysAgo(3), name:'Pull — ظهر وبايسبس', programId:'ppl', duration:3120,
      exercises:[
        { id:'ex5', sets:[{weight:0,reps:8,done:true},{weight:0,reps:7,done:true},{weight:0,reps:6,done:true}] },
        { id:'ex7', sets:[{weight:70,reps:8,done:true},{weight:70,reps:8,done:true},{weight:65,reps:10,done:true}] },
        { id:'ex12', sets:[{weight:40,reps:10,done:true},{weight:40,reps:10,done:true},{weight:37.5,reps:12,done:true}] },
      ]},
    { id:uid(), date:daysAgo(5), name:'Legs — أرجل', programId:'ppl', duration:3900,
      exercises:[
        { id:'ex16', sets:[{weight:100,reps:6,done:true},{weight:100,reps:6,done:true},{weight:100,reps:5,done:true},{weight:120,reps:3,done:true}] },
        { id:'ex17', sets:[{weight:120,reps:5,done:true},{weight:120,reps:5,done:true},{weight:115,reps:5,done:true}] },
        { id:'ex20', sets:[{weight:0,reps:20,done:true},{weight:0,reps:20,done:true}] },
      ]},
    { id:uid(), date:daysAgo(8), name:'Push — صدر وأكتاف', programId:'ppl', duration:3300,
      exercises:[
        { id:'ex1', sets:[{weight:77.5,reps:8,done:true},{weight:77.5,reps:8,done:true},{weight:75,reps:8,done:true}] },
        { id:'ex3', sets:[{weight:60,reps:10,done:true},{weight:60,reps:9,done:true},{weight:57.5,reps:10,done:true}] },
      ]},
  ];

  STATE.measurements = [
    { id:uid(), date:daysAgo(30), weight:84, bodyfat:18, arm:36, chest:98, waist:90, thigh:56 },
    { id:uid(), date:daysAgo(20), weight:83, bodyfat:17.5, arm:36.5, chest:99, waist:89, thigh:56.5 },
    { id:uid(), date:daysAgo(10), weight:82.5, bodyfat:17, arm:37, chest:100, waist:88, thigh:57 },
    { id:uid(), date:today(),     weight:82, bodyfat:16.5, arm:37.5, chest:101, waist:87, thigh:57.5 },
  ];

  STATE.personalRecords = {
    ex1: { weight:80, reps:8, date:daysAgo(1) },
    ex16:{ weight:120, reps:3, date:daysAgo(5) },
    ex17:{ weight:120, reps:5, date:daysAgo(5) },
    ex7: { weight:70, reps:8, date:daysAgo(3) },
    ex12:{ weight:40, reps:10, date:daysAgo(3) },
    ex9: { weight:50, reps:8, date:daysAgo(1) },
  };

  STATE.goals = [
    { id:uid(), name:'الوصول إلى 80 كجم', type:'lose_weight', startVal:84, current:82, target:80, deadline: new Date(Date.now()+60*86400000).toISOString().slice(0,10), status:'active' },
    { id:uid(), name:'سكوات 140 كجم', type:'lift', current:120, target:140, deadline: new Date(Date.now()+90*86400000).toISOString().slice(0,10), status:'active' },
    { id:uid(), name:'5 تمارين أسبوعياً', type:'sessions', current:4, target:5, status:'active' },
  ];

  STATE.profile.name = 'أحمد';
  STATE.profile.level = 'intermediate';
  STATE.profile.mainGoal = 'strength';
  STATE.profile.weeklyDays = 5;
  STATE.profile.weight = 82;
  STATE.profile.height = 178;
  STATE.activeProgramId = 'ppl';
  STATE.onboardingDone = true;

  saveState();
}

// ── EVENT BINDINGS ─────────────────────────────────────────
function bindEvents() {
  // Nav
  document.querySelectorAll('[data-nav]').forEach(btn => {
    btn.addEventListener('click', () => navigate(btn.dataset.nav));
  });

  // Section links
  document.addEventListener('click', e => {
    const link = e.target.closest('[data-nav]');
    if (link && !link.classList.contains('nav-item')) navigate(link.dataset.nav);
  });

  // Header back
  $('hdr-back').addEventListener('click', () => navigate('home'));

  // Home
  $('btn-start-workout').addEventListener('click', () => navigate('workout-log'));

  // Workout log
  $('btn-add-exercise').addEventListener('click', openExercisePicker);
  $('btn-finish-workout').addEventListener('click', finishSession);
  $('btn-save-draft').addEventListener('click', () => {
    if (activeSession) { STATE.draftSession = { ...activeSession }; saveState(); showToast('تم حفظ المسودة'); }
  });

  // Summary modal
  $('btn-save-session').addEventListener('click', saveSession);
  $('btn-discard-session').addEventListener('click', () => {
    confirmAction('تجاهل هذا التمرين؟', () => {
      activeSession = null;
      clearInterval(sessionTimerInterval);
      closeModal('modal-workout-summary');
      navigate('home');
    });
  });

  // Exercise picker
  $('picker-search').addEventListener('input', e => {
    const muscle = document.querySelector('#picker-muscle-filter .chip--active')?.dataset.muscle || 'all';
    renderPickerList(muscle, e.target.value);
  });
  $('picker-muscle-filter').addEventListener('click', e => {
    const btn = e.target.closest('[data-muscle]');
    if (!btn) return;
    $('picker-muscle-filter').querySelectorAll('.chip').forEach(c => c.classList.remove('chip--active'));
    btn.classList.add('chip--active');
    renderPickerList(btn.dataset.muscle, $('picker-search').value);
  });
  $('btn-add-custom-ex').addEventListener('click', () => {
    closeModal('modal-exercise-picker');
    openModal('modal-custom-exercise');
  });

  // Custom exercise
  $('btn-save-custom-ex').addEventListener('click', () => {
    const name = $('custom-ex-name').value.trim();
    if (!name) { showToast('أدخل اسم التمرين', '⚠️'); return; }
    const ex = {
      id: 'custom_' + uid(),
      name, muscle: $('custom-ex-muscle').value,
      equipment: $('custom-ex-equipment').value,
      difficulty: 'beginner', icon: '💪', steps: [], muscles: []
    };
    saveCustomExercise(ex);
    closeModal('modal-custom-exercise');
    addExerciseToSession(ex.id);
    showToast('تم إضافة التمرين');
  });

  // Exercise detail
  $('btn-add-from-detail').addEventListener('click', e => {
    const exId = e.currentTarget.dataset.exId;
    addExerciseToSession(exId);
    closeModal('modal-exercise-detail');
  });

  // Library filters
  $('muscle-filter').addEventListener('click', e => {
    const btn = e.target.closest('[data-muscle]');
    if (!btn) return;
    $('muscle-filter').querySelectorAll('.chip').forEach(c => c.classList.remove('chip--active'));
    btn.classList.add('chip--active');
    renderLibrary(btn.dataset.muscle, $('library-search').value);
  });
  $('library-search').addEventListener('input', e => {
    const muscle = document.querySelector('#muscle-filter .chip--active')?.dataset.muscle || 'all';
    renderLibrary(muscle, e.target.value);
  });

  // Goals
  $('btn-add-goal').addEventListener('click', () => openGoalModal(null));
  $('btn-add-goal-empty').addEventListener('click', () => openGoalModal(null));
  $('btn-save-goal').addEventListener('click', () => {
    const name = $('goal-name').value.trim();
    const type = $('goal-type').value;
    const current = parseFloat($('goal-current').value);
    const target = parseFloat($('goal-target').value);
    const deadline = $('goal-deadline').value;
    const editId = $('goal-edit-id').value;
    if (!name || isNaN(target)) { showToast('أكمل الحقول المطلوبة', '⚠️'); return; }
    if (editId) {
      const g = STATE.goals.find(x => x.id === editId);
      if (g) Object.assign(g, { name, type, current: isNaN(current)?g.current:current, target, deadline });
    } else {
      STATE.goals.push({ id:uid(), name, type, startVal:current, current: isNaN(current)?0:current, target, deadline, status:'active' });
    }
    saveState(); closeModal('modal-goal'); renderGoals();
    showToast(editId ? 'تم تحديث الهدف' : 'تم إضافة الهدف 🎯');
  });

  // Measurements
  $('btn-add-measurement').addEventListener('click', () => {
    $('meas-date').value = today();
    openModal('modal-measurement');
  });
  $('btn-save-measurement').addEventListener('click', () => {
    const date = $('meas-date').value || today();
    const meas = {
      id: uid(), date,
      weight:   parseFloat($('meas-weight').value) || null,
      bodyfat:  parseFloat($('meas-bodyfat').value) || null,
      arm:      parseFloat($('meas-arm').value) || null,
      chest:    parseFloat($('meas-chest').value) || null,
      waist:    parseFloat($('meas-waist').value) || null,
      thigh:    parseFloat($('meas-thigh').value) || null,
      notes:    $('meas-notes').value,
    };
    if (!Object.values(meas).slice(2).some(v=>v)) { showToast('أدخل قياساً واحداً على الأقل', '⚠️'); return; }
    STATE.measurements.push(meas);
    if (meas.weight) STATE.profile.weight = meas.weight;
    saveState();
    closeModal('modal-measurement');
    renderMeasurements();
    showToast('تم حفظ القياس ✓');
  });

  // Programs
  $('btn-create-program').addEventListener('click', () => {
    $('prog-edit-id').value = '';
    $('prog-name').value = '';
    openModal('modal-program-builder');
  });
  $('btn-activate-program').addEventListener('click', e => activateProgram(e.currentTarget.dataset.progId));
  $('btn-save-program').addEventListener('click', () => {
    const name = $('prog-name').value.trim();
    if (!name) { showToast('أدخل اسم النظام', '⚠️'); return; }
    const level = document.querySelector('#prog-level-group .chip--active')?.dataset.val || 'intermediate';
    const prog = {
      id: uid(), name, days: parseInt($('prog-days').value)||3,
      goal: $('prog-goal').value, level,
      schedule: [], description: ''
    };
    STATE.customPrograms.push(prog);
    saveState();
    closeModal('modal-program-builder');
    renderPrograms();
    showToast('تم إنشاء النظام ✓');
  });

  // Program level group
  $('prog-level-group').addEventListener('click', e => {
    const btn = e.target.closest('[data-val]');
    if (!btn) return;
    $('prog-level-group').querySelectorAll('.chip').forEach(c => c.classList.remove('chip--active'));
    btn.classList.add('chip--active');
  });

  // Profile
  $('btn-edit-profile').addEventListener('click', openProfileEdit);
  document.querySelector('[data-action="edit-profile"]')?.addEventListener('click', openProfileEdit);
  $('btn-save-profile').addEventListener('click', () => {
    const name = $('edit-name').value.trim();
    if (!name) { showToast('أدخل اسمك', '⚠️'); return; }
    Object.assign(STATE.profile, {
      name, age: parseInt($('edit-age').value)||25,
      gender: $('edit-gender').value,
      height: parseFloat($('edit-height').value)||175,
      weight: parseFloat($('edit-weight').value)||80,
      level: $('edit-level').value,
      mainGoal: $('edit-main-goal').value,
      weeklyDays: parseInt($('edit-weekly-days').value)||3,
    });
    saveState();
    closeModal('modal-profile-edit');
    renderProfile();
    showToast('تم حفظ الملف الشخصي ✓');
  });

  // Theme toggle
  $('theme-toggle').addEventListener('click', toggleTheme);
  document.querySelector('[data-action="theme"]')?.addEventListener('click', toggleTheme);

  // Data actions
  document.querySelector('[data-action="export-data"]')?.addEventListener('click', exportData);
  document.querySelector('[data-action="import-data"]')?.addEventListener('click', importData);
  document.querySelector('[data-action="clear-data"]')?.addEventListener('click', () => {
    confirmAction('مسح جميع البيانات نهائياً؟ لا يمكن التراجع.', () => {
      localStorage.removeItem(DB_KEY);
      localStorage.removeItem('quwwa_custom_ex');
      STATE = defaultState();
      activeSession = null;
      showToast('تم مسح البيانات');
      init();
    });
  });

  // Rest duration setting
  document.querySelector('[data-action="rest-timer"]')?.addEventListener('click', () => {
    const options = [60,90,120,150,180];
    const cur = STATE.profile.restDuration || 90;
    const idx = options.indexOf(cur);
    STATE.profile.restDuration = options[(idx+1) % options.length];
    saveState();
    renderProfile();
    showToast(`وقت الراحة: ${STATE.profile.restDuration} ثانية`);
  });

  // History start
  $('btn-history-start')?.addEventListener('click', () => navigate('workout-log'));

  // PR celebration dismiss
  $('btn-dismiss-pr').addEventListener('click', () => { $('pr-celebration').hidden = true; });

  // Confirm cancel
  $('btn-confirm-cancel').addEventListener('click', () => closeModal('modal-confirm'));

  // Close modals via overlay click
  document.querySelectorAll('.modal-overlay').forEach(overlay => {
    overlay.addEventListener('click', e => {
      if (e.target === overlay) overlay.hidden = true;
    });
  });

  // Close buttons
  document.querySelectorAll('.modal-close, [data-modal]').forEach(btn => {
    if (btn.dataset.modal) {
      btn.addEventListener('click', () => closeModal(btn.dataset.modal));
    }
  });

  // Smart tip dismiss
  document.querySelector('.smart-tip__close')?.addEventListener('click', () => {
    STATE.smartTipDismissed = true;
    saveState();
    $('smart-tip').hidden = true;
  });

  // Onboarding
  $('btn-onboard-done').addEventListener('click', completeOnboarding);

  // Progress range filter
  $('progress-range').addEventListener('click', e => {
    const btn = e.target.closest('[data-range]');
    if (!btn) return;
    $('progress-range').querySelectorAll('.chip').forEach(c => c.classList.remove('chip--active'));
    btn.classList.add('chip--active');
  });

  // History filters
  document.querySelector('#pg-history .filter-row')?.addEventListener('click', e => {
    const btn = e.target.closest('[data-filter]');
    if (!btn) return;
    document.querySelectorAll('#pg-history .filter-row .chip').forEach(c => c.classList.remove('chip--active'));
    btn.classList.add('chip--active');
    renderHistory();
  });

  // Units setting
  document.querySelector('[data-action="units"]')?.addEventListener('click', () => {
    STATE.profile.units = STATE.profile.units === 'metric' ? 'imperial' : 'metric';
    saveState();
    renderProfile();
    showToast(STATE.profile.units === 'metric' ? 'وحدات: كجم / سم' : 'وحدات: رطل / إنش');
  });

  // Keyboard accessibility
  document.addEventListener('keydown', e => {
    if (e.key === 'Escape') {
      document.querySelectorAll('.modal-overlay:not([hidden])').forEach(m => m.hidden = true);
    }
  });
}

// ── INIT ───────────────────────────────────────────────────
function init() {
  // Apply saved theme
  applyTheme(STATE.profile.theme || 'dark');

  // Seed demo data for new users
  if (!STATE.onboardingDone) {
    seedDemoData(); // seed first so UI has data
    // Then show onboarding on top
    setTimeout(showOnboarding, 500);
  }

  bindEvents();
  navigate('home', false);
}

// Start
document.addEventListener('DOMContentLoaded', init);

// ── SCHEDULE DATA & LOGIC ──────────────────────────────────

const DAY_TYPE_INFO = {
  rest:      { label:'راحة',     icon:'🛌', color:'var(--txt-4)' },
  chest:     { label:'صدر',      icon:'💪', color:'#E88C8C' },
  back:      { label:'ظهر',      icon:'🔙', color:'#8CB4E8' },
  legs:      { label:'أرجل',     icon:'🦵', color:'#8CE8B4' },
  shoulders: { label:'أكتاف',    icon:'🎯', color:'#E8CC8C' },
  arms:      { label:'ذراعان',   icon:'💪', color:'#CC8CE8' },
  push:      { label:'Push',     icon:'⬆️', color:'#E8A88C' },
  pull:      { label:'Pull',     icon:'⬇️', color:'#8CA8E8' },
  upper:     { label:'علوي',     icon:'⬆️', color:'#E8CC8C' },
  lower:     { label:'سفلي',     icon:'⬇️', color:'#8CE8CC' },
  fullbody:  { label:'كامل',     icon:'🌐', color:'#C8FF47' },
  cardio:    { label:'كارديو',   icon:'🏃', color:'#FF8C8C' },
};

const PRESET_SCHEDULES = {
  ppl:       ['push','pull','legs','rest','push','pull','legs'],
  ul:        ['upper','lower','rest','upper','lower','rest','rest'],
  fullbody:  ['fullbody','rest','fullbody','rest','fullbody','rest','rest'],
  brosplit:  ['chest','back','shoulders','arms','legs','rest','rest'],
};

const DAY_NAMES = ['الأحد','الاثنين','الثلاثاء','الأربعاء','الخميس','الجمعة','السبت'];

function getSchedule() {
  return STATE.weekSchedule || Array(7).fill('rest');
}

function saveSchedule(s) {
  STATE.weekSchedule = s;
  saveState();
}

// ── RENDER: SCHEDULE ───────────────────────────────────────
function renderSchedule() {
  const schedule = getSchedule();
  const todayIdx = new Date().getDay();
  const grid = document.getElementById('schedule-grid');
  if (!grid) return;

  grid.innerHTML = DAY_NAMES.map((name, i) => {
    const type = schedule[i] || 'rest';
    const info = DAY_TYPE_INFO[type] || DAY_TYPE_INFO.rest;
    const isToday = i === todayIdx;
    return `
    <div class="schedule-day ${isToday ? 'schedule-day--today' : ''} ${type === 'rest' ? 'schedule-day--rest' : ''}"
         data-day-idx="${i}" role="button" tabindex="0" aria-label="${name}: ${info.label}">
      <div class="schedule-day__num">${info.icon}</div>
      <div class="schedule-day__info">
        <div class="schedule-day__name">${name}</div>
        <div class="schedule-day__type" style="color:${info.color}">${info.label}</div>
      </div>
      ${isToday ? '<span class="schedule-day__today-badge">اليوم</span>' : ''}
      <div class="schedule-day__start" aria-hidden="true">
        <svg width="14" height="14" viewBox="0 0 24 24" fill="currentColor"><polygon points="5,3 19,12 5,21"/></svg>
      </div>
    </div>`;
  }).join('');

  grid.querySelectorAll('.schedule-day').forEach(el => {
    el.addEventListener('click', () => openEditDay(+el.dataset.dayIdx));
    el.addEventListener('keydown', e => { if (e.key === 'Enter' || e.key === ' ') openEditDay(+el.dataset.dayIdx); });
  });
}

function openEditDay(dayIdx) {
  const schedule = getSchedule();
  const currentType = schedule[dayIdx] || 'rest';
  document.getElementById('edit-day-title').textContent = DAY_NAMES[dayIdx];
  document.getElementById('edit-day-index').value = dayIdx;

  // highlight current selection
  document.querySelectorAll('.day-type-btn').forEach(btn => {
    btn.classList.toggle('day-type-btn--active', btn.dataset.type === currentType);
  });

  // clicking a type saves immediately
  document.querySelectorAll('.day-type-btn').forEach(btn => {
    btn.onclick = () => {
      const schedule = getSchedule();
      schedule[dayIdx] = btn.dataset.type;
      saveSchedule(schedule);
      document.querySelectorAll('.day-type-btn').forEach(b => b.classList.remove('day-type-btn--active'));
      btn.classList.add('day-type-btn--active');
      renderSchedule();
    };
  });

  openModal('modal-edit-day');
}

// ── GUIDE TOGGLE ───────────────────────────────────────────
function bindScheduleEvents() {
  const toggle = document.getElementById('guide-toggle');
  const body   = document.getElementById('guide-body');
  if (toggle && body) {
    toggle.addEventListener('click', () => {
      const expanded = toggle.getAttribute('aria-expanded') === 'true';
      toggle.setAttribute('aria-expanded', String(!expanded));
      body.classList.toggle('collapsed', expanded);
    });
  }

  // preset buttons
  document.querySelectorAll('.preset-btn').forEach(btn => {
    btn.addEventListener('click', () => {
      const preset = PRESET_SCHEDULES[btn.dataset.preset];
      if (!preset) return;
      saveSchedule([...preset]);
      document.querySelectorAll('.preset-btn').forEach(b => b.classList.remove('preset-btn--active'));
      btn.classList.add('preset-btn--active');
      STATE.activeProgramId = btn.dataset.preset;
      saveState();
      renderSchedule();
      showToast('تم تطبيق الجدول ✓');
    });
  });

  // reset
  const resetBtn = document.getElementById('btn-reset-schedule');
  if (resetBtn) {
    resetBtn.addEventListener('click', () => {
      confirmAction('إعادة ضبط الجدول لراحة في كل الأيام؟', () => {
        saveSchedule(Array(7).fill('rest'));
        renderSchedule();
        showToast('تم إعادة الضبط');
      });
    });
  }

  // start day workout
  const startBtn = document.getElementById('btn-start-day-workout');
  if (startBtn) {
    startBtn.addEventListener('click', () => {
      closeModal('modal-edit-day');
      navigate('workout-log');
    });
  }
}

// ── PATCH: add schedule to navigate & PAGE_TITLES ─────────
(function patchNavigate() {
  PAGE_TITLES['schedule'] = 'الجدول الأسبوعي';

  const origNavigate = window._origNavigate || navigate;
  const navMapPatch = { schedule: 'schedule' };

  // re-bind nav items to include schedule
  document.querySelectorAll('[data-nav="schedule"]').forEach(btn => {
    btn.addEventListener('click', () => navigate('schedule'));
  });
})();

// ── INIT PATCH: add schedule render & events ───────────────
(function patchInit() {
  const origRenders = window._renders || {};

  // hook into renderSchedule on page navigation
  const origNav = navigate;
  window.navigate = function(page, push) {
    origNav(page, push);
    if (page === 'schedule') {
      renderSchedule();
    }
  };

  // bind schedule events once DOM is ready
  bindScheduleEvents();

  // pre-set schedule from active program
  if (!STATE.weekSchedule && STATE.activeProgramId && PRESET_SCHEDULES[STATE.activeProgramId]) {
    STATE.weekSchedule = [...PRESET_SCHEDULES[STATE.activeProgramId]];
    saveState();
  }
})();
