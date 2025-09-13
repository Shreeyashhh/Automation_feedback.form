// Funny demo questions
const funnyQuestions = [
  "How satisfied are you with the free WiFi speed that disappears when you need it most?",
  "Rate the cafeteria poha (be honest 😋).",
  "Did you understand the professor’s handwriting on the board?",
  "How likely are you to recommend the college chai to a friend?",
  "Rate the air-conditioning that works only in winters.",
  "How well did the benches support your back during 1-hour lectures?"
];

const subjects = ["Subject 1", "Subject 2", "Subject 3"];
let currentIndex = 0;

// Container
const container = document.getElementById("form-container");

// Generate subjects
subjects.forEach((subj, sIndex) => {
  const div = document.createElement("div");
  div.className = "subject";
  if (sIndex === 0) div.classList.add("active");

  const title = document.createElement("div");
  title.className = "course-title";
  title.textContent = subj;
  div.appendChild(title);

  funnyQuestions.forEach((q, qIndex) => {
    const qDiv = document.createElement("div");
    qDiv.className = "q-row";

    const qText = document.createElement("div");
    qText.className = "q-text";
    qText.textContent = q;
    qDiv.appendChild(qText);

    const opts = document.createElement("div");
    opts.className = "options";
    for (let i = 1; i <= 5; i++) {
      const optDiv = document.createElement("div");
      const inp = document.createElement("input");
      inp.type = "radio";
      inp.name = `s${sIndex}q${qIndex}`;
      inp.value = i;
      const lbl = document.createElement("label");
      lbl.textContent = i;
      optDiv.appendChild(inp);
      optDiv.appendChild(lbl);
      opts.appendChild(optDiv);
    }
    qDiv.appendChild(opts);

    const txt = document.createElement("textarea");
    txt.placeholder = "Any comments?";
    qDiv.appendChild(txt);

    div.appendChild(qDiv);
  });

  container.appendChild(div);
});

// DOM Elements
const subjectsDOM = document.querySelectorAll(".subject");
const prevBtn = document.getElementById("prev-btn");
const nextBtn = document.getElementById("next-btn");
const submitBtn = document.getElementById("submit-all");
const resetBtn = document.getElementById("reset-all");
const status = document.getElementById("status");
const successDialog = document.getElementById("success-dialog");
const goBackBtn = document.getElementById("go-back");

function showSubject(index) {
  subjectsDOM.forEach((s, i) => {
    s.classList.toggle("active", i === index);
  });
  prevBtn.disabled = index === 0;
  nextBtn.style.display = index === subjects.length - 1 ? "none" : "inline-block";
  submitBtn.style.display = index === subjects.length - 1 ? "inline-block" : "none";
}

prevBtn.addEventListener("click", () => {
  if (currentIndex > 0) {
    currentIndex--;
    showSubject(currentIndex);
  }
});

nextBtn.addEventListener("click", () => {
  if (currentIndex < subjects.length - 1) {
    currentIndex++;
    showSubject(currentIndex);
  }
});

submitBtn.addEventListener("click", () => {
  container.style.display = "none";
  document.querySelector(".controls").style.display = "none";
  status.style.display = "none";
  successDialog.style.display = "block";
});

resetBtn.addEventListener("click", () => {
  document.querySelectorAll("input[type=radio]").forEach(r => r.checked = false);
  document.querySelectorAll("textarea").forEach(t => t.value = "");
  currentIndex = 0;
  showSubject(currentIndex);
  container.style.display = "block";
  document.querySelector(".controls").style.display = "block";
  status.style.display = "block";
  successDialog.style.display = "none";
  status.textContent = "Form reset.";
});

goBackBtn.addEventListener("click", () => {
  resetBtn.click(); // reset and show form again
});
