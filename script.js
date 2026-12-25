// ============================================================
// 📚 QUESTION BANK — 500 questions (subject-wise)
// Format: { q: "प्रश्न", options: ["A","B","C","D"], answer: 0-3 }
// answer: 0 = पहला विकल्प, 1 = दूसरा, 2 = तीसरा, 3 = चौथा
// ============================================================

const questionBank = {

  // ===== बाल विकास एवं शिक्षाशास्त्र (100 questions) =====
  cdp: [
    { q: "1. पियाजे के अनुसार किस अवस्था में भाषा योग्यता और संप्रेषणशीलता का सर्वाधिक विकास होता है?",
      options: ["इंद्रियजनक गामक अवस्था", "पूर्व-संक्रियात्मक अवस्था", "मूर्त संक्रियात्मक अवस्था", "अमूर्त संक्रियात्मक अवस्था"], answer: 1 },
    { q: "2. कोहलबर्ग के नैतिक विकास सिद्धांत में 'अच्छे लड़के/अच्छी लड़की' वाली अवस्था कौन सी है?",
      options: ["पूर्व-परंपरागत", "परंपरागत", "उत्तर-परंपरागत", "इनमें से कोई नहीं"], answer: 1 },
    { q: "3. समावेशी शिक्षा का मुख्य उद्देश्य क्या है?",
      options: ["केवल सामान्य बच्चों को पढ़ाना", "विशेष आवश्यकता वाले बच्चों को अलग विद्यालय में पढ़ाना", "सभी बच्चों को एक ही विद्यालय में समावेशित करना", "केवल प्रतिभाशाली बच्चों को पढ़ाना"], answer: 2 },
    { q: "4. NCF 2005 के अनुसार शिक्षण का मुख्य उद्देश्य क्या है?",
      options: ["रट्टा मारकर ज्ञान देना", "बच्चों में स्वतंत्र चिंतन और समझ विकसित करना", "केवल परीक्षा पास कराना", "शिक्षक को नियंत्रण में रखना"], answer: 1 },
    { q: "5. वाइगोत्स्की के सिद्धांत में 'ZPD' का अर्थ क्या है?",
      options: ["वास्तविक विकास क्षेत्र", "संभावित विकास क्षेत्र", "सामाजिक विकास क्षेत्र", "भाषा विकास क्षेत्र"], answer: 1 },
    { q: "6. बालक के विकास में आनुवंशिकता और वातावरण का योगदान कैसा है?",
      options: ["केवल आनुवंशिकता महत्वपूर्ण", "केवल वातावरण महत्वपूर्ण", "दोनों का समान महत्व", "दोनों का कोई महत्व नहीं"], answer: 2 },
    { q: "7. प्राथमिक स्तर पर खेल आधारित शिक्षा का मुख्य लाभ क्या है?",
      options: ["बच्चे खुश रहते हैं", "सीखना स्वाभाविक और रुचिकर होता है", "शिक्षक का काम आसान होता है", "परीक्षा में अच्छे अंक आते हैं"], answer: 1 },
    { q: "8. बच्चों में सृजनात्मकता के विकास के लिए सर्वोत्तम तरीका कौन सा है?",
      options: ["रटने पर जोर देना", "खुली अभिव्यक्ति के अवसर देना", "केवल पाठ्यपुस्तक पढ़ाना", "कठोर अनुशासन रखना"], answer: 1 },
    { q: "9. समस्या समाधान विधि का मुख्य लाभ क्या है?",
      options: ["बच्चे निष्क्रिय रहते हैं", "बच्चों में स्वतंत्र चिंतन विकसित होता है", "समय की बचत होती है", "शिक्षक को आराम मिलता है"], answer: 1 },
    { q: "10. बालक की प्रथम पाठशाला किसे कहा जाता है?",
      options: ["विद्यालय", "परिवार", "समाज", "पुस्तकालय"], answer: 1 }
    // ... यहाँ और 90 questions add करें (कुल 100)
  ],

  // ===== हिंदी भाषा (100 questions) =====
  hindi: [
    { q: "11. 'प्रत्युत्तर' शब्द में कौन सी संधि है?",
      options: ["स्वर संधि", "व्यंजन संधि", "विसर्ग संधि", "इनमें से कोई नहीं"], answer: 1 },
    { q: "12. 'दुग्ध' शब्द का तद्भव रूप क्या है?",
      options: ["दुग्ध", "दूध", "दुग्धा", "दुग्धी"], answer: 1 },
    { q: "13. 'जो कभी बूढ़ा न हो' — इस वाक्यांश के लिए एक शब्द कौन सा है?",
      options: ["नित्य", "अमर", "अजर", "शाश्वत"], answer: 2 },
    { q: "14. निम्न में से कौन सा शब्द तद्भव है?",
      options: ["हस्त", "हाथ", "पत्र", "नेत्र"], answer: 1 },
    { q: "15. 'सूर्य' का पर्यायवाची शब्द कौन सा नहीं है?",
      options: ["रवि", "भानु", "दिवाकर", "चंद्र"], answer: 3 },
    { q: "16. 'निराशा' शब्द में कौन सा उपसर्ग है?",
      options: ["नि", "निर", "निरा", "न"], answer: 1 },
    { q: "17. 'जिसकी कोई तुलना न हो' — एक शब्द क्या है?",
      options: ["अतुलनीय", "अनुपम", "अद्वितीय", "उपर्युक्त सभी"], answer: 3 },
    { q: "18. 'राम ने रावण को मारा' — इस वाक्य में कौन सा वाच्य है?",
      options: ["कर्तृवाच्य", "कर्मवाच्य", "भाववाच्य", "संयुक्त वाच्य"], answer: 0 },
    { q: "19. 'मैंने पुस्तक पढ़ी' — रेखांकित क्रिया कौन सी है?",
      options: ["सकर्मक", "अकर्मक", "संयुक्त", "प्रेरणार्थक"], answer: 0 },
    { q: "20. 'सुंदर' शब्द का भेद क्या है?",
      options: ["संज्ञा", "सर्वनाम", "विशेषण", "क्रिया"], answer: 2 }
    // ... यहाँ और 90 questions add करें (कुल 100)
  ],

  // ===== गणित (100 questions) =====
  maths: [
    { q: "21. 5 + 3 × 2 = ?",
      options: ["16", "11", "13", "10"], answer: 1 },
    { q: "22. एक ट्रेन 60 किमी/घंटा की चाल से 3 घंटे में कितनी दूरी तय करेगी?",
      options: ["120 किमी", "150 किमी", "180 किमी", "200 किमी"], answer: 2 },
    { q: "23. एक वस्तु 20% लाभ पर बिकती है। यदि क्रय मूल्य 100 रुपये है, तो विक्रय मूल्य क्या होगा?",
      options: ["80 रुपये", "100 रुपये", "120 रुपये", "140 रुपये"], answer: 2 },
    { q: "24. म.स.प. और ल.स.प. का सही संबंध क्या है?",
      options: ["म.स.प. × ल.स.प. = योग", "म.स.प. × ल.स.प. = गुणनफल", "म.स.प. + ल.स.प. = गुणनफल", "कोई संबंध नहीं"], answer: 1 },
    { q: "25. 1/2 + 1/3 = ?",
      options: ["2/5", "5/6", "1/5", "2/6"], answer: 1 },
    { q: "26. एक वर्ग का परिमाप 40 सेमी है। उसकी भुजा कितनी होगी?",
      options: ["5 सेमी", "8 सेमी", "10 सेमी", "12 सेमी"], answer: 2 },
    { q: "27. 15 का 20% कितना है?",
      options: ["2", "3", "4", "5"], answer: 1 },
    { q: "28. यदि 3x = 27, तो x = ?",
      options: ["6", "7", "8", "9"], answer: 3 },
    { q: "29. एक त्रिभुज के तीनों कोणों का योग कितना होता है?",
      options: ["90°", "180°", "270°", "360°"], answer: 1 },
    { q: "30. 2, 4, 6, 8, ... श्रेणी का 10वाँ पद क्या होगा?",
      options: ["16", "18", "20", "22"], answer: 2 }
    // ... यहाँ और 90 questions add करें (कुल 100)
  ],

  // ===== पर्यावरण अध्ययन (100 questions) =====
  evs: [
    { q: "31. निम्न में से कौन सा पर्यावरण का हिस्सा नहीं है?",
      options: ["वायु", "जल", "मिट्टी", "कंप्यूटर"], answer: 3 },
    { q: "32. पर्यावरण अध्ययन शिक्षण का मुख्य उद्देश्य क्या है?",
      options: ["केवल किताबों का ज्ञान", "बच्चों को अपने पर्यावरण से जोड़ना", "केवल परीक्षा की तैयारी", "शिक्षक का भाषण"], answer: 1 },
    { q: "33. निम्न में से कौन सा जीव जल में रहता है?",
      options: ["मछली", "शेर", "ऊँट", "बंदर"], answer: 0 },
    { q: "34. पौधे अपना भोजन किस प्रक्रिया से बनाते हैं?",
      options: ["श्वसन", "प्रकाश संश्लेषण", "वाष्पीकरण", "पाचन"], answer: 1 },
    { q: "35. दिन में दो बार दाँत साफ करना किससे संबंधित है?",
      options: ["शिक्षा", "स्वच्छता", "व्यायाम", "पोषण"], answer: 1 },
    { q: "36. जल चक्र में निम्न में से कौन शामिल नहीं है?",
      options: ["वाष्पीकरण", "संघनन", "वर्षण", "दहन"], answer: 3 },
    { q: "37. भारत में राष्ट्रीय पक्षी कौन सा है?",
      options: ["मोर", "तोता", "कबूतर", "बगुला"], answer: 0 },
    { q: "38. वायु प्रदूषण के मुख्य कारणों में से एक कौन सा है?",
      options: ["पेड़ लगाना", "वाहनों का धुआँ", "वर्षा", "हवा चलना"], answer: 1 },
    { q: "39. बच्चों को समाज से जोड़ने के लिए सर्वोत्तम गतिविधि कौन सी है?",
      options: ["केवल किताब पढ़ाना", "क्षेत्र भ्रमण कराना", "केवल वीडियो दिखाना", "केवल परीक्षा लेना"], answer: 1 },
    { q: "40. मानव शरीर में रक्त का परिवहन कौन करता है?",
      options: ["हृदय", "फेफड़े", "यकृत", "गुर्दा"], answer: 0 }
    // ... यहाँ और 90 questions add करें (कुल 100)
  ],

  // ===== अंग्रेजी भाषा (100 questions) =====
  english: [
    { q: "41. 'हैप्पी' (Happy) का सही पर्यायवाची शब्द कौन सा है?",
      options: ["दुखी (Sad)", "आनंदित (Joyful)", "क्रोधित (Angry)", "थका हुआ (Tired)"], answer: 1 },
    { q: "42. 'बिग' (Big) का सही विलोम शब्द कौन सा है?",
      options: ["विशाल (Large)", "बहुत बड़ा (Huge)", "छोटा (Small)", "दानव (Giant)"], answer: 2 },
    { q: "43. 'चाइल्ड' (Child) का सही बहुवचन रूप कौन सा है?",
      options: ["Childs", "Childes", "Children", "Childrens"], answer: 2 },
    { q: "44. रिक्त स्थान भरें: She ___ to school every day.",
      options: ["go", "goes", "going", "gone"], answer: 1 },
    { q: "45. 'He runs fast' में 'fast' शब्द का भेद क्या है?",
      options: ["संज्ञा (Noun)", "क्रिया (Verb)", "विशेषण (Adjective)", "क्रिया-विशेषण (Adverb)"], answer: 3 },
    { q: "46. 'फादर' (Father) का सही स्त्रीलिंग रूप क्या है?",
      options: ["Brother", "Mother", "Sister", "Uncle"], answer: 1 },
    { q: "47. 'बुक' (Book) का सही बहुवचन क्या है?",
      options: ["Bookes", "Book", "Books", "Booken"], answer: 2 },
    { q: "48. Choose the correct spelling:",
      options: ["Recieve", "Receive", "Receeve", "Receve"], answer: 1 },
    { q: "49. 'गुड' (Good) का तुलनात्मक रूप क्या है?",
      options: ["Gooder", "Best", "Better", "More good"], answer: 2 },
    { q: "50. Fill in the blank: I ___ a teacher.",
      options: ["am", "is", "are", "be"], answer: 0 }
    // ... यहाँ और 90 questions add करें (कुल 100)
  ]
};

// ============================================================
// 🎲 RANDOM 150 QUESTIONS SELECTION
// ============================================================
const TOTAL_EXAM_QUESTIONS = 150;

function shuffleArray(arr) {
  const a = [...arr];
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [a[i], a[j]] = [a[j], a[i]];
  }
  return a;
}

function buildExam() {
  // सभी subjects के questions को एक array में merge
  const all = [
    ...questionBank.cdp,
    ...questionBank.hindi,
    ...questionBank.maths,
    ...questionBank.evs,
    ...questionBank.english
  ];

  // पूरे bank को shuffle
  const shuffled = shuffleArray(all);

  // पहले 150 questions निकालें
  const selected = shuffled.slice(0, Math.min(TOTAL_EXAM_QUESTIONS, shuffled.length));

  // हर question के options भी shuffle करें (answer position बदलने के लिए)
  return selected.map(q => {
    const originalAnswerText = q.options[q.answer];
    const shuffledOptions = shuffleArray(q.options);
    const newAnswerIndex = shuffledOptions.indexOf(originalAnswerText);
    return {
      q: q.q,
      options: shuffledOptions,
      answer: newAnswerIndex
    };
  });
}

// Exam के लिए random 150 questions
let questions = buildExam();

// ============================================================
// 📝 EXAM STATE
// ============================================================
let current = 0;
let answers = new Array(questions.length).fill(null);
let marked = new Array(questions.length).fill(false);
let visited = new Array(questions.length).fill(false);
let timeLeft = 150 * 60; // 150 minutes
let timerInterval = null;
let photoDataURL = "";
let examEnded = false;

// ============================================================
// 📷 PHOTO UPLOAD
// ============================================================
function previewPhoto(event) {
  const file = event.target.files[0];
  if (!file) return;
  if (!file.type.startsWith("image/")) {
    alert("कृपया केवल इमेज फ़ाइल चुनें!");
    event.target.value = "";
    return;
  }
  const reader = new FileReader();
  reader.onload = function(e) {
    photoDataURL = e.target.result;
    document.getElementById("photoPreview").innerHTML =
      `<img src="${photoDataURL}" alt="प्रोफ़ाइल फ़ोटो">`;
  };
  reader.readAsDataURL(file);
}

// ============================================================
// 🚀 START EXAM
// ============================================================
function startExam() {
  const name = document.getElementById("studentName").value.trim();
  if (!name) { alert("कृपया अपना नाम लिखें!"); return; }

  // Random 150 questions select (login ke time fresh)
  questions = buildExam();
  answers = new Array(questions.length).fill(null);
  marked = new Array(questions.length).fill(false);
  visited = new Array(questions.length).fill(false);
  current = 0;

  document.getElementById("studentDisplay").textContent = "👤 " + name;
  if (photoDataURL) {
    const topPhoto = document.getElementById("topPhoto");
    topPhoto.src = photoDataURL;
    topPhoto.style.display = "block";
  }

  document.getElementById("loginScreen").classList.remove("active");
  document.getElementById("examScreen").classList.add("active");

  visited[0] = true;
  loadQuestion();
  startTimer();
  renderPalette();
}

// ============================================================
// ⏱ TIMER
// ============================================================
function startTimer() {
  updateTimerDisplay();
  timerInterval = setInterval(() => {
    timeLeft--;
    updateTimerDisplay();
    if (timeLeft <= 0) {
      clearInterval(timerInterval);
      submitExam(true);
    }
  }, 1000);
}

function updateTimerDisplay() {
  const m = Math.floor(timeLeft / 60);
  const s = timeLeft % 60;
  const el = document.getElementById("timer");
  el.textContent = `${String(m).padStart(2,'0')}:${String(s).padStart(2,'0')}`;
  el.classList.remove("warning", "danger");
  if (timeLeft <= 300) el.classList.add("danger");
  else if (timeLeft <= 1800) el.classList.add("warning");
}

// ============================================================
// 📖 LOAD QUESTION
// ============================================================
function loadQuestion() {
  const q = questions[current];
  const area = document.getElementById("questionArea");

  document.getElementById("questionNumber").textContent =
    `प्रश्न ${current + 1} / ${questions.length}`;

  area.innerHTML = `<div class="question-text">${q.q}</div>`;
  q.options.forEach((opt, i) => {
    const label = document.createElement("label");
    label.className = "option" + (answers[current] === i ? " selected" : "");
    label.innerHTML =
      `<input type="radio" name="option" ${answers[current]===i?'checked':''} onchange="selectOption(${i})"> <span>${opt}</span>`;
    area.appendChild(label);
  });

  const statusEl = document.getElementById("questionStatus");
  let parts = [];
  if (marked[current]) parts.push("🔖 समीक्षा हेतु चिह्नित");
  if (answers[current] !== null) parts.push("✅ उत्तर दिया");
  if (parts.length === 0) parts.push("⬜ उत्तर नहीं दिया");
  statusEl.textContent = parts.join(" • ");

  document.querySelector(".btn-prev").disabled = (current === 0);
  updatePalette();
}

// ============================================================
// ⚡ SELECT OPTION
// ============================================================
function selectOption(i) {
  answers[current] = i;
  document.querySelectorAll(".option").forEach((el, idx) => {
    el.classList.toggle("selected", idx === i);
  });
  const statusEl = document.getElementById("questionStatus");
  let parts = [];
  if (marked[current]) parts.push("🔖 समीक्षा हेतु चिह्नित");
  parts.push("✅ उत्तर दिया");
  statusEl.textContent = parts.join(" • ");
  updatePalette();
}

// ============================================================
// 🧭 NAVIGATION
// ============================================================
function saveAndNext() {
  if (current < questions.length - 1) {
    current++;
    visited[current] = true;
    loadQuestion();
  } else {
    if (confirm("यह अंतिम प्रश्न है। क्या आप परीक्षा समर्पित करना चाहते हैं?")) {
      submitExam(true);
    }
  }
}

function prevQuestion() {
  if (current > 0) { current--; loadQuestion(); }
}

function clearResponse() {
  if (answers[current] === null && !marked[current]) {
    alert("इस प्रश्न का कोई उत्तर नहीं दिया गया है।");
    return;
  }
  answers[current] = null;
  document.querySelectorAll(".option").forEach(el => el.classList.remove("selected"));
  document.querySelectorAll('input[name="option"]').forEach(r => r.checked = false);
  const statusEl = document.getElementById("questionStatus");
  let parts = [];
  if (marked[current]) parts.push("🔖 समीक्षा हेतु चिह्नित");
  if (parts.length === 0) parts.push("⬜ उत्तर नहीं दिया");
  statusEl.textContent = parts.join(" • ");
  updatePalette();
}

function markForReview() {
  marked[current] = !marked[current];
  loadQuestion();
}

// ============================================================
// ✅ SUBMIT
// ============================================================
function submitExam(autoSubmit = false) {
  if (examEnded) return;

  if (!autoSubmit) {
    const attempted = answers.filter(a => a !== null).length;
    const notAttempted = questions.length - attempted;
    const msg =
      `क्या आप परीक्षा समर्पित करना चाहते हैं?\n\n` +
      `• कुल प्रश्न: ${questions.length}\n` +
      `• उत्तर दिए: ${attempted}\n` +
      `• उत्तर नहीं दिए: ${notAttempted}\n\n` +
      `समर्पण के बाद कोई बदलाव नहीं हो सकता।`;
    if (!confirm(msg)) return;
  }

  examEnded = true;
  clearInterval(timerInterval);

  let score = 0;
  answers.forEach((a, i) => { if (a === questions[i].answer) score++; });

  const total = questions.length;
  const percent = Math.round((score / total) * 100);

  document.getElementById("examScreen").classList.remove("active");
  document.getElementById("resultScreen").classList.add("active");

  document.getElementById("resultName").textContent =
    "👤 " + document.getElementById("studentName").value;
  document.getElementById("scoreText").textContent = `${score}/${total}`;
  document.getElementById("percentage").textContent = `प्रतिशत: ${percent}%`;

  const msg = percent >= 60
    ? "🎉 उत्तीर्ण! CG TET योग्यता मानक (60%) पूरा हुआ।"
    : "😔 अनुत्तीर्ण। कृपया पुनः प्रयास करें।";
  document.getElementById("statusMsg").textContent = msg;
}

// ============================================================
// 🗂 PALETTE
// ============================================================
function renderPalette() {
  const grid = document.getElementById("palette");
  grid.innerHTML = "";
  questions.forEach((_, i) => {
    const btn = document.createElement("button");
    btn.className = "palette-btn";
    btn.type = "button";
    btn.textContent = i + 1;
    btn.onclick = () => { current = i; visited[i] = true; loadQuestion(); };
    grid.appendChild(btn);
  });
  updatePalette();
}

function updatePalette() {
  const btns = document.querySelectorAll(".palette-btn");
  btns.forEach((btn, i) => {
    btn.classList.remove("answered", "not-answered", "marked", "not-visited", "current");
    if (i === current) btn.classList.add("current");
    if (marked[i]) btn.classList.add("marked");
    else if (answers[i] !== null) btn.classList.add("answered");
    else if (visited[i]) btn.classList.add("not-answered");
    else btn.classList.add("not-visited");
  });
}
