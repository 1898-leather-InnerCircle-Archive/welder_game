const imagePrompts = [
  {
    id: "intro",
    file: "images/intro_welder.png",
    prompt: "Cinematic industrial workshop at sunrise, Hispanic welder entering the fabrication shop with hood in hand, sparks in background, steel tables, grinders, welding cables, warm orange light, realistic, dramatic, high detail, widescreen"
  },
  {
    id: 1,
    file: "images/windy_jobsite.png",
    title: "Outdoor Windy Weld",
    prompt: "Industrial welder outdoors on a windy construction site trying to weld structural steel, sparks blowing sideways, welding leads on the ground, tough blue-collar atmosphere, realistic, cinematic, high detail"
  },
  {
    id: 2,
    file: "images/oily_metal.png",
    title: "Greasy Plate Panic",
    prompt: "Close-up of a welder about to weld greasy steel plate on a fabrication bench, oil residue visible, MIG gun in hand, workshop background, realistic industrial scene, humorous tension, high detail"
  },
  {
    id: 3,
    file: "images/porosity_weld.png",
    title: "Porosity Popping Up",
    prompt: "Welder inspecting a weld bead full of porosity and pinholes under shop lights, frustrated but funny blue-collar moment, steel workbench, helmet up, realistic, gritty industrial style"
  },
  {
    id: 4,
    file: "images/vertical_up.png",
    title: "Vertical Weld Showdown",
    prompt: "Welder doing vertical-up weld on thick steel plate inside fabrication shop, sparks, molten puddle, intense concentration, realistic industrial photography style, dramatic lighting"
  },
  {
    id: 5,
    file: "images/arc_won_t_start.png",
    title: "Arc Won't Start",
    prompt: "Funny industrial scene of welder crouched beside machine that will not start arc, looking suspiciously at bad ground clamp, cables, steel table, realistic shop setting"
  },
  {
    id: 6,
    file: "images/breakroom_mask.png",
    title: "Breakroom Helmet Hair",
    prompt: "Welding shop breakroom scene, tired welder with messy helmet hair microwaving lunch while coworkers laugh, lockers and lunch boxes, humorous realistic industrial style"
  },
  {
    id: 7,
    file: "images/slag_inclusion.png",
    title: "Slag Trap",
    prompt: "Stick welder chip hammer in hand, close-up of slag inclusion defect in weld bead, fabrication shop, gritty steel textures, realistic, high detail"
  },
  {
    id: 8,
    file: "images/shared_grinder.png",
    title: "Borrowed Grinder Drama",
    prompt: "Comic industrial workshop scene where welder discovers borrowed angle grinder returned with destroyed flap disc, coworkers in background pretending not to notice, realistic and funny"
  },
  {
    id: 9,
    file: "images/thin_sheet_burnthrough.png",
    title: "Thin Sheet Trouble",
    prompt: "Welder accidentally burning through thin sheet metal during MIG welding, bright sparks, surprised expression, auto body style shop, realistic, cinematic, humorous"
  },
  {
    id: 10,
    file: "images/friday_test_piece.png",
    title: "Friday Test Piece",
    prompt: "Friday afternoon fabrication shop, foreman holding blueprint while welder stares at test piece and coffee cup, tired but funny mood, realistic industrial scene"
  }
];

const scenarios = [
  {
    id: 1,
    title: "Outdoor Windy Weld",
    time: "Monday 7:05 AM",
    image: "images/windy_jobsite.png",
    description: "You are sent to weld outside on a structure and the wind is hitting hard. Your shielding gas is flying away faster than the supervisor's promises.",
    choices: [
      "I stick with MIG. If I squint, it looks decent.",
      "I switch to Stick and work with what the environment allows.",
      "I crank the gas way up and pray like it is Sunday mass."
    ],
    outcomes: [
      {
        text: "The weld is porous and ugly. It looks like it was done by a cousin who learned from shorts in the bathroom.",
        points: -60,
        moodEffect: -2,
        foremanReaction: "Nico looks at the bead and says: \"That is not a weld, that is puffed cereal.\"",
        type: "danger",
        tag: "bad_call"
      },
      {
        text: "Good shop read. Stick handles wind better and the joint comes out solid. Even the most critical old-timer nods in silence.",
        points: 100,
        moodEffect: 2,
        foremanReaction: "Nico gives his rare version of a compliment: \"Well... you did not ruin it.\"",
        type: "success",
        tag: "smart_choice"
      },
      {
        text: "You burn gas like it is free and protection still does not improve much. The piece is kind of acceptable; your wallet is not.",
        points: -20,
        moodEffect: -1,
        foremanReaction: "Nico asks if you are welding steel or sponsoring the gas company.",
        type: "warning",
        tag: "expensive_mistake"
      }
    ]
  },
  {
    id: 2,
    title: "Greasy Plate Panic",
    time: "Monday 10:40 AM",
    image: "images/oily_metal.png",
    description: "They hand you a plate with grease, grime, and the vibe of 'this was cleaned by the budget.' It has to be welded now.",
    choices: [
      "I clean the area well and then lay the bead.",
      "I go straight in. The arc cleans everything, right?",
      "I wipe it quickly and say 'all good.'"
    ],
    outcomes: [
      {
        text: "You clean the surface and the weld flows much better. Zero drama, zero toxic smoke with a flavor of regret.",
        points: 100,
        moodEffect: 2,
        foremanReaction: "Nico nods with respect. In foreman language, that is almost a hug.",
        type: "success",
        tag: "prep"
      },
      {
        text: "The smoke looks suspicious, the bead is dirty, and a coworker yells from afar: \"Bro, that is cooking oil.\"",
        points: -70,
        moodEffect: -2,
        foremanReaction: "Nico makes you clean and redo it. Twice. Because he wants to see you suffer.",
        type: "danger",
        tag: "dirty_weld"
      },
      {
        text: "The quick wipe helped about as much as a bandage on a hydraulic leak. It is average, but screams that you were rushing.",
        points: -15,
        moodEffect: -1,
        foremanReaction: "Nico says: \"That is welded... but not well.\"",
        type: "warning",
        tag: "lazy_prep"
      }
    ]
  },
  {
    id: 3,
    title: "Porosity Popping Up",
    time: "Monday 2:15 PM",
    image: "images/porosity_weld.png",
    description: "Porosity starts showing up in the bead and everyone in the shop has a different theory, including one guy blaming Mercury retrograde.",
    choices: [
      "I check gas, nozzle, flow, and possible leaks before continuing.",
      "I turn up amperage because more power fixes everything.",
      "I grind it pretty and call it 'industrial texture.'"
    ],
    outcomes: [
      {
        text: "You find a gas issue and fix it. The bead looks clean and suddenly everyone forgets their mystical theories.",
        points: 100,
        moodEffect: 2,
        foremanReaction: "Nico says: \"Thanks for using your brain. You saved me half an hour of drama.\"",
        type: "success",
        tag: "diagnosis"
      },
      {
        text: "You added more heat without fixing the cause. Now you have porosity with an attitude.",
        points: -50,
        moodEffect: -1,
        foremanReaction: "Nico asks if your technical plan was to guess with violence.",
        type: "danger",
        tag: "wrong_knob"
      },
      {
        text: "It looks convincing... until someone with working eyes inspects it closely. The grinder does not erase the shame.",
        points: -35,
        moodEffect: -2,
        foremanReaction: "Nico says: \"Do not cover up defects. This is not TikTok.\"",
        type: "warning",
        tag: "coverup"
      }
    ]
  },
  {
    id: 4,
    title: "Vertical Weld Showdown",
    time: "Tuesday 8:20 AM",
    image: "images/vertical_up.png",
    description: "You have a vertical joint in thick material. The new guy suggests going fast vertical-down 'to finish early' with terrifying confidence.",
    choices: [
      "I do vertical-up with puddle control and patience.",
      "I run vertical-down because it looks faster.",
      "I do a huge weave like a possessed snake."
    ],
    outcomes: [
      {
        text: "Good technique. The bead ties in, penetrates, and looks professional. Even the inspector stops frowning for five seconds.",
        points: 100,
        moodEffect: 2,
        foremanReaction: "Nico mutters: \"Finally someone not improvising modern art.\"",
        type: "success",
        tag: "proper_technique"
      },
      {
        text: "You finished fast, yes. You also finished with a weld that inspires zero confidence and plenty of fear.",
        points: -65,
        moodEffect: -2,
        foremanReaction: "Nico looks at the piece and sends you to redo it without a word. That hurts more.",
        type: "danger",
        tag: "rushed"
      },
      {
        text: "The weave wanders. It is wide, hot, and a bit loud. It does not fall apart, but it is not a point of pride.",
        points: -20,
        moodEffect: -1,
        foremanReaction: "Nico asks if you were welding or signing autographs with the electrode.",
        type: "warning",
        tag: "too_much_show"
      }
    ]
  },
  {
    id: 5,
    title: "Arc Won't Start",
    time: "Tuesday 1:55 PM",
    image: "images/arc_won_t_start.png",
    description: "The machine will not start an arc and three people are already giving unsolicited advice. One even said 'hit it, it will start.'",
    choices: [
      "I check the ground clamp, connections, and consumables.",
      "I hit the machine with authority.",
      "I immediately blame the previous shift and announce sabotage."
    ],
    outcomes: [
      {
        text: "The problem was a bad ground. You fix it in minutes and avoid turning a small issue into an industrial soap opera.",
        points: 100,
        moodEffect: 1,
        foremanReaction: "Nico says: \"Perfect. Real diagnosis, zero circus.\"",
        type: "success",
        tag: "ground"
      },
      {
        text: "The machine is still the same, but now it is offended too. A coworker asks if your technical method comes with a warranty.",
        points: -45,
        moodEffect: -1,
        foremanReaction: "Nico takes the machine key from you like you are underage.",
        type: "warning",
        tag: "caveman_fix"
      },
      {
        text: "Shop gossip erupts, no one works for five minutes, and it was still the ground. Congrats, you created a novela over a loose clip.",
        points: -30,
        moodEffect: -2,
        foremanReaction: "Nico sighs so hard he almost moves the welding curtain.",
        type: "danger",
        tag: "drama"
      }
    ]
  },
  {
    id: 6,
    title: "Breakroom Helmet Hair",
    time: "Wednesday 12:10 PM",
    image: "images/breakroom_mask.png",
    description: "You walk into the breakroom with hood marks on your forehead, flattened hair, and the face of someone who breathed existence. They ask if you are a real welder today.",
    choices: [
      "I say: 'If I do not smell like metal and reheated coffee, it does not count as a shift.'",
      "I say: 'I do not know welding, I just push buttons and it sparks.'",
      "I say: 'I am only here for the freebies and to fight the grinder.'"
    ],
    outcomes: [
      {
        text: "Total shop response. They laugh, believe you, and you earn breakroom-certified respect.",
        points: 50,
        moodEffect: 1,
        foremanReaction: "Nico does not smile, but almost. For him, that is astronomical.",
        type: "success",
        tag: "funny_real"
      },
      {
        text: "Everyone looks at you weird. One guy stops giving you tips because he assumes you are a public hazard with gloves.",
        points: -40,
        moodEffect: -1,
        foremanReaction: "Nico hears it and says: \"That explains a lot, honestly.\"",
        type: "danger",
        tag: "blew_cover"
      },
      {
        text: "The line lands, but you sound more like a side character than a solid welder. It works, but not much.",
        points: 100,
        moodEffect: 0,
        foremanReaction: "Nico ignores you. Sometimes that is also peace.",
        type: "warning",
        tag: "decent_joke"
      }
    ]
  },
  {
    id: 7,
    title: "Slag Trap",
    time: "Wednesday 3:35 PM",
    image: "images/slag_inclusion.png",
    description: "With stick you see the previous bead had slag, and the helper says: 'Leave it, it is inside and nobody sees it.' That should trigger international alarms.",
    choices: [
      "I clean well between passes and fix it before moving on.",
      "I bury it with another pass and trust the magic.",
      "I spray more spatter spray. Because that clearly solves internal inclusions."
    ],
    outcomes: [
      {
        text: "You clean, fix, and the weld is good. The helper learns that 'nobody sees it' is not a quality standard.",
        points: 100,
        moodEffect: 2,
        foremanReaction: "Nico says: \"Excellent. Less magic, more craft.\"",
        type: "success",
        tag: "clean_between_passes"
      },
      {
        text: "The slag gets trapped and the problem shows up later. Hiding trash with more metal is still premium trash.",
        points: -70,
        moodEffect: -2,
        foremanReaction: "Nico looks at you with professional disappointment.",
        type: "danger",
        tag: "bury_problem"
      },
      {
        text: "The spray fixes nothing important, but at least the response was creatively useless.",
        points: -35,
        moodEffect: -1,
        foremanReaction: "Nico asks if you also put perfume on cracks.",
        type: "warning",
        tag: "random_fix"
      }
    ]
  },
  {
    id: 8,
    title: "Borrowed Grinder Drama",
    time: "Thursday 9:30 AM",
    image: "images/shared_grinder.png",
    description: "They returned your grinder with the flap disc destroyed and vibrating like a possessed blender. Three suspects and zero visible remorse.",
    choices: [
      "I say: 'Who used my grinder to fight concrete?'",
      "I stay quiet and use that junk anyway.",
      "I take someone else's grinder without asking. The cycle of violence continues."
    ],
    outcomes: [
      {
        text: "The line hits hard in the shop. Everyone laughs and the culprit brings you a new disc. Working-class justice.",
        points: 50,
        moodEffect: 1,
        foremanReaction: "Nico hears the joke, exhales through his nose, and decides not to intervene. Cultural victory.",
        type: "success",
        tag: "funny_confrontation"
      },
      {
        text: "The grinder vibrates terribly, gives you a mediocre finish, and almost loosens two childhood memories.",
        points: -45,
        moodEffect: -1,
        foremanReaction: "Nico asks why you keep using tools that clearly hate you.",
        type: "warning",
        tag: "accepting_fate"
      },
      {
        text: "Now you are the villain in someone else's story. The shop enters a cold war of shared tools.",
        points: -30,
        moodEffect: -2,
        foremanReaction: "Nico says: \"Great. Now I have two welders complaining instead of one.\"",
        type: "danger",
        tag: "retaliation"
      }
    ]
  },
  {
    id: 9,
    title: "Thin Sheet Trouble",
    time: "Thursday 2:45 PM",
    image: "images/thin_sheet_burnthrough.png",
    description: "You have thin sheet, and you know if you get excited with heat you will open more holes than the budget explanation.",
    choices: [
      "I lower heat, control travel, and work with patience.",
      "I crank it to finish fast before break.",
      "If a hole opens, I keep feeding metal to plug it, brute-force style."
    ],
    outcomes: [
      {
        text: "Fine control, good travel, zero burn-through. The piece looks clean and you almost want to take a photo.",
        points: 100,
        moodEffect: 2,
        foremanReaction: "Nico says: \"That looks like work from someone who already paid their dues.\"",
        type: "success",
        tag: "thin_control"
      },
      {
        text: "You used too much heat and the sheet opens up. You are not welding anymore: you are excavating.",
        points: -75,
        moodEffect: -2,
        foremanReaction: "Nico asks if the plan called for a joint or extra ventilation.",
        type: "danger",
        tag: "burnthrough"
      },
      {
        text: "You plug it, yes, but it is a sad, suspicious blob. Technically it exists. Aesthetically it apologizes.",
        points: -25,
        moodEffect: -1,
        foremanReaction: "Nico says: \"Not everything you cover up turns out well.\"",
        type: "warning",
        tag: "blob_fix"
      }
    ]
  },
  {
    id: 10,
    title: "Friday Test Piece",
    time: "Friday 3:40 PM",
    image: "images/friday_test_piece.png",
    description: "Friday afternoon. Nico asks you for a quick test piece to show a client. You were already mentally in the parking lot.",
    choices: [
      "I do it right anyway. Friday does not change physics.",
      "I make it 'pretty on the outside' and let God bless the rest.",
      "I ask if the client accepts artisanal vibes and a lot of confidence."
    ],
    outcomes: [
      {
        text: "Real welder discipline. The test piece is solid and the client is happy. You earned closing the week like a champion.",
        points: 120,
        moodEffect: 3,
        foremanReaction: "Nico looks at you and says: \"Good job.\" Yes, complete, no insult. Historic moment.",
        type: "success",
        tag: "finish_strong"
      },
      {
        text: "From far away it looks nice. Up close it looks like Friday. Too much Friday.",
        points: -50,
        moodEffect: -2,
        foremanReaction: "Nico sees it for two seconds and knows exactly what you did. He is disappointed, which is worse than angry.",
        type: "danger",
        tag: "fake_pretty"
      },
      {
        text: "The joke lands, but it does not answer the need. They laugh... and then you still have to do it right.",
        points: 15,
        moodEffect: 0,
        foremanReaction: "Nico says: \"Good joke. Now weld.\"",
        type: "warning",
        tag: "funny_but_not_done"
      }
    ]
  }
];

const state = {
  currentIndex: 0,
  score: 0,
  mood: 0,
  selectedScenarios: [],
  bestChoices: 0,
  chaosChoices: 0
};

function shuffleArray(arr) {
  const copy = [...arr];
  for (let i = copy.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [copy[i], copy[j]] = [copy[j], copy[i]];
  }
  return copy;
}

function beginGame() {
  document.getElementById("intro-screen").classList.add("hidden");
  document.getElementById("results-screen").classList.add("hidden");
  document.getElementById("game-screen").classList.remove("hidden");
  startGame();
}

function startGame() {
  state.currentIndex = 0;
  state.score = 0;
  state.mood = 0;
  state.bestChoices = 0;
  state.chaosChoices = 0;
  state.selectedScenarios = shuffleArray(scenarios);
  renderScenario();
}

function getMoodLabel(mood) {
  if (mood >= 5) return "RADIANT";
  if (mood >= 2) return "HAPPY";
  if (mood >= 0) return "STABLE";
  if (mood >= -2) return "IRRITATED";
  return "DEMON MODE";
}

function updateTopBar() {
  document.getElementById("score").textContent = String(state.score).padStart(4, '0');
  const moodEl = document.getElementById("foreman-mood");
  moodEl.textContent = getMoodLabel(state.mood);
  
  // Dynamic mood color
  moodEl.className = "mt-2 text-xl font-bold uppercase ";
  if (state.mood >= 2) moodEl.classList.add("text-emerald-400");
  else if (state.mood < 0) moodEl.classList.add("text-rose-500");
  else moodEl.classList.add("text-cyan-400");

  const progressPercent = (state.currentIndex / state.selectedScenarios.length) * 100;
  document.getElementById("progress-bar").style.width = `${progressPercent}%`;
  document.getElementById("progress-text").textContent = `${state.currentIndex}/${state.selectedScenarios.length}`;

  const currentScenario = state.selectedScenarios[state.currentIndex];
  if (currentScenario) {
    document.getElementById("shift-time").textContent = currentScenario.time.toUpperCase();
  }
}

function renderScenario() {
  const scenario = state.selectedScenarios[state.currentIndex];
  updateTopBar();

  const container = document.getElementById("scenario-container");
  container.className = "animate-in";
  container.innerHTML = `
    <div class="grid gap-8 lg:grid-cols-[1fr_1fr] items-start">
      <!-- Image with gaming frame -->
      <div class="relative group">
        <div class="absolute -inset-1 bg-gradient-to-r from-cyan-500 to-blue-600 rounded-2xl blur opacity-20"></div>
        <div class="relative overflow-hidden rounded-2xl border border-white/10 glass-panel shadow-2xl">
          <img src="${scenario.image}" alt="${scenario.title}" class="h-[350px] md:h-[500px] w-full object-cover" onerror="this.src='https://via.placeholder.com/600x800?text=Welding...'">
          <div class="absolute bottom-0 left-0 right-0 p-6 bg-gradient-to-t from-slate-950 to-transparent">
             <div class="ui-font text-xs text-cyan-400 mb-1 tracking-widest uppercase">Location Signal</div>
             <div class="text-white font-bold tracking-tight text-lg italic opacity-80">Fab-Shop Section 0${scenario.id}</div>
          </div>
        </div>
      </div>

      <!-- Control panel / questions -->
      <div class="space-y-6">
        <div class="glass-panel rounded-2xl p-6 border-t-4 border-amber-500 shadow-xl">
          <div class="flex items-center gap-3 mb-4">
             <span class="material-symbols-outlined text-amber-500">assignment</span>
             <h2 class="ui-font text-sm font-bold text-slate-400 uppercase tracking-[0.2em]">Task Briefing</h2>
          </div>
          <h3 class="text-3xl font-black text-white mb-4 leading-tight uppercase italic">${scenario.title}</h3>
          <p class="text-slate-300 text-lg leading-relaxed border-l-2 border-slate-700 pl-4">${scenario.description}</p>
        </div>

        <div id="choices-grid" class="space-y-3">
          ${scenario.choices.map((choice, index) => `
            <button
              class="group relative w-full overflow-hidden rounded-xl border border-white/10 bg-slate-900/50 p-4 text-left transition-all hover:bg-slate-800 hover:border-amber-500/50"
              onclick="makeChoice(${index})"
            >
              <div class="relative z-10 flex items-center gap-4">
                <span class="ui-font flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-slate-800 font-black text-amber-500 border border-white/5 group-hover:bg-amber-500 group-hover:text-slate-950 transition-colors">
                  ${String.fromCharCode(65 + index)}
                </span>
                <span class="text-slate-200 font-semibold group-hover:text-white transition-colors">${choice}</span>
              </div>
              <div class="absolute inset-0 bg-gradient-to-r from-amber-500/0 via-amber-500/5 to-amber-500/0 translate-x-[-100%] group-hover:translate-x-[100%] transition-transform duration-700"></div>
            </button>
          `).join("")}
        </div>

        <div id="outcome-box" class="hidden animate-in"></div>
      </div>
    </div>
  `;
}

function makeChoice(choiceIndex) {
  const scenario = state.selectedScenarios[state.currentIndex];
  const outcome = scenario.outcomes[choiceIndex];

  state.score += outcome.points;
  state.mood += outcome.moodEffect;

  if (outcome.points >= 90) state.bestChoices += 1;
  if (outcome.type === "danger") state.chaosChoices += 1;

  const outcomeBox = document.getElementById("outcome-box");
  const choicesGrid = document.getElementById("choices-grid");
  choicesGrid.classList.add("opacity-40", "pointer-events-none");

  const isFinal = state.currentIndex === state.selectedScenarios.length - 1;
  
  // Outcome color definitions
  const typeConfigs = {
    success: { border: "border-emerald-500/50", bg: "bg-emerald-500/10", icon: "check_circle", color: "text-emerald-400" },
    danger: { border: "border-rose-500/50", bg: "bg-rose-500/10", icon: "error", color: "text-rose-400" },
    warning: { border: "border-amber-500/50", bg: "bg-amber-500/10", icon: "warning", color: "text-amber-400" }
  };
  const config = typeConfigs[outcome.type] || typeConfigs.warning;

  outcomeBox.className = `block rounded-2xl border ${config.border} ${config.bg} p-6 shadow-2xl animate-in`;
  outcomeBox.innerHTML = `
    <div class="flex items-start gap-4">
      <span class="material-symbols-outlined text-4xl ${config.color}">${config.icon}</span>
      <div class="flex-1">
        <div class="flex justify-between items-center mb-2">
           <span class="ui-font font-bold ${config.color}">${outcome.type.toUpperCase()}</span>
           <span class="text-2xl font-black text-white">${outcome.points >= 0 ? "+" : ""}${outcome.points} PTS</span>
        </div>
        <p class="text-white text-lg mb-4 font-medium">${outcome.text}</p>
        
        <div class="rounded-xl bg-black/40 p-4 border border-white/5 relative overflow-hidden">
          <div class="absolute top-0 right-0 p-2 opacity-10">
             <span class="material-symbols-outlined text-4xl">record_voice_over</span>
          </div>
          <span class="ui-font text-[10px] text-slate-500 uppercase tracking-widest block mb-1">Radio: Nico (Foreman)</span>
          <p class="text-cyan-200 italic font-light">"${outcome.foremanReaction}"</p>
        </div>

        <button onclick="${isFinal ? "showResults()" : "nextScenario()"}" class="mt-6 w-full btn-primary py-4 rounded-xl flex items-center justify-center gap-3 text-slate-950 font-black uppercase tracking-tighter">
          <span>${isFinal ? "Finish Shift" : "Continue Work"}</span>
          <span class="material-symbols-outlined">${isFinal ? "emoji_events" : "double_arrow"}</span>
        </button>
      </div>
    </div>
  `;
  outcomeBox.classList.remove("hidden");
  updateTopBar();
}

function nextScenario() {
  state.currentIndex += 1;
  renderScenario();
}

function getRank(score) {
  if (score >= 780) return { title: "BEAD LEGEND", description: "You welded, thought, and survived like someone who has fought crooked parts and treacherous wind." };
  if (score >= 560) return { title: "SHOP CAPTAIN", description: "You moved like a real welder. Not perfect, but clearly not a tourist of the arc." };
  if (score >= 330) return { title: "RELIABLE WELDER", description: "You still need a few tricks, but nobody would kick you out for fraud." };
  if (score >= 120) return { title: "STREETWISE APPRENTICE", description: "You survived. Sometimes you chose right, sometimes on faith, but you walked out." };
  return { title: "PROFESSIONAL SUSPECT", description: "At some point everyone realized you were an impostor. The grinder knows your name and fears you." };
}

function showResults() {
  document.getElementById("game-screen").classList.add("hidden");
  const resultsScreen = document.getElementById("results-screen");
  resultsScreen.classList.remove("hidden");

  const rank = getRank(state.score);

  document.getElementById("results-content").innerHTML = `
    <div class="space-y-8 animate-in">
      <div class="text-center">
        <div class="inline-flex items-center gap-2 px-4 py-1 rounded-full bg-amber-500/20 text-amber-500 ui-font text-xs font-bold mb-4">
          WORK WEEK COMPLETE
        </div>
        <h2 class="title-font text-7xl md:text-9xl text-white leading-none">SCORE: <span class="text-amber-500">${state.score}</span></h2>
        <div class="ui-font text-2xl text-cyan-400 font-bold mt-2 uppercase tracking-tighter">${rank.title}</div>
        <p class="mt-4 text-slate-400 text-lg max-w-lg mx-auto italic">"${rank.description}"</p>
      </div>

      <div class="grid gap-4 md:grid-cols-3">
        <div class="glass-panel p-6 rounded-2xl border-b-4 border-cyan-500">
          <div class="text-slate-500 ui-font text-[10px] mb-2">FOREMAN STATUS</div>
          <div class="text-2xl font-black text-white">${getMoodLabel(state.mood)}</div>
          <p class="text-xs text-slate-400 mt-2">The reputation you leave in the breakroom.</p>
        </div>
        <div class="glass-panel p-6 rounded-2xl border-b-4 border-emerald-500">
          <div class="text-slate-500 ui-font text-[10px] mb-2">PREMIUM DECISIONS</div>
          <div class="text-2xl font-black text-white">${state.bestChoices}/${state.selectedScenarios.length}</div>
          <p class="text-xs text-slate-400 mt-2">Times you showed real craft.</p>
        </div>
        <div class="glass-panel p-6 rounded-2xl border-b-4 border-rose-500">
          <div class="text-slate-500 ui-font text-[10px] mb-2">CHAOS FACTOR</div>
          <div class="text-2xl font-black text-white">${state.chaosChoices}</div>
          <p class="text-xs text-slate-400 mt-2">Moments where you almost burned down the shop.</p>
        </div>
      </div>

      <button onclick="location.reload()" class="btn-primary w-full py-5 rounded-2xl text-slate-950 font-black text-xl flex items-center justify-center gap-3">
        <span class="material-symbols-outlined">restart_alt</span>
        RETRY SHIFT
      </button>
    </div>
  `;
}

document.addEventListener("DOMContentLoaded", () => {
  // Initialization is controlled by the HTML button
});
