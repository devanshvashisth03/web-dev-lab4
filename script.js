const QUESTIONS = [
  { q: "What is the time complexity of binary search on a sorted array?", o: ["O(n)", "O(log n)", "O(n log n)", "O(1)"], a: 1, e: "Binary search halves the search space each step, giving O(log n)." },
  { q: "Which data structure follows the LIFO principle?", o: ["Queue", "Stack", "Linked List", "Tree"], a: 1, e: "A stack removes the most recently added item first (Last In, First Out)." },
  { q: "Which language is most widely used for machine learning?", o: ["Python", "HTML", "SQL", "CSS"], a: 0, e: "Python has the richest ML ecosystem: NumPy, Pandas, Scikit-learn, TensorFlow, PyTorch." },
  { q: "In machine learning, what is overfitting?", o: ["The model is too simple to learn patterns", "The model memorises training data and performs poorly on new data", "The model trains too fast", "The dataset is too small to load"], a: 1, e: "An overfit model captures noise in the training set, so it generalises badly." },
  { q: "What does SQL stand for?", o: ["Structured Query Language", "Simple Question Language", "Sequential Query Logic", "Standard Query Library"], a: 0, e: "SQL is the Structured Query Language used to manage relational databases." },
  { q: "Which of these is a supervised learning algorithm?", o: ["K-Means clustering", "Linear regression", "PCA", "Apriori"], a: 1, e: "Linear regression learns from labelled input-output pairs, which makes it supervised." },
  { q: "What does CSS primarily control in a web page?", o: ["Page logic", "Database storage", "Presentation and layout", "Server routing"], a: 2, e: "CSS styles how HTML elements look: colours, spacing, fonts and layout." },
  { q: "Which layer of the OSI model does IP operate at?", o: ["Physical", "Transport", "Network", "Application"], a: 2, e: "The Internet Protocol works at the Network layer (Layer 3), handling addressing and routing." },
  { q: "What is an eigenvector of a matrix A?", o: ["A vector whose direction is unchanged when A is applied", "A vector with length zero", "Any vector in the matrix", "The inverse of A"], a: 0, e: "Av = λv: applying A only scales the eigenvector by the eigenvalue λ." },
  { q: "Which metric is commonly used to evaluate a classification model?", o: ["Mean Squared Error", "R-squared", "Accuracy", "Euclidean distance"], a: 2, e: "Accuracy (along with precision, recall and F1) measures classification performance." }
];

const $ = id => document.getElementById(id);
let i = 0, score = 0, answers = [], locked = false;

function show(id) { ["start", "quiz", "result"].forEach(s => $(s).classList.toggle("hidden", s !== id)); window.scrollTo(0, 0); }

function render() {
  const item = QUESTIONS[i]; locked = false;
  $("count").textContent = `Question ${i + 1} of ${QUESTIONS.length}`;
  $("score").textContent = `Score: ${score}`;
  $("bar").style.width = `${(i / QUESTIONS.length) * 100}%`;
  $("question").textContent = item.q;
  $("feedback").classList.add("hidden");
  $("nextBtn").disabled = true;
  $("nextBtn").textContent = i === QUESTIONS.length - 1 ? "See Results" : "Next";
  const box = $("options"); box.innerHTML = "";
  item.o.forEach((text, idx) => {
    const b = document.createElement("button");
    b.className = "opt"; b.type = "button";
    const k = document.createElement("span"); k.className = "k"; k.textContent = "ABCD"[idx];
    const t = document.createElement("span"); t.textContent = text;
    b.append(k, t);
    b.addEventListener("click", () => pick(idx));
    box.appendChild(b);
  });
}

function pick(idx) {
  if (locked) return; locked = true;
  const item = QUESTIONS[i], btns = [...document.querySelectorAll(".opt")];
  btns.forEach((b, n) => { b.disabled = true; if (n === item.a) b.classList.add("correct"); });
  const right = idx === item.a;
  if (right) score++; else btns[idx].classList.add("wrong");
  answers.push({ q: item.q, chosen: item.o[idx], correct: item.o[item.a], right });
  $("score").textContent = `Score: ${score}`;
  const f = $("feedback");
  f.innerHTML = ""; const strong = document.createElement("b");
  strong.textContent = right ? "Correct! " : "Not quite. ";
  f.append(strong, item.e); f.classList.remove("hidden");
  $("nextBtn").disabled = false; $("nextBtn").focus();
}

function finish() {
  show("result");
  const total = QUESTIONS.length, pct = Math.round((score / total) * 100);
  $("final").textContent = `${score}/${total}`; $("pct").textContent = `${pct}%`;
  document.querySelector(".ring").style.setProperty("--deg", `${pct * 3.6}deg`);
  const [g, m] = pct >= 80 ? ["Excellent work!", "You have a strong grasp of the fundamentals."]
    : pct >= 50 ? ["Good effort!", "You know the basics. Review the missed questions below and try again."]
    : ["Keep practising!", "Go through the review below and give it another try."];
  $("grade").textContent = g; $("msg").textContent = m;
  const rev = $("review"); rev.innerHTML = "";
  answers.forEach((a, n) => {
    const d = document.createElement("div"); d.className = "ri " + (a.right ? "ok" : "no");
    const q = document.createElement("div"); q.className = "q"; q.textContent = `${n + 1}. ${a.q}`;
    const r = document.createElement("div"); r.className = "a";
    r.textContent = a.right ? `Your answer: ${a.chosen} ✓` : `Your answer: ${a.chosen} · Correct: ${a.correct}`;
    d.append(q, r); rev.appendChild(d);
  });
}

function begin() { i = 0; score = 0; answers = []; show("quiz"); render(); }

$("startBtn").addEventListener("click", begin);
$("again").addEventListener("click", begin);
$("top").addEventListener("click", e => { e.preventDefault(); show("start"); });
$("nextBtn").addEventListener("click", () => { if (i < QUESTIONS.length - 1) { i++; render(); } else { $("bar").style.width = "100%"; finish(); } });
document.addEventListener("keydown", e => {
  if ($("quiz").classList.contains("hidden")) return;
  const n = "abcd".indexOf(e.key.toLowerCase());
  if (n > -1 && !locked) pick(n);
  else if (e.key === "Enter" && !$("nextBtn").disabled) $("nextBtn").click();
});
