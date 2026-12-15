"use strict";
const lesson={
  "kind": "fluids",
  "question": "How different are these two pH values?",
  "intro": "Compare two body fluids. The calculation uses one example from each range. Values vary with collection, location and physiology.",
  "labels": [
    "Example pH",
    "Where it comes from",
    "Why it matters",
    "Interpretation"
  ],
  "rows": [
    [
      "Arterial blood",
      "7.35–7.45",
      "7.40",
      "Arterial circulation",
      "Buffers, lungs and kidneys regulate this narrow interval.",
      "Below 7.35 is acidemia. Above 7.45 is alkalemia.",
      5
    ],
    [
      "Gastric acid",
      "1.0–3.5",
      "2.00",
      "Gastric secretions",
      "Acid promotes the activation of pepsin for protein digestion.",
      "Food and secretion change the pH of stomach contents.",
      3
    ],
    [
      "Urine",
      "4.6–8.0",
      "6.00",
      "Kidneys and urinary tract",
      "Urine carries acid equivalents out of the body.",
      "Urine pH can change as blood pH stays stable.",
      4
    ],
    [
      "Sweat",
      "4.0–6.8",
      "5.50",
      "Sweat glands",
      "Evaporation helps cool the body.",
      "Sweat composition varies with flow and sampling site.",
      3
    ],
    [
      "Saliva",
      "6.2–7.6",
      "6.80",
      "Salivary glands",
      "Bicarbonate helps buffer acids in the mouth.",
      "Salivary flow can change bicarbonate content.",
      3
    ],
    [
      "Nasal mucus",
      "5.5–6.5",
      "6.00",
      "Nasal mucosal surface",
      "Mucus traps particles in the airway.",
      "This example describes the nasal surface. Other mucus layers differ.",
      3
    ],
    [
      "Bile",
      "6.4–8.6",
      "8.00",
      "Liver and biliary tract",
      "Bile salts help disperse lipids during digestion.",
      "Duct and gallbladder bile can have different pH values.",
      4
    ],
    [
      "Semen",
      "7.2–8.0*",
      "7.60",
      "Fluid from the male reproductive tract",
      "Seminal fluid supports sperm transport.",
      "*Traditional teaching interval. Higher values also occur. Timing and measurement method matter.",
      4
    ]
  ],
  "take": [],
  "features": [
    [
      "Proton transfer",
      1,
      66,
      50,
      "Water accepts a proton from HCl and becomes H₃O⁺. A proton donor is an acid and an acceptor is a base."
    ],
    [
      "pH scale",
      2,
      50,
      67,
      "Near room temperature, pH 7 is neutral. A change of one pH unit corresponds to a tenfold difference in hydrogen ion activity."
    ],
    [
      "Arterial range",
      5,
      50,
      49,
      "7.40 is the midpoint. A reading of 7.38 falls inside the usual interval."
    ],
    [
      "Carbonic acid",
      6,
      50,
      44,
      "Carbonic acid links dissolved CO₂ and water to H⁺ and bicarbonate in a reversible system."
    ],
    [
      "Ventilation",
      7,
      22,
      48,
      "At constant production, slower removal allows CO₂ to accumulate. More CO₂ favors formation of H⁺."
    ]
  ],
  "conditions": [
    [
      "pH falls from 6 to 4",
      "The scale is logarithmic. A fall of one unit corresponds to ten times the activity.",
      2
    ],
    [
      "Ventilation decreases",
      "Assume CO₂ production stays steady and less CO₂ leaves the lungs.",
      7
    ],
    [
      "Gastric acid is lost",
      "Prolonged vomiting removes acid from the body.",
      8
    ]
  ],
  "quiz": [
    [
      "A sample changes from pH 6 to pH 4. What happens to hydrogen ion activity?",
      [
        "It doubles.",
        "It rises 100-fold.",
        "It falls 100-fold."
      ],
      1,
      "Each unit down multiplies activity by 10. Two units give 10 × 10 = 100.",
      2
    ],
    [
      "Which example fits arterial blood in its usual interval?",
      [
        "7.30",
        "7.50",
        "7.38"
      ],
      2,
      "7.38 lies between 7.35 and 7.45. A value below the midpoint can still be in range.",
      5
    ],
    [
      "Which comparison uses the correct fluid context?",
      [
        "A urine pH of 6 can coexist with arterial pH 7.40.",
        "Urine and blood must match.",
        "All mucus has the same pH."
      ],
      0,
      "The kidneys help regulate blood chemistry by varying what they excrete. Urine pH has a wider range.",
      4
    ],
    [
      "What happens when bicarbonate accepts H⁺?",
      [
        "Oxygen is produced.",
        "Carbonic acid forms.",
        "Sodium chloride forms."
      ],
      1,
      "HCO₃⁻ + H⁺ forms H₂CO₃, which can yield CO₂ and water.",
      6
    ],
    [
      "Which term describes an arterial pH of 7.30 without assigning a cause?",
      [
        "Alkalemia",
        "Respiratory acidosis",
        "Acidemia"
      ],
      2,
      "Acidemia describes the low measurement. Identifying an underlying process also requires CO₂, bicarbonate and context.",
      8
    ]
  ],
  "note": "Acidosis tends to lower pH and alkalosis tends to raise it. In a primary respiratory disturbance, CO₂ rises in acidosis and falls in alkalosis. In a primary metabolic disturbance, bicarbonate falls in acidosis and rises in alkalosis. Compensation or mixed processes can leave pH within the usual interval.",
  "model": "pH = −log₁₀ a(H⁺), often approximated as −log₁₀[H⁺] in dilute solutions. Dots show relative activity. The 0–14 scale is a common teaching window. Neutral pH depends on temperature. Fluid ranges illustrate variation and are not diagnostic cutoffs.",
  "outline": "2.2 G–H",
  "slides": "25–33",
  "sources": [
    [
      "2.4 Inorganic Compounds",
      "2-4-inorganic-compounds-essential-to-human-functioning"
    ],
    [
      "26.4 Acid-Base Balance",
      "26-4-acid-base-balance"
    ],
    [
      "Merck Manual · Acid-base regulation",
      "https://www.merckmanuals.com/professional/nephrology/acid-base-regulation-and-disorders/acid-base-regulation"
    ],
    [
      "MedlinePlus · Urine pH",
      "https://medlineplus.gov/ency/article/003583.htm"
    ],
    [
      "Reported values for sweat, saliva and gastric secretions",
      "https://pmc.ncbi.nlm.nih.gov/articles/PMC13113581/"
    ],
    [
      "Bile pH · Table 2",
      "https://pmc.ncbi.nlm.nih.gov/articles/PMC128322/#t2"
    ],
    [
      "England et al. · Nasal pH",
      "https://pubmed.ncbi.nlm.nih.gov/10196653/"
    ],
    [
      "Haugen and Grotmol · Semen pH and measurement limits",
      "https://pubmed.ncbi.nlm.nih.gov/9675619/"
    ]
  ],
  "visuals": [
    "A pH scale contrasts acidic gastric fluid at pH 2 with arterial blood at 7.40. The values are examples.",
    "A white proton moves from green chlorine to the red oxygen of water. Hydronium and chloride remain.",
    "The marker steps from pH 6 to 5 to 4. The particle count increases from one to ten to one hundred relative units.",
    "Range bars locate gastric secretions at 1.0–3.5, sweat at 4.0–6.8, nasal mucus at 5.5–6.5 and saliva at 6.2–7.6.",
    "Overlapping bars show urine at 4.6–8.0, bile at 6.4–8.6 and semen at 7.2–8.0. The semen interval is a historical example.",
    "An expanded arterial scale highlights 7.35–7.45. Markers identify 7.38 inside the interval, 7.30 below it and 7.50 above it.",
    "A reversible equation connects carbon dioxide and water to carbonic acid and then to hydrogen ion and bicarbonate. The highlighted state reverses as acid is buffered.",
    "Carbon dioxide markers accumulate during reduced ventilation, then disperse with increased ventilation. The kidney label pairs acid excretion with bicarbonate regulation.",
    "Opposing arrows identify processes that lower or raise pH. The reference band shows where their combined effects might leave a measured pH."
  ]
};
const $ = (id) => document.getElementById(id);
const video = $("film"),
  sound = $("listen"),
  experiment = $("explain");
let player = video,
  current = -1,
  shortcuts = true;
try {
  shortcuts = localStorage.getItem("ph-and-acid-base-balance-keys") !== "off";
} catch {}
// Browsers commonly block external caption requests under file://.
if (location.protocol === "file:" && typeof VTTCue === "function") {
  const track = video.querySelector("track");
  track.remove();
  const local = video.addTextTrack("captions", "English", "en");
  local.mode = "hidden";
  for (const ch of chapters)
    for (const [start, end, text] of ch.lines)
      local.addCue(new VTTCue(start, end + 0.14, text));
}
const slides=chapters.map((_,i)=>"s"+i);
const descriptions=lesson.visuals;
const stamp = (t) =>
  String(Math.floor(t / 60)).padStart(2, "0") +
  ":" +
  String(Math.floor(t % 60)).padStart(2, "0");
const press = (el, b) => el.setAttribute("aria-pressed", String(b));
$("chapters").innerHTML = chapters
  .map(
    (ch, i) =>
      "<button><b>0" +
      (i + 1) +
      "</b><span>" +
      ch.title +
      "</span><time>" +
      stamp(ch.start) +
      "</time></button>",
  )
  .join("");
const buttons = [...$("chapters").children];
buttons.forEach(
  (b, i) => (b.onclick = () => jump(chapters[i].start + 0.46, !player.paused)),
);
function update() {
  const t = player.currentTime;
  const n = Math.max(
    0,
    chapters.findLastIndex((ch) => ch.start <= t),
  );
  const ch = chapters[n];
  if (n !== current) {
    buttons.forEach((b, i) => b.setAttribute("aria-current", String(i === n)));
    $("where").textContent = "0" + (n + 1) + "  /  " + ch.loc;
    const still = $("still").querySelector("img");
    still.src = "media/" + slides[n] + ".jpg";
    still.alt = descriptions[n];
    current = n;
  }
  const phrase = ch.lines.findLast((l) => l[0] <= t);
  $("words").textContent =
    t >= ch.end
      ? "Created by Dr. Victor Garcia Martinez, MSN-FNP, RN · Lone Star College-North Harris"
      : phrase?.[2] || descriptions[n];
  $("watch").textContent = player.ended
    ? "Replay journey"
    : player.paused
      ? "Play journey"
      : "Pause journey";
}
function toggle() {
  if (player.paused)
    player.play().catch(() => {
      $("words").textContent = "Use the media controls to start playback.";
    });
  else player.pause();
}
function jump(t, resume = false, focus = false) {
  experiment.pause();
  player.pause();
  player.currentTime = t;
  update();
  if (resume) toggle();
  if (focus) {
    $("journey").focus();
    $("journey").scrollIntoView({ block: "start" });
  }
}
function mode(reduce) {
  const next = reduce ? sound : video;
  if (next === player) return;
  player.pause();
  const t = player.currentTime;
  next.preload = "metadata";
  next.volume = player.volume;
  next.muted = player.muted;
  next.playbackRate = player.playbackRate;
  next.currentTime = t;
  player = next;
  video.hidden = reduce;
  $("still").hidden = !reduce;
  press($("motion"), reduce);
  $("cc").hidden = reduce;
  update();
}
$("watch").onclick = toggle;
$("motion").onclick = () => mode(player === video);
document.addEventListener("lsc-accessibility-change", (e) =>
  mode(e.detail.reduceMotion),
);
mode(window.LSCAccessibility?.prefersReducedMotion() || false);
for (const el of [sound, video]) {
  for (const ev of ["play", "timeupdate", "pause", "ended", "seeked"])
    el.addEventListener(ev, () => {
      if (el === player) update();
    });
  el.onplay = () => experiment.pause();
  el.onratechange = () => {
    if (el === player) {
      $("rate").value = el.playbackRate + "×";
      experiment.playbackRate = el.playbackRate;
    }
  };
  el.onvolumechange = () => {
    experiment.volume = el.volume;
    experiment.muted = el.muted;
  };
}
experiment.onplay = () => player.pause();
$("rate").onchange = () =>
  (player.defaultPlaybackRate = player.playbackRate =
    parseFloat($("rate").value));
function captions() {
  const track = video.textTracks[0];
  track.mode = track.mode === "showing" ? "disabled" : "showing";
  press($("cc"), track.mode === "showing");
}
$("cc").onclick = captions;
video.textTracks.onchange = () =>
  press($("cc"), video.textTracks[0].mode === "showing");
update();
function showDialog(script) {
  player.pause();
  experiment.pause();
  $("dialogtitle").textContent = script ? "Transcript" : "Keyboard shortcuts";
  $("inside").innerHTML = script
    ? '<a href="transcript.txt">Descriptive transcript</a>' +
      chapters
        .map(
          (ch, i) =>
            "<h3>" +
            ch.title +
            '</h3><p class="muted">' +
            descriptions[i] +
            "</p>" +
            ch.lines
              .map(
                ([t, end, s]) =>
                  '<button data-sec="' +
                  t +
                  '"><time>' +
                  stamp(t) +
                  "</time>" +
                  s +
                  "</button>",
              )
              .join(""),
        )
        .join("")
    : "<p><b>K</b> plays or pauses the journey.</p><p><b>J</b> goes back 10 seconds. <b>L</b> skips ahead 10 seconds.</p><p><b>C</b> toggles video captions.</p><p><b>T</b> opens the transcript. Select a line to hear it.</p><p><b>Alt + A</b> opens accessibility preferences.</p><p><b>Escape</b> closes a dialog.</p><p>These shortcuts are active outside media controls, form fields and dialogs.</p>";
  if (!script) {
    const label = document.createElement("label"),
      checkbox = document.createElement("input");
    checkbox.type = "checkbox";
    checkbox.checked = shortcuts;
    checkbox.onchange = () => {
      shortcuts = checkbox.checked;
      try {
        localStorage.setItem("ph-and-acid-base-balance-keys", shortcuts ? "on" : "off");
      } catch {}
    };
    label.append(checkbox, "Enable single-letter shortcuts");
    $("inside").prepend(label);
  }
  $("modal").showModal();
  $("modal").scrollTop = 0;
}
$("inside").onclick = (e) => {
  const b = e.target.closest("[data-sec]");
  if (b) {
    $("modal").close();
    jump(+b.dataset.sec, true, true);
  }
};
$("script").onclick = () => showDialog(true);
$("keys").onclick = () => showDialog(false);
$("close").onclick = () => $("modal").close();
document.addEventListener("keydown", (e) => {
  if (
    !shortcuts ||
    e.altKey ||
    e.ctrlKey ||
    e.metaKey ||
    document.querySelector("dialog[open]") ||
    e.target.closest("input,select,audio,video,textarea")
  )
    return;
  const key = e.key.toLowerCase();
  if (key === "k") toggle();
  if (key === "j" || key === "l")
    jump(
      Math.max(
        0,
        Math.min(
          player.duration || chapters.at(-1).end+4,
          player.currentTime + (key === "j" ? -10 : 10),
        ),
      ),
      !player.paused,
    );
  if (key === "c" && player === video) captions();
  if (key === "t") showDialog(true);
});
const features=lesson.features.map(([name,i,x,y,desc])=>[name,"s"+i,x,y,desc,chapters[i].start+.5]);
function selectFeature(i) {
  const [name, n, x, y, body] = features[i];
  $("anatomy").src = "media/" + n + ".jpg";
  $("anatomy").alt = "The ring marks " + name + ". " + body;
  $("pin").style.left = x + "%";
  $("pin").style.top = y + "%";
  $("structureText").innerHTML =
    "<h3>" + name + "</h3><p>" + body + "</p><button>Review the scene</button>";
  $("structureText").querySelector("button").onclick = () =>
    jump(features[i][5], true, true);
  [...$("structures").children].forEach((b, j) => press(b, i === j));
}
features.forEach(([name], i) => {
  const b = document.createElement("button");
  b.textContent = name;
  b.onclick = () => {
    player.pause();
    selectFeature(i);
  };
  $("structures").append(b);
});
selectFeature(0);
document.querySelectorAll("[data-view]").forEach(
  (b) =>
    (b.onclick = () => {
      player.pause();
      experiment.pause();
      document.querySelectorAll("[data-view]").forEach((a) => {
        press(a, a === b);
        $(a.dataset.view).hidden = a !== b;
      });
    }),
);
function condition() {
  player.pause();
  experiment.pause();
  const i = $("condition").selectedIndex;
  $("changed").textContent = $("condition").options[i].text;
  $("normal").textContent=lesson.conditions[i][1];
  $("result").textContent = cases[i];
  experiment.defaultPlaybackRate = player.playbackRate;
  experiment.src = "media/case" + i + ".mp3";
  experiment.playbackRate = player.playbackRate;
  document.querySelector(".review").onclick = () =>
    jump(chapters[lesson.conditions[i][2]].start+.5, true, true);
}
$("condition").onchange = condition;
condition();
const quiz=lesson.quiz.map(([q,opts,ans,desc,i])=>[q,opts,ans,desc,chapters[i].start+.5]);
let index = 0,
  score = 0,
  marked = false;
function ask(focus) {
  marked = false;
  $("feedback").textContent = "";
  $("revisit").hidden = true;
  $("submit").hidden = false;
  $("submit").textContent = "Check answer";
  const [q, options] = quiz[index];
  $("practice").innerHTML =
    "<fieldset><legend>" +
    (index + 1) +
    " of 5 · " +
    q +
    "</legend>" +
    options
      .map(
        (s, i) =>
          '<label><input type="radio" name="option" value="' +
          i +
          '">' +
          s +
          "</label>",
      )
      .join("") +
    "</fieldset>";
  if (focus) $("practice").querySelector("input").focus();
}
$("reset").onclick = () => {
  index = score = 0;
  ask(true);
};
$("submit").onclick = () => {
  if (marked) {
    if (++index < quiz.length) return ask(true);
    $("submit").hidden = $("revisit").hidden = true;
    $("practice").textContent = "";
    $("feedback").textContent = "You answered " + score + " of 5 correctly.";
    $("reset").focus();
    return;
  }
  const answer = $("practice").querySelector("input:checked");
  if (!answer) {
    $("feedback").textContent = "Choose one answer first.";
    return;
  }
  const correct = +answer.value === quiz[index][2];
  if (correct) score++;
  $("feedback").textContent =
    (correct ? "Correct. " : "Review this idea. ") + quiz[index][3];
  $("practice").querySelector("fieldset").disabled = true;
  marked = true;
  $("revisit").hidden = false;
  $("revisit").onclick = () => jump(quiz[index][4], true, true);
  $("submit").textContent = index === 4 ? "See score" : "Next question";
};
ask(false);

const pickers = [$("pathA"),$("pathB")];
const seekScene = n => jump(chapters[n].start + .5,true,true);
function compare(changed){
  const other = 1-changed;
  if(pickers[0].value === pickers[1].value) pickers[other].value = pickers[changed].dataset.previous;
  const ids = pickers.map(p=>Number(p.dataset.previous=p.value));
  const rows = ids.map(i=>lesson.rows[i]);
  if(lesson.kind==="fluids"){
    const [lo,hi]=[...rows].sort((a,b)=>Number(a[2])-Number(b[2]));
    const diff=hi[2]-lo[2];
    const ratio=Number(Math.pow(10,diff).toPrecision(3)).toLocaleString("en-US");
    $("takeaway").textContent=diff===0 ? "Both example samples have the same pH and hydrogen ion activity." :
       "At pH "+lo[2]+", the "+lo[0].toLowerCase()+" sample has about "+ratio+" times the hydrogen ion activity of the "+hi[0].toLowerCase()+" sample at pH "+hi[2]+". The pH difference is "+diff.toFixed(2)+".";
  } else {
    const [a,b]=[...ids].sort();
    $("takeaway").textContent=lesson.take[["01","02","03","12","13","23"].indexOf(String(a)+b)];
  }
  $("comparison").replaceChildren(...rows.map(([name,key,...rest])=>{
    const el=document.createElement("article");
    const scene=rest.pop();
    el.innerHTML="<h3>"+name+"</h3><strong>"+(lesson.kind==="fluids"?"pH ":"")+key+"</strong><dl>"+
      rest.map((s,j)=>"<dt>"+lesson.labels[j]+"</dt><dd>"+s+"</dd>").join("")+"</dl><button>Review "+name+"</button>";
    el.querySelector("button").onclick=()=>seekScene(scene);
    return el;
  }));
}
pickers.forEach((p,i)=>{
  lesson.rows.forEach(([name],j)=>p.add(new Option(name,j)));
  p.selectedIndex=i;
  p.onchange=()=>{player.pause(); experiment.pause(); compare(i);};
});
compare(0);
