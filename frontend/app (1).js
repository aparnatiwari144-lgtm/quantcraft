const STORAGE_KEY = "mentor-connect-structured-v1";

const teacherMentors = [
  {
    id: "maths-aarav",
    role: "mentor",
    category: "maths",
    name: "Aman Sir",
    email: "aarav.maths@example.com",
    password: "mentor123",
    college: "National Science Academy",
    collegeId: "NSA-M-101",
    branch: "Mathematics",
    year: "Senior Faculty",
    title: "Maths Masterclass with Aman Sir",
    price: 499,
    oldPrice: 999,
    duration: "60 mins",
    image: "",
    skills: ["Calculus", "Limits", "Derivatives", "JEE Maths"],
    slots: ["Sat 11:30 AM", "Sun 1 PM", "Wed 7 PM"],
    bio: "Aman Sir style maths guidance for calculus doubts, stepwise solving, and exam patterns.",
    verified: true,
    collegeVerified: true,
    rating: 5.0,
    reviews: 64,
    sessionsCompleted: 76,
    badges: ["Maths Expert", "Top Mentor", "Patient"]
  },
  {
    id: "maths-nisha",
    role: "mentor",
    category: "maths",
    name: "Shradha Didi",
    email: "nisha.maths@example.com",
    password: "mentor123",
    college: "Delhi Learning Institute",
    collegeId: "DLI-M-102",
    branch: "Mathematics",
    year: "Faculty",
    title: "Algebra and Trigonometry with Shradha Didi",
    price: 399,
    oldPrice: 799,
    duration: "45 mins",
    image: "",
    skills: ["Algebra", "Trigonometry", "Quadratic Equations", "Boards"],
    slots: ["Mon 6 PM", "Thu 8 PM", "Sat 10 AM"],
    bio: "Shradha Didi style clear explanations with practice questions, shortcuts, and confidence building.",
    verified: true,
    collegeVerified: true,
    rating: 4.9,
    reviews: 52,
    sessionsCompleted: 61,
    badges: ["Formula Coach", "Highly Rated", "Helpful"]
  },
  {
    id: "maths-kabir",
    role: "mentor",
    category: "maths",
    name: "Kabir Sethi",
    email: "kabir.maths@example.com",
    password: "mentor123",
    college: "City Engineering College",
    collegeId: "CEC-M-103",
    branch: "Applied Mathematics",
    year: "Assistant Professor",
    title: "Coordinate Geometry Masterclass",
    price: 599,
    oldPrice: 1099,
    duration: "60 mins",
    image: "",
    skills: ["Coordinate Geometry", "Conics", "Vectors", "JEE Maths"],
    slots: ["Tue 7 PM", "Fri 6 PM", "Sun 12 PM"],
    bio: "Targeted coordinate geometry help for school, entrance, and competitive exams.",
    verified: true,
    collegeVerified: true,
    rating: 4.8,
    reviews: 41,
    sessionsCompleted: 48,
    badges: ["Geometry Pro", "Top Mentor", "Exam Ready"]
  },
  {
    id: "maths-riya",
    role: "mentor",
    category: "maths",
    name: "Riya Kapoor",
    email: "riya.maths@example.com",
    password: "mentor123",
    college: "Central Institute",
    collegeId: "CI-M-104",
    branch: "Statistics",
    year: "Research Scholar",
    title: "Statistics and Probability",
    price: 449,
    oldPrice: 899,
    duration: "45 mins",
    image: "",
    skills: ["Probability", "Statistics", "Distributions", "Data Handling"],
    slots: ["Wed 5 PM", "Sat 2 PM", "Sun 5 PM"],
    bio: "Probability and statistics concepts explained with practical examples.",
    verified: true,
    collegeVerified: true,
    rating: 4.7,
    reviews: 38,
    sessionsCompleted: 44,
    badges: ["Stats Guide", "Fast Responder", "Helpful"]
  },
  {
    id: "maths-dev",
    role: "mentor",
    category: "maths",
    name: "Dev Malhotra",
    email: "dev.maths@example.com",
    password: "mentor123",
    college: "Modern Public College",
    collegeId: "MPC-M-105",
    branch: "Mathematics",
    year: "Faculty",
    title: "Board Exam Maths Revision",
    price: 349,
    oldPrice: 699,
    duration: "45 mins",
    image: "",
    skills: ["Boards", "NCERT", "Revision", "Problem Solving"],
    slots: ["Mon 8 PM", "Thu 6 PM", "Sat 4 PM"],
    bio: "Board-focused revision sessions with common mistakes and scoring tips.",
    verified: true,
    collegeVerified: true,
    rating: 4.9,
    reviews: 73,
    sessionsCompleted: 88,
    badges: ["Board Specialist", "Top Mentor", "Patient"]
  },
  {
    id: "chemistry-ananya",
    role: "mentor",
    category: "chemistry",
    name: "Sakshi Ma'am",
    email: "ananya.chem@example.com",
    password: "mentor123",
    college: "Kolkata Science College",
    collegeId: "KSC-C-201",
    branch: "Chemistry",
    year: "Faculty",
    title: "Organic Chemistry with Sakshi Ma'am",
    price: 549,
    oldPrice: 999,
    duration: "60 mins",
    image: "",
    skills: ["Organic Chemistry", "Mechanisms", "Named Reactions", "JEE Chemistry"],
    slots: ["Tue 6 PM", "Fri 8 PM", "Sun 11 AM"],
    bio: "Indian classroom-style organic chemistry mechanisms, named reactions, and conversion practice.",
    verified: true,
    collegeVerified: true,
    rating: 5.0,
    reviews: 81,
    sessionsCompleted: 91,
    badges: ["Organic Pro", "Top Mentor", "Clear Concepts"]
  },
  {
    id: "chemistry-vikram",
    role: "mentor",
    category: "chemistry",
    name: "Ritesh Sir",
    email: "vikram.chem@example.com",
    password: "mentor123",
    college: "National Science Academy",
    collegeId: "NSA-C-202",
    branch: "Physical Chemistry",
    year: "Senior Faculty",
    title: "Physical Chemistry Numericals with Ritesh Sir",
    price: 499,
    oldPrice: 899,
    duration: "60 mins",
    image: "",
    skills: ["Physical Chemistry", "Thermodynamics", "Equilibrium", "Numericals"],
    slots: ["Mon 7 PM", "Wed 8 PM", "Sat 12 PM"],
    bio: "Exam-focused physical chemistry numericals with formula selection and shortcut practice.",
    verified: true,
    collegeVerified: true,
    rating: 4.8,
    reviews: 46,
    sessionsCompleted: 54,
    badges: ["Numerical Coach", "Highly Rated", "Exam Ready"]
  },
  {
    id: "chemistry-meera",
    role: "mentor",
    category: "chemistry",
    name: "Meera Iyer",
    email: "meera.chem@example.com",
    password: "mentor123",
    college: "Chennai Academic Hub",
    collegeId: "CAH-C-203",
    branch: "Inorganic Chemistry",
    year: "Faculty",
    title: "Inorganic Chemistry Shortcuts",
    price: 399,
    oldPrice: 799,
    duration: "45 mins",
    image: "",
    skills: ["Inorganic Chemistry", "Periodic Table", "Coordination", "NCERT"],
    slots: ["Tue 8 PM", "Thu 5 PM", "Sun 4 PM"],
    bio: "Inorganic patterns, NCERT facts, and memory maps for faster revision.",
    verified: true,
    collegeVerified: true,
    rating: 4.7,
    reviews: 35,
    sessionsCompleted: 39,
    badges: ["NCERT Expert", "Helpful", "Fast Responder"]
  },
  {
    id: "chemistry-rahul",
    role: "mentor",
    category: "chemistry",
    name: "Rahul Bansal",
    email: "rahul.chem@example.com",
    password: "mentor123",
    college: "City Engineering College",
    collegeId: "CEC-C-204",
    branch: "Chemistry",
    year: "Assistant Professor",
    title: "Chemical Bonding Session",
    price: 449,
    oldPrice: 899,
    duration: "45 mins",
    image: "",
    skills: ["Chemical Bonding", "Molecular Orbital", "Hybridization", "Boards"],
    slots: ["Wed 6 PM", "Fri 7 PM", "Sat 3 PM"],
    bio: "Chemical bonding fundamentals with visuals, examples, and exam questions.",
    verified: true,
    collegeVerified: true,
    rating: 4.9,
    reviews: 58,
    sessionsCompleted: 67,
    badges: ["Bonding Expert", "Top Mentor", "Clear Concepts"]
  },
  {
    id: "chemistry-fatima",
    role: "mentor",
    category: "chemistry",
    name: "Fatima Khan",
    email: "fatima.chem@example.com",
    password: "mentor123",
    college: "Mumbai Science Forum",
    collegeId: "MSF-C-205",
    branch: "Chemistry",
    year: "Faculty",
    title: "Chemistry Doubt Clearing",
    price: 299,
    oldPrice: 599,
    duration: "30 mins",
    image: "",
    skills: ["Doubt Clearing", "Organic", "Physical", "Inorganic"],
    slots: ["Mon 5 PM", "Thu 7 PM", "Sun 10 AM"],
    bio: "Quick chemistry doubt clearing across organic, physical, and inorganic topics.",
    verified: true,
    collegeVerified: true,
    rating: 4.8,
    reviews: 44,
    sessionsCompleted: 50,
    badges: ["Doubt Solver", "Fast Responder", "Helpful"]
  },
  {
    id: "physics-ishaan",
    role: "mentor",
    category: "physics",
    name: "Alakh Sir",
    email: "ishaan.physics@example.com",
    password: "mentor123",
    college: "National Physics Academy",
    collegeId: "NPA-P-301",
    branch: "Physics",
    year: "Senior Faculty",
    title: "Physics Mechanics with Alakh Sir",
    price: 599,
    oldPrice: 1199,
    duration: "60 mins",
    image: "",
    skills: ["Mechanics", "Laws of Motion", "Work Energy", "JEE Physics"],
    slots: ["Sat 11:30 AM", "Sun 1 PM", "Tue 7 PM"],
    bio: "Alakh Sir style physics concepts from basics with high-quality mechanics problems.",
    verified: true,
    collegeVerified: true,
    rating: 5.0,
    reviews: 69,
    sessionsCompleted: 82,
    badges: ["Mechanics Pro", "Top Mentor", "Patient"]
  },
  {
    id: "physics-priya",
    role: "mentor",
    category: "physics",
    name: "Pooja Ma'am",
    email: "priya.physics@example.com",
    password: "mentor123",
    college: "Kerala Science College",
    collegeId: "KSC-P-302",
    branch: "Electronics",
    year: "Faculty",
    title: "Electricity and Magnetism with Pooja Ma'am",
    price: 499,
    oldPrice: 899,
    duration: "60 mins",
    image: "",
    skills: ["Electricity", "Magnetism", "Circuits", "Boards"],
    slots: ["Mon 6 PM", "Wed 5 PM", "Sun 3 PM"],
    bio: "Electricity, magnetism, and circuits explained in a simple Indian board-exam style.",
    verified: true,
    collegeVerified: true,
    rating: 4.9,
    reviews: 57,
    sessionsCompleted: 66,
    badges: ["Circuit Coach", "Highly Rated", "Clear Concepts"]
  },
  {
    id: "physics-rohan",
    role: "mentor",
    category: "physics",
    name: "Rohan Das",
    email: "rohan.physics@example.com",
    password: "mentor123",
    college: "Kolkata Science College",
    collegeId: "KSC-P-303",
    branch: "Physics",
    year: "Assistant Professor",
    title: "Optics and Waves",
    price: 399,
    oldPrice: 799,
    duration: "45 mins",
    image: "",
    skills: ["Optics", "Waves", "Ray Optics", "Wave Optics"],
    slots: ["Tue 8 PM", "Fri 6 PM", "Sat 1 PM"],
    bio: "Optics and waves made visual with formulas, diagrams, and practice sets.",
    verified: true,
    collegeVerified: true,
    rating: 4.7,
    reviews: 33,
    sessionsCompleted: 37,
    badges: ["Optics Guide", "Helpful", "Exam Ready"]
  },
  {
    id: "physics-sana",
    role: "mentor",
    category: "physics",
    name: "Sana Qureshi",
    email: "sana.physics@example.com",
    password: "mentor123",
    college: "Mumbai Science Forum",
    collegeId: "MSF-P-304",
    branch: "Modern Physics",
    year: "Research Scholar",
    title: "Modern Physics Revision",
    price: 449,
    oldPrice: 849,
    duration: "45 mins",
    image: "",
    skills: ["Modern Physics", "Atoms", "Nuclei", "Semiconductors"],
    slots: ["Wed 8 PM", "Thu 6 PM", "Sun 2 PM"],
    bio: "Fast modern physics revision for boards and entrance exams.",
    verified: true,
    collegeVerified: true,
    rating: 4.8,
    reviews: 49,
    sessionsCompleted: 53,
    badges: ["Modern Physics", "Fast Responder", "Helpful"]
  },
  {
    id: "physics-aditya",
    role: "mentor",
    category: "physics",
    name: "Aditya Sharma",
    email: "aditya.physics@example.com",
    password: "mentor123",
    college: "Delhi Learning Institute",
    collegeId: "DLI-P-305",
    branch: "Physics",
    year: "Faculty",
    title: "Physics Numericals Practice",
    price: 349,
    oldPrice: 699,
    duration: "45 mins",
    image: "",
    skills: ["Numericals", "Units", "Graphs", "Problem Solving"],
    slots: ["Mon 8 PM", "Fri 7 PM", "Sat 5 PM"],
    bio: "Physics numerical practice with shortcuts, units, and graph interpretation.",
    verified: true,
    collegeVerified: true,
    rating: 4.9,
    reviews: 62,
    sessionsCompleted: 71,
    badges: ["Numerical Coach", "Top Mentor", "Patient"]
  }
];

const activeTeacherIds = [
  "maths-aarav",
  "maths-nisha",
  "chemistry-ananya",
  "chemistry-vikram",
  "physics-ishaan",
  "physics-priya"
];

const activeSubjectTeachers = teacherMentors.filter((mentor) => activeTeacherIds.includes(mentor.id));

const defaultAvailabilityLinks = {
  "maths-aarav": "https://calendly.com/aman-sir/maths-session",
  "maths-nisha": "https://calendly.com/shradha-didi/algebra-session",
  "chemistry-ananya": "https://calendly.com/ananya-maam/chemistry-session",
  "chemistry-vikram": "https://calendly.com/vikram-sir/physical-chemistry",
  "physics-ishaan": "https://calendly.com/ishaan-sir/physics-session",
  "physics-priya": "https://calendly.com/priya-maam/electricity-session"
};

const seedData = {
  users: [],
  emailCodes: {},
  mentorCodes: {},
  sessions: [],
  ratings: [],
  matches: [],
  currentUserEmail: "",
  mentors: [
    ...activeSubjectTeachers,
    {
      id: "m-neha",
      role: "mentor",
      name: "Neha Verma",
      email: "neha@example.com",
      password: "mentor123",
      college: "Central Institute",
      collegeId: "CI-2026-101",
      branch: "Computer Science",
      year: "Final Year",
      skills: ["React", "API Integration", "Authentication", "JavaScript"],
      slots: ["Mon 6 PM", "Wed 8 PM", "Sat 11 AM"],
      bio: "Frontend mentor focused on React apps, auth flows, and API integration.",
      verified: true,
      collegeVerified: true,
      rating: 4.9,
      sessionsCompleted: 42,
      badges: ["Top Mentor", "API Expert", "College Verified"]
    },
    {
      id: "m-sara",
      role: "mentor",
      name: "Sara Khan",
      email: "sara@example.com",
      password: "mentor123",
      college: "City Engineering College",
      collegeId: "CEC-2026-204",
      branch: "Information Technology",
      year: "Final Year",
      skills: ["Node.js", "Email Verification", "Video APIs", "Databases"],
      slots: ["Tue 7 PM", "Fri 6 PM", "Sun 10 AM"],
      bio: "Backend mentor for databases, verification APIs, and video calling integrations.",
      verified: true,
      collegeVerified: true,
      rating: 4.8,
      sessionsCompleted: 35,
      badges: ["Integration Pro", "Fast Responder", "College Verified"]
    }
  ],
  students: [
    {
      id: "student-demo",
      role: "student",
      name: "Demo Student",
      email: "student@example.com",
      password: "student123",
      college: "Demo College",
      verified: true,
      problemTitle: "Need academic guidance",
      problem: "I want to join available mentor meets and ask academic doubts.",
      skills: ["Maths", "Chemistry", "Physics"]
    }
  ]
};

function getStore() {
  const saved = localStorage.getItem(STORAGE_KEY);
  if (!saved) {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(seedData));
    return structuredClone(seedData);
  }
  const store = JSON.parse(saved);
  store.ratings = store.ratings || [];
  store.sessions = store.sessions || [];
  store.matches = store.matches || [];
  store.students = store.students || [];
  store.mentors = store.mentors || [];
  if (!store.students.some((student) => student.id === "student-demo")) {
    store.students.push(seedData.students[0]);
  }

  const allSubjectTeacherIds = new Set(teacherMentors.map((mentor) => mentor.id));
  store.mentors = store.mentors.filter((mentor) => !allSubjectTeacherIds.has(mentor.id) || activeTeacherIds.includes(mentor.id));

  const activeTeacherById = new Map(activeSubjectTeachers.map((mentor) => [mentor.id, mentor]));
  store.mentors = store.mentors.map((mentor) => {
    const latestTeacher = activeTeacherById.get(mentor.id);
    if (!latestTeacher) return mentor;
    return {
      ...latestTeacher,
      rating: mentor.rating ?? latestTeacher.rating,
      reviews: mentor.reviews ?? latestTeacher.reviews,
      sessionsCompleted: mentor.sessionsCompleted ?? latestTeacher.sessionsCompleted,
      badges: mentor.badges ?? latestTeacher.badges,
      availabilityLink: mentor.availabilityLink ?? latestTeacher.availabilityLink
    };
  });

  const existingMentorIds = new Set(store.mentors.map((mentor) => mentor.id));
  activeSubjectTeachers.forEach((mentor) => {
    if (!existingMentorIds.has(mentor.id)) {
      store.mentors.push(mentor);
    }
  });

  const teacherIds = new Set(activeSubjectTeachers.map((mentor) => mentor.id));
  const teacherOrder = new Map(activeSubjectTeachers.map((mentor, index) => [mentor.id, index]));
  const subjectTeachers = store.mentors
    .filter((mentor) => teacherIds.has(mentor.id))
    .sort((a, b) => teacherOrder.get(a.id) - teacherOrder.get(b.id));
  const otherMentors = store.mentors.filter((mentor) => !teacherIds.has(mentor.id));
  store.mentors = [...subjectTeachers, ...otherMentors].map((mentor) => ({
    ...mentor,
    availabilityLink: normalizeAvailabilityLink(mentor.availabilityLink || defaultAvailabilityLinks[mentor.id])
  }));

  return store;
}

function saveStore(store) {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(store));
}

function bySelector(selector) {
  return document.querySelector(selector);
}

function showMessage(text, type = "success") {
  const message = bySelector("#message");
  if (!message) return;
  message.hidden = false;
  message.className = `message ${type}`;
  message.textContent = text;
}

function parseList(value) {
  return value.split(",").map((item) => item.trim()).filter(Boolean);
}

function setUserNav() {
  const store = getStore();
  const current = getCurrentUser(store);
  document.querySelectorAll("[data-user-name]").forEach((node) => {
    node.textContent = current ? current.name : "";
  });
  document.querySelectorAll("[data-logout]").forEach((button) => {
    button.hidden = !current;
    button.addEventListener("click", () => {
      const next = getStore();
      next.currentUserEmail = "";
      saveStore(next);
      location.href = "index.html";
    });
  });

  document.querySelectorAll(".nav-links a").forEach((link) => {
    const href = link.getAttribute("href") || "";
    link.hidden = false;
    if (current?.role === "mentor" && (href.includes("student-board") || href.includes("student-register") || href.includes("meets.html"))) {
      link.hidden = true;
    }
    if (current?.role === "student" && (href.includes("mentor-board") || href.includes("mentor-register") || href.includes("host-meet"))) {
      link.hidden = true;
    }
    if (!current && document.body.dataset.requiredRole === "student" && (href.includes("mentor") || href.includes("host-meet"))) {
      link.hidden = true;
    }
    if (!current && document.body.dataset.requiredRole === "mentor" && (href.includes("student") || href.includes("meets.html"))) {
      link.hidden = true;
    }
  });
}

function getCurrentUser(store = getStore()) {
  return [...store.students, ...store.mentors].find((user) => user.email === store.currentUserEmail) || null;
}

function getRequestedRole() {
  const params = new URLSearchParams(location.search);
  const role = params.get("role") || sessionStorage.getItem("mentor_connect_role") || "";
  return ["student", "mentor"].includes(role) ? role : "";
}

function roleHome(role) {
  return role === "mentor" ? "mentor-board.html" : "student-board.html";
}

function roleLogin(role) {
  return role === "mentor" ? "mentor-login.html" : "student-login.html";
}

function setupRoleContext() {
  const params = new URLSearchParams(location.search);
  const requestedRole = params.get("role");
  if (["student", "mentor"].includes(requestedRole)) {
    sessionStorage.setItem("mentor_connect_role", requestedRole);
  }

  const current = getCurrentUser();
  const requiredRole = document.body.dataset.requiredRole;
  if (requiredRole && (!current || current.role !== requiredRole)) {
    location.href = roleLogin(requiredRole);
    return;
  }

  const loginTitle = bySelector("#loginTitle");
  const loginHelp = bySelector("#loginHelp");
  const role = getRequestedRole();
  if (loginTitle && role) {
    loginTitle.textContent = role === "mentor" ? "Mentor Login" : "Student Login";
    loginHelp.textContent = role === "mentor"
      ? "Login as mentor to host meets and manage mentor tools."
      : "Login as student to request live mentor sessions and submit feedback.";
  }
}

function sendEmailVerification(email) {
  const store = getStore();
  store.emailCodes[email.toLowerCase()] = "123456";
  saveStore(store);
  return "Verification code sent. Demo code: 123456";
}

function verifyEmail(email, code) {
  const store = getStore();
  const ok = store.emailCodes[email.toLowerCase()] === code.trim();
  if (ok) {
    [...store.students, ...store.mentors].forEach((user) => {
      if (user.email.toLowerCase() === email.toLowerCase()) user.verified = true;
    });
  }
  saveStore(store);
  return ok;
}

function sendFirebaseMentorNotification({ email, collegeId }) {
  const store = getStore();
  store.mentorCodes[`${email.toLowerCase()}::${collegeId.toLowerCase()}`] = "246810";
  saveStore(store);
  return "Firebase college ID notification sent. Demo code: 246810";
}

function verifyMentorCollegeId({ email, collegeId, code }) {
  const store = getStore();
  const key = `${email.toLowerCase()}::${collegeId.toLowerCase()}`;
  return store.mentorCodes[key] === code.trim();
}

function deriveBadges(mentor) {
  const badges = new Set(mentor.badges || []);
  if (mentor.rating >= 4.8) badges.add("Highly Rated");
  if (mentor.sessionsCompleted >= 30) badges.add("Top Mentor");
  if (mentor.collegeVerified) badges.add("College Verified");
  if (mentor.skills.some((skill) => /api|email|video|integration/i.test(skill))) badges.add("Integration Pro");
  return [...badges];
}

function scoreMentor(student, mentor) {
  const requested = student.skills.map((skill) => skill.toLowerCase());
  const mentorSkills = mentor.skills.map((skill) => skill.toLowerCase());
  const matchedSkills = requested.filter((skill) => mentorSkills.includes(skill));
  const problemWords = student.problem.toLowerCase();
  const contextual = mentorSkills.filter((skill) => problemWords.includes(skill));
  const matchCount = new Set([...matchedSkills, ...contextual]).size;
  const skillScore = requested.length ? matchCount / requested.length : 0;
  const score = Math.round((skillScore * 72 + (mentor.rating / 5) * 18 + Math.min(deriveBadges(mentor).length / 5, 1) * 10) * 10) / 10;
  return { mentor, score, matchedSkills };
}

function findMatches(student, mentors) {
  return mentors
    .filter((mentor) => mentor.verified && mentor.collegeVerified)
    .map((mentor) => scoreMentor(student, mentor))
    .filter((match) => match.score >= 25)
    .sort((a, b) => b.score - a.score);
}

function createVideoSession(student, mentor) {
  const store = getStore();
  const id = `${student.name}-${mentor.name}-${Date.now()}`.toLowerCase().replace(/[^a-z0-9]+/g, "-");
  const session = {
    id,
    roomName: `mentor-connect-${id}`,
    mentorId: mentor.id,
    studentId: student.id || "",
    studentName: student.name,
    mentorName: mentor.name,
    problemTitle: student.problemTitle,
    url: `https://meet.jit.si/mentor-connect-${id}`,
    localUrl: `video-call.html?room=mentor-connect-${id}`,
    status: "active",
    rating: null,
    createdAt: new Date().toISOString()
  };
  store.sessions.unshift(session);
  saveStore(store);
  return session;
}

function escapeHtml(value) {
  return String(value || "").replace(/[&<>"']/g, (char) => ({
    "&": "&amp;",
    "<": "&lt;",
    ">": "&gt;",
    "\"": "&quot;",
    "'": "&#39;"
  }[char]));
}

function normalizeAvailabilityLink(value) {
  const link = String(value || "").trim();
  if (!link) return "";
  if (/^https?:\/\//i.test(link)) return link;
  return `https://${link}`;
}

function availabilityLinkHtml(mentor, label = "Check Availability") {
  const link = normalizeAvailabilityLink(mentor.availabilityLink);
  if (!link) return "";
  return `<a class="availability-link" href="${escapeHtml(link)}" target="_blank" rel="noreferrer">${escapeHtml(label)}</a>`;
}

async function apiRequest(url, options = {}) {
  const requestUrl = String(url);
  const headers = { "Content-Type": "application/json", ...(options.headers || {}) };
  const requestOptions = { ...options, headers };

  if (/^https?:\/\//i.test(requestUrl)) {
    const response = await fetch(requestUrl, requestOptions);
    if (!response.ok) throw new Error(`Request failed: ${response.status}`);
    return response.json();
  }

  const hostName = location.hostname || "localhost";
  const apiCandidates = [
    "",
    `${location.protocol}//${hostName}:3001`,
    "http://localhost:3001",
    "http://127.0.0.1:3001"
  ].filter((candidate, index, all) => all.indexOf(candidate) === index);

  let lastError;
  for (const baseUrl of apiCandidates) {
    try {
      const response = await fetch(`${baseUrl}${requestUrl}`, requestOptions);
      if (!response.ok) throw new Error(`Request failed: ${response.status}`);
      return response.json();
    } catch (error) {
      lastError = error;
    }
  }

  throw lastError || new Error("Server is not running");
}

function getPerformanceBadge(rating) {
  if (rating >= 5) return "Outstanding Mentor";
  if (rating >= 4) return "Student Favorite";
  if (rating >= 3) return "Helpful Guide";
  return "Growing Mentor";
}

function submitSessionRating({ room, score, feedback }) {
  const store = getStore();
  const session = store.sessions.find((item) => item.roomName === room || item.id === room);
  if (!session) return null;

  const mentor = store.mentors.find((item) => item.id === session.mentorId || item.name === session.mentorName);
  if (!mentor) return null;

  const previousScore = Number(session.rating?.score || 0);
  const completedBefore = session.status === "completed" && previousScore > 0;
  const completedSessions = mentor.sessionsCompleted + (completedBefore ? 0 : 1);
  const previousTotal = mentor.rating * mentor.sessionsCompleted;
  const adjustedTotal = completedBefore ? previousTotal - previousScore + score : previousTotal + score;
  const nextRating = completedSessions ? adjustedTotal / completedSessions : score;
  const badge = getPerformanceBadge(score);
  const badges = new Set([...(mentor.badges || []), badge]);

  mentor.rating = Math.round(nextRating * 10) / 10;
  mentor.sessionsCompleted = completedSessions;
  mentor.badges = [...badges];

  session.status = "completed";
  session.rating = {
    score,
    feedback,
    badge,
    submittedAt: new Date().toISOString()
  };

  store.ratings = store.ratings || [];
  const existingRatingIndex = store.ratings.findIndex((item) => item.sessionId === session.id);
  const ratingRecord = {
    id: existingRatingIndex >= 0 ? store.ratings[existingRatingIndex].id : crypto.randomUUID(),
    sessionId: session.id,
    roomName: session.roomName,
    mentorId: mentor.id,
    mentorName: mentor.name,
    studentName: session.studentName,
    score,
    feedback,
    badge,
    submittedAt: session.rating.submittedAt
  };

  if (existingRatingIndex >= 0) {
    store.ratings[existingRatingIndex] = ratingRecord;
  } else {
    store.ratings.unshift(ratingRecord);
  }

  saveStore(store);
  return { session, mentor, badge };
}

async function submitMeetRating({ room, score, feedback }) {
  const current = getCurrentUser();
  const result = await apiRequest(`/api/meets/room/${encodeURIComponent(room)}/rating`, {
    method: "POST",
    body: JSON.stringify({
      score,
      feedback,
      studentId: current?.id || "",
      studentName: current?.name || "Student",
      studentEmail: current?.email || ""
    })
  });

  const store = getStore();
  const mentor = store.mentors.find((item) => item.id === result.meet.teacherId || item.name === result.meet.teacherName);
  if (mentor) {
    const completedSessions = mentor.sessionsCompleted + 1;
    const previousTotal = mentor.rating * mentor.sessionsCompleted;
    mentor.rating = Math.round(((previousTotal + score) / completedSessions) * 10) / 10;
    mentor.sessionsCompleted = completedSessions;
    mentor.badges = Array.from(new Set([...(mentor.badges || []), result.rating.badge]));
    saveStore(store);
  }

  return result;
}

function categoryLabel(category) {
  const labels = {
    maths: "Maths",
    chemistry: "Chemistry",
    physics: "Physics",
    technology: "Technology"
  };
  return labels[category] || "All Teachers";
}

function getMentorCategory(mentor) {
  if (mentor.category) return mentor.category;
  const text = `${mentor.branch || ""} ${mentor.skills?.join(" ") || ""}`.toLowerCase();
  if (text.includes("chem")) return "chemistry";
  if (text.includes("physics")) return "physics";
  if (text.includes("math") || text.includes("algebra") || text.includes("calculus")) return "maths";
  return "technology";
}

function getSelectedCategory() {
  return bySelector("[data-category].active")?.dataset.category || "all";
}

function renderMentorList() {
  const list = bySelector("#mentorList");
  if (!list) return;
  const store = getStore();
  const query = (bySelector("#mentorSearch")?.value || "").toLowerCase();
  const selectedCategory = getSelectedCategory();
  const mentors = store.mentors.filter((mentor) => {
    const category = getMentorCategory(mentor);
    const text = [mentor.name, mentor.title, mentor.branch, mentor.college, mentor.availabilityLink, mentor.skills.join(" "), deriveBadges(mentor).join(" ")].join(" ").toLowerCase();
    const isSubjectTeacher = ["maths", "chemistry", "physics"].includes(category);
    return isSubjectTeacher && (selectedCategory === "all" || category === selectedCategory) && text.includes(query);
  });

  list.innerHTML = mentors.map((mentor) => `
    <article class="teacher-card" tabindex="0">
      <div class="teacher-top">
        <div>
          <h3>${escapeHtml(mentor.title || `${mentor.branch} Guidance`)}</h3>
          <p class="price-line">Rs ${mentor.price || 499} ${mentor.oldPrice ? `<s>Rs ${mentor.oldPrice}</s>` : ""} | <strong>* ${mentor.rating.toFixed(1)}</strong> <span>(${mentor.reviews || mentor.sessionsCompleted || 0})</span></p>
        </div>
      </div>
      <p class="teacher-desc">${escapeHtml(mentor.bio || "Available for academic guidance.")}</p>
      <div class="teacher-tags">
        <span>1:1 call</span>
        <span>${escapeHtml(mentor.duration || "60 mins")}</span>
        <span>${categoryLabel(getMentorCategory(mentor))}</span>
      </div>
      ${availabilityLinkHtml(mentor, "View Mentor Availability")}
      <div class="teacher-footer">
        <span>by ${escapeHtml(mentor.name)}</span>
        <a class="button dark" href="teacher-detail.html?id=${encodeURIComponent(mentor.id)}">See Availability</a>
      </div>
    </article>
  `).join("");
}

function setupMentorFilters() {
  const buttons = document.querySelectorAll("[data-category]");
  if (!buttons.length) return;

  buttons.forEach((button) => {
    button.addEventListener("click", () => {
      buttons.forEach((item) => item.classList.remove("active"));
      button.classList.add("active");
      renderMentorList();
    });
  });
}

function renderDashboard() {
  const store = getStore();
  const current = getCurrentUser(store);
  const isMentor = current?.role === "mentor";
  const isStudent = current?.role === "student";
  if (bySelector("[data-total-mentors]")) bySelector("[data-total-mentors]").textContent = store.mentors.length;
  if (bySelector("[data-total-students]")) bySelector("[data-total-students]").textContent = store.students.length;
  if (bySelector("[data-total-sessions]")) bySelector("[data-total-sessions]").textContent = store.sessions.length;

  const mentorAvailabilityPanel = bySelector("#mentorAvailabilityPanel");
  const availabilityForm = bySelector("#availabilityLinkForm");
  if (mentorAvailabilityPanel && availabilityForm) {
    mentorAvailabilityPanel.hidden = !isMentor;
    if (isMentor) {
      availabilityForm.elements.availabilityLink.value = current.availabilityLink || "";
    }
  }

  if (bySelector("#latestMatchesPanel")) bySelector("#latestMatchesPanel").hidden = isMentor;
  if (bySelector("#studentAvailabilityPanel")) bySelector("#studentAvailabilityPanel").hidden = isMentor;
  if (bySelector("#videoSessionsPanel")) bySelector("#videoSessionsPanel").hidden = false;
  if (bySelector("#ratingsPanel")) bySelector("#ratingsPanel").hidden = isStudent;

  const matchList = bySelector("#matchList");
  if (matchList) {
    matchList.innerHTML = store.matches.length
      ? store.matches.map((match) => `<article><strong>${match.studentName}</strong><span>${match.problemTitle}</span><small>${match.mentorName} - ${match.score}% match</small>${match.sessionUrl ? `<a href="${match.sessionUrl}">Join Video Call</a>` : ""}</article>`).join("")
      : "<p>No matches yet. Register a student with a problem first.</p>";
  }

  const sessionList = bySelector("#sessionList");
  if (sessionList) {
    sessionList.innerHTML = store.sessions.length
      ? store.sessions.map((session) => `<article><strong>${session.problemTitle}</strong><span>${session.studentName} with ${session.mentorName}</span><small>${session.status === "completed" && session.rating ? `${session.rating.score} stars - ${session.rating.badge}` : "Awaiting session rating"}</small><a href="${session.localUrl || `video-call.html?room=${session.roomName || session.id}`}">Join Video Call</a><a href="${session.url}" target="_blank">Open External</a></article>`).join("")
      : "<p>No video sessions created yet.</p>";
  }

  const ratingList = bySelector("#ratingList");
  if (ratingList) {
    const ratings = store.ratings || [];
    ratingList.innerHTML = ratings.length
      ? ratings.map((rating) => `<article><strong>${escapeHtml(rating.mentorName)}</strong><span>${Number(rating.score).toFixed(1)} stars from ${escapeHtml(rating.studentName)}</span><small>${escapeHtml(rating.badge)}</small>${rating.feedback ? `<p>${escapeHtml(rating.feedback)}</p>` : ""}</article>`).join("")
      : "<p>No ratings yet. End a video call and save feedback to award a badge.</p>";
  }

  const availabilityLinkList = bySelector("#availabilityLinkList");
  if (availabilityLinkList) {
    const mentorsWithLinks = store.mentors.filter((mentor) => normalizeAvailabilityLink(mentor.availabilityLink));
    availabilityLinkList.innerHTML = mentorsWithLinks.length
      ? mentorsWithLinks.map((mentor) => `
        <article>
          <strong>${escapeHtml(mentor.name)}</strong>
          <span>${escapeHtml(mentor.title || `${mentor.branch} Guidance`)}</span>
          <small>${escapeHtml((mentor.slots || []).join(", ") || "Flexible availability")}</small>
          ${availabilityLinkHtml(mentor, "Open Link")}
        </article>
      `).join("")
      : "<p>No mentor availability links added yet.</p>";
  }
}

function setupAvailabilityLinkForm() {
  const form = bySelector("#availabilityLinkForm");
  if (!form) return;

  form.addEventListener("submit", (event) => {
    event.preventDefault();
    const store = getStore();
    const current = getCurrentUser(store);
    if (!current || current.role !== "mentor") {
      showMessage("Login as a mentor to update availability link.", "error");
      return;
    }

    const link = normalizeAvailabilityLink(form.elements.availabilityLink.value);
    const mentor = store.mentors.find((item) => item.email === current.email);
    if (!mentor) {
      showMessage("Mentor profile not found.", "error");
      return;
    }

    mentor.availabilityLink = link;
    saveStore(store);
    showMessage(link ? "Availability link saved. Students can now open it from your profile." : "Availability link removed.");
    renderDashboard();
  });
}

function setupVideoCallPage() {
  const frame = bySelector("#videoFrame");
  if (!frame) return;

  const params = new URLSearchParams(location.search);
  const room = params.get("room") || `mentor-connect-demo-${Date.now()}`;
  const store = getStore();
  const current = getCurrentUser(store);
  const session = store.sessions.find((item) => item.roomName === room || item.id === room);
  let activeMeet = null;
  const displayName = current?.name || session?.mentorName || session?.studentName || "Mentor Connect User";
  const callUrl = `https://meet.jit.si/${encodeURIComponent(room)}#config.prejoinPageEnabled=false&userInfo.displayName="${encodeURIComponent(displayName)}"`;

  frame.src = callUrl;
  bySelector("#openExternalCall").href = callUrl;
  bySelector("#callTitle").textContent = session?.problemTitle || "Mentor Connect Video Call";
  bySelector("#callMeta").textContent = session
    ? `${session.studentName} with ${session.mentorName}`
    : `Room: ${room}`;

  if (!session) {
    apiRequest(`/api/meets/room/${encodeURIComponent(room)}`)
      .then((meet) => {
        activeMeet = meet;
        bySelector("#callTitle").textContent = meet.title;
        bySelector("#callMeta").textContent = `${meet.subject} with ${meet.teacherName}`;
      })
      .catch(() => {});
  }

  renderVideoCallJoinRequests(room);
  setInterval(() => renderVideoCallJoinRequests(room), 7000);

  const ratingForm = bySelector("#ratingForm");
  const ratingScore = bySelector("#ratingScore");
  const ratingValue = bySelector("#ratingValue");
  const ratingFeedback = bySelector("#ratingFeedback");
  const ratingResult = bySelector("#ratingResult");
  const completeButton = bySelector("#completeCall");
  const isStudent = current?.role !== "mentor";

  const insecureLanPage = location.protocol === "http:" && !["localhost", "127.0.0.1"].includes(location.hostname);
  if (insecureLanPage) {
    showMessage("Camera/mic can be blocked on WiFi HTTP pages. Click Open Full Call for secure video, then come back here to give feedback.", "error");
  }

  if (!isStudent) {
    completeButton.hidden = true;
    ratingForm.hidden = true;
  }

  if (session?.rating && ratingResult) {
    ratingResult.hidden = false;
    ratingResult.innerHTML = `
      <strong>${escapeHtml(session.rating.badge)}</strong>
      <span>${Number(session.rating.score).toFixed(1)} star rating saved for ${escapeHtml(session.mentorName)}.</span>
    `;
  }

  ratingScore?.addEventListener("input", () => {
    ratingValue.textContent = Number(ratingScore.value).toFixed(1);
  });

  completeButton?.addEventListener("click", () => {
    ratingForm.hidden = false;
    completeButton.textContent = "Feedback form opened";
    completeButton.disabled = true;
    ratingForm?.scrollIntoView({ behavior: "smooth", block: "center" });
    ratingScore?.focus();
  });

  ratingForm?.addEventListener("submit", async (event) => {
    event.preventDefault();
    const score = Number(ratingScore.value);
    const feedback = ratingFeedback.value.trim();
    let result = submitSessionRating({ room, score, feedback });

    if (!result) {
      try {
        const meetResult = await submitMeetRating({ room, score, feedback });
        result = {
          badge: meetResult.rating.badge,
          mentor: {
            name: meetResult.meet.teacherName,
            rating: score,
            sessionsCompleted: (activeMeet?.ratings?.length || 0) + 1
          }
        };
        activeMeet = meetResult.meet;
      } catch {
        result = null;
      }
    }

    if (!result) {
      showMessage("Unable to save rating for this session.", "error");
      return;
    }

    if (ratingResult) {
      ratingResult.hidden = false;
      ratingResult.innerHTML = `
        <strong>${escapeHtml(result.badge)}</strong>
        <span>${escapeHtml(result.mentor.name)} is now rated ${result.mentor.rating.toFixed(1)} stars with ${result.mentor.sessionsCompleted} completed sessions.</span>
      `;
    }
    ratingForm.hidden = true;
    showMessage("Feedback saved. Mentor rating updated.");
  });
}

async function renderVideoCallJoinRequests(room) {
  const panel = bySelector("#videoJoinRequests");
  if (!panel) return;

  try {
    const meet = await apiRequest(`/api/meets/room/${encodeURIComponent(room)}`);
    const current = getCurrentUser();
    const isHost = !current || current.role === "mentor" || current.name === meet.teacherName;
    if (!isHost) {
      panel.hidden = true;
      return;
    }

    panel.hidden = false;
    panel.innerHTML = renderJoinRequestsHtml(meet);
    bindApproveRequestButtons(() => renderVideoCallJoinRequests(room));
  } catch {
    panel.hidden = false;
    panel.innerHTML = `<h3>Student Requests</h3><p class="request-status">Unable to load requests. Keep backend server running.</p>`;
  }
}

function setupTeacherDetailPage() {
  const detail = bySelector("#teacherDetail");
  if (!detail) return;

  const params = new URLSearchParams(location.search);
  const mentorId = params.get("id");
  const store = getStore();
  const mentor = store.mentors.find((item) => item.id === mentorId) || store.mentors[0];
  if (!mentor) {
    detail.innerHTML = "<p>No teacher found.</p>";
    return;
  }

  const dates = ["Sat 30 May", "Sun 31 May", "Sat 06 Jun", "Sun 07 Jun", "Sat 13 Jun"];
  const times = ["11:30 AM", "01:00 PM", "02:30 PM", "04:00 PM"];

  detail.innerHTML = `
    <section class="teacher-profile-panel">
      <a class="back-link" href="mentors.html">Back</a>
      <div class="profile-hero">
        <div>
          <span class="score-pill">* ${mentor.rating.toFixed(1)}</span>
          <h1>${escapeHtml(mentor.title || `${mentor.branch} Guidance`)}</h1>
        </div>
      </div>
      <div class="service-facts">
        <strong>Rs ${mentor.price || 499} ${mentor.oldPrice ? `<s>Rs ${mentor.oldPrice}</s>` : ""}</strong>
        <span>${escapeHtml(mentor.duration || "60 mins")}</span>
        <span>${categoryLabel(getMentorCategory(mentor))}</span>
      </div>
      <div class="testimonial-box">
        <div class="teacher-tags">${deriveBadges(mentor).slice(0, 3).map((badge) => `<span>${escapeHtml(badge)}</span>`).join("")}</div>
        <p>${escapeHtml(mentor.bio || "Personalized academic mentoring with clear next steps.")}</p>
        <small>Based on ${mentor.reviews || mentor.sessionsCompleted || 0} student interactions</small>
      </div>
      <p class="teacher-long-copy">${escapeHtml(mentor.name)} helps students with ${mentor.skills.map(escapeHtml).join(", ")} through structured 1:1 video calls, doubt solving, and revision planning.</p>
      ${availabilityLinkHtml(mentor, "Open Mentor Availability Link")}
    </section>

    <aside class="booking-panel">
      <h2>When should we meet?</h2>
      <div class="date-row">
        ${dates.map((date, index) => `<button class="${index === 0 ? "active" : ""}" type="button" data-date="${escapeHtml(date)}">${escapeHtml(date)}</button>`).join("")}
      </div>
      <h3>Select time of day</h3>
      <div class="time-row">
        ${times.map((time, index) => `<button class="${index === 0 ? "active" : ""}" type="button" data-time="${escapeHtml(time)}">${escapeHtml(time)}</button>`).join("")}
      </div>
      <label class="timezone-select">
        Timezone
        <select id="timezone">
          <option>(GMT+5:30) Chennai, Kolkata, Mumbai, New Delhi</option>
          <option>(GMT+0:00) London</option>
          <option>(GMT-5:00) New York</option>
        </select>
      </label>
      <p id="message" class="message" hidden></p>
      <button class="button dark continue-call" type="button" data-book-call="${mentor.id}">Continue</button>
    </aside>
  `;

  detail.querySelectorAll("[data-date]").forEach((button) => {
    button.addEventListener("click", () => {
      detail.querySelectorAll("[data-date]").forEach((item) => item.classList.remove("active"));
      button.classList.add("active");
    });
  });

  detail.querySelectorAll("[data-time]").forEach((button) => {
    button.addEventListener("click", () => {
      detail.querySelectorAll("[data-time]").forEach((item) => item.classList.remove("active"));
      button.classList.add("active");
    });
  });

  detail.querySelector("[data-book-call]")?.addEventListener("click", () => {
    const selectedDate = detail.querySelector("[data-date].active")?.dataset.date || dates[0];
    const selectedTime = detail.querySelector("[data-time].active")?.dataset.time || times[0];
    const freshStore = getStore();
    const selectedMentor = freshStore.mentors.find((item) => item.id === mentor.id);
    if (!selectedMentor) return;
    const student = freshStore.students[0] || {
      id: "",
      name: "Guest Student",
      problemTitle: `${selectedMentor.title || selectedMentor.branch} Session`,
      problem: `Booked for ${selectedDate} at ${selectedTime}`,
      skills: selectedMentor.skills
    };
    const session = createVideoSession({
      ...student,
      problemTitle: `${selectedMentor.title || selectedMentor.branch} - ${selectedDate} ${selectedTime}`
    }, selectedMentor);
    location.href = session.localUrl;
  });
}

function getSubjectTeachers() {
  return getStore().mentors.filter((mentor) => ["maths", "chemistry", "physics"].includes(getMentorCategory(mentor)));
}

function formatMeetTime(value) {
  if (!value) return "Available now";
  const date = new Date(value);
  if (Number.isNaN(date.getTime())) return "Available now";
  return date.toLocaleString([], {
    day: "2-digit",
    month: "short",
    hour: "2-digit",
    minute: "2-digit"
  });
}

function getStudentJoinRequest(meet, current) {
  if (!current) return null;
  return (meet.joinRequests || []).find((request) => (
    request.studentId === current.id ||
    String(request.studentEmail || "").toLowerCase() === String(current.email || "").toLowerCase()
  )) || null;
}

function renderMeetActions(meet, isAvailable, current) {
  if (!isAvailable) {
    return `<button class="button secondary" type="button" disabled>Link unlocks at allotted time</button>`;
  }

  const joinRequest = getStudentJoinRequest(meet, current);
  if (joinRequest?.status === "approved") {
    const feedbackUrl = meet.joinUrl || meet.joinLanUrl || `video-call.html?room=${meet.roomName || meet.id}`;
    return `<a class="button dark meet-link" href="${escapeHtml(meet.externalUrl)}" target="_blank" rel="noreferrer">Join Approved Call</a>
      <a class="button secondary" href="${escapeHtml(feedbackUrl)}">Give Feedback</a>
      <span class="request-status approved">Mentor allowed your request. Use secure call for camera/mic, then return here for feedback.</span>`;
  }

  if (joinRequest?.status === "pending") {
    return `<button class="button secondary" type="button" disabled>Waiting for mentor approval</button>
      <span class="request-status">Request sent. Refresh happens automatically.</span>`;
  }

  return `<button class="button dark" type="button" data-request-meet="${escapeHtml(meet.id)}">Request to Join</button>
    <span class="request-status">Mentor will allow you before the link opens.</span>`;
}

function renderMeetCard(meet, current = getCurrentUser()) {
  const teacher = getStore().mentors.find((mentor) => mentor.id === meet.teacherId);
  const availableAt = meet.availableAt ? new Date(meet.availableAt) : new Date();
  const isAvailable = Number.isNaN(availableAt.getTime()) || availableAt <= new Date();
  const teacherBadges = teacher ? deriveBadges(teacher).slice(0, 2) : [];
  return `
    <article class="live-meet-card ${isAvailable ? "" : "locked"}">
      <div>
        <span class="live-pill">${isAvailable ? "Available" : "Scheduled"}</span>
        <h3>${escapeHtml(meet.title)}</h3>
        <p>${escapeHtml(meet.subject)} with ${escapeHtml(meet.teacherName)}</p>
        <div class="mentor-mini-profile">
          <strong>${escapeHtml(meet.teacherName)}</strong>
          <span>${teacher ? `${teacher.rating.toFixed(1)} rating | ${teacher.sessionsCompleted} sessions` : "Mentor profile"}</span>
        </div>
        <div class="teacher-tags">${teacherBadges.map((badge) => `<span>${escapeHtml(badge)}</span>`).join("")}</div>
        <p class="meet-time">Available from ${escapeHtml(formatMeetTime(meet.availableAt))}</p>
      </div>
      <div class="live-meet-actions">
        ${renderMeetActions(meet, isAvailable, current)}
      </div>
    </article>
  `;
}

function renderJoinRequestsHtml(meet) {
  const requests = meet.joinRequests || [];
  return `
    <h3 class="network-heading">Student Requests</h3>
    ${requests.length
      ? `<div class="join-request-list">${requests.map((request) => `
        <div class="join-request">
          <span class="request-avatar">${escapeHtml((request.studentName || "S").slice(0, 1).toUpperCase())}</span>
          <span class="request-copy">
            <strong>${escapeHtml(request.studentName || "Student")}</strong>
            <small>${request.status === "approved" ? "Approved for video call" : "Wants to join your live session"}</small>
          </span>
          ${request.status === "approved"
            ? `<strong>Allowed</strong>`
            : `<button class="button secondary" type="button" data-approve-request="${escapeHtml(meet.id)}" data-request-id="${escapeHtml(request.id)}">Allow Student</button>`}
        </div>
      `).join("")}</div>`
      : `<p class="request-status">No student request yet. Keep this page open; it refreshes automatically.</p>`}
  `;
}

function renderMeetRatingsHtml(meet) {
  const ratings = meet.ratings || [];
  return `
    <h3 class="network-heading">Student Feedback</h3>
    ${ratings.length
      ? `<div class="join-request-list">${ratings.map((rating) => `
        <div class="join-request feedback-row">
          <span class="request-avatar">${escapeHtml((rating.studentName || "S").slice(0, 1).toUpperCase())}</span>
          <span>
            <strong>${Number(rating.score).toFixed(1)} star</strong>
            ${escapeHtml(rating.studentName || "Student")}
            ${rating.feedback ? `<small>${escapeHtml(rating.feedback)}</small>` : ""}
          </span>
          <strong>${escapeHtml(rating.badge || "Rated")}</strong>
        </div>
      `).join("")}</div>`
      : `<p class="request-status">No feedback submitted yet.</p>`}
  `;
}

function bindApproveRequestButtons(afterApprove = renderMentorHostedMeets) {
  document.querySelectorAll("[data-approve-request]").forEach((button) => {
    button.addEventListener("click", async () => {
      button.disabled = true;
      button.textContent = "Allowing...";
      try {
        await apiRequest(`/api/meets/${encodeURIComponent(button.dataset.approveRequest)}/requests/${encodeURIComponent(button.dataset.requestId)}/approve`, {
          method: "POST"
        });
        showMessage("Student allowed. Their join button is now unlocked.");
        afterApprove();
      } catch {
        showMessage("Unable to allow student. Check backend server.", "error");
        button.disabled = false;
        button.textContent = "Allow Student";
      }
    });
  });
}

function setupHostMeetPage() {
  const form = bySelector("#hostMeetForm");
  if (!form) return;

  const teacherSelect = bySelector("#hostTeacher");
  const result = bySelector("#hostMeetResult");
  const current = getCurrentUser();
  const teachers = current?.role === "mentor"
    ? getStore().mentors.filter((mentor) => mentor.email === current.email)
    : getSubjectTeachers();

  teacherSelect.innerHTML = teachers.map((teacher) => `
    <option value="${escapeHtml(teacher.id)}">${escapeHtml(teacher.name)} - ${categoryLabel(getMentorCategory(teacher))}</option>
  `).join("");

  if (!teachers.length) {
    teacherSelect.innerHTML = `<option value="">Login as mentor first</option>`;
  }

  form.addEventListener("submit", async (event) => {
    event.preventDefault();
    const formData = new FormData(form);
    const teacher = teachers.find((item) => item.id === formData.get("teacherId"));
    if (!teacher) {
      showMessage("Please select a teacher.", "error");
      return;
    }

    try {
      const meet = await apiRequest("/api/meets", {
        method: "POST",
        body: JSON.stringify({
          teacherId: teacher.id,
          teacherName: teacher.name,
          subject: categoryLabel(getMentorCategory(teacher)),
          title: formData.get("title") || `${teacher.name} live class`,
          availableAt: formData.get("availableAt")
        })
      });

      const store = getStore();
      store.sessions.unshift({
        id: meet.id,
        roomName: meet.id,
        mentorId: teacher.id,
        studentId: "",
        studentName: "Live Students",
        mentorName: teacher.name,
        problemTitle: meet.title,
        url: meet.externalUrl,
        localUrl: meet.joinUrl,
        status: "active",
        rating: null,
        createdAt: meet.createdAt
      });
      saveStore(store);

      showMessage("Meet link created. Students can request it at the allotted time.");
      renderMentorHostedMeets();
      result.hidden = false;
      result.innerHTML = `
        <h2>${escapeHtml(meet.title)}</h2>
        <p>${escapeHtml(meet.teacherName)} created a host room for ${escapeHtml(formatMeetTime(meet.availableAt))}. Students will only get the join button after you allow their request.</p>
        <div class="call-actions">
          <a class="button dark" href="${escapeHtml(meet.joinUrl)}">Open Host Room</a>
          <a class="button secondary" href="${escapeHtml(meet.externalUrl)}" target="_blank" rel="noreferrer">Open Secure Call</a>
          <a class="button secondary" href="${escapeHtml(meet.studentLanUrl || meet.studentUrl || `student-board.html?meet=${meet.id}`)}">Student Request Page</a>
        </div>
      `;
      form.reset();
    } catch {
      showMessage("Backend server is not running. Start this folder with npm.cmd start, then create the meet again.", "error");
    }
  });
}

async function renderMentorHostedMeets() {
  const list = bySelector("#hostedMeetList");
  if (!list) return;

  list.innerHTML = "<p>Loading hosted meets...</p>";
  try {
    const current = getCurrentUser();
    const meets = await apiRequest("/api/meets");
    const visibleMeets = current?.role === "mentor"
      ? meets.filter((meet) => {
        const mentor = getStore().mentors.find((item) => item.email === current.email);
        return mentor ? meet.teacherId === mentor.id : false;
      })
      : meets;

    list.innerHTML = visibleMeets.length
      ? visibleMeets.map((meet) => `
        <article class="hosted-meet-card">
          <div class="hosted-meet-top">
            <span class="request-avatar">${escapeHtml((meet.teacherName || "M").slice(0, 1).toUpperCase())}</span>
            <div>
              <strong>${escapeHtml(meet.title)}</strong>
              <span>${escapeHtml(meet.teacherName)} | ${escapeHtml(meet.subject)}</span>
              <small>Available from ${escapeHtml(formatMeetTime(meet.availableAt))}</small>
            </div>
          </div>
          <div class="hosted-meet-actions">
            <a class="button secondary" href="${escapeHtml(meet.joinUrl)}">Host Room</a>
            <a class="button secondary" href="${escapeHtml(meet.studentLanUrl || meet.studentUrl || `student-board.html?meet=${meet.id}`)}">Student Page</a>
            <a class="button dark" href="${escapeHtml(meet.externalUrl)}" target="_blank" rel="noreferrer">Secure Call</a>
          </div>
          ${renderJoinRequestsHtml(meet)}
          ${renderMeetRatingsHtml(meet)}
        </article>
      `).join("")
      : "<p>No hosted meets yet. Create one from the mentor board.</p>";

    bindApproveRequestButtons(renderMentorHostedMeets);
  } catch {
    list.innerHTML = "<p class=\"message error\">Unable to load hosted meets. Start this folder with npm.cmd start and open http://localhost:3001/mentor-board.html.</p>";
  }
}

async function renderAvailableMeets() {
  const list = bySelector("#availableMeetList");
  if (!list) return;

  list.innerHTML = "<p class=\"panel\">Checking available meets...</p>";
  try {
    const current = getCurrentUser();
    const requestedMeetId = new URLSearchParams(location.search).get("meet");
    const meets = await apiRequest("/api/meets");
    const visibleMeets = requestedMeetId
      ? [...meets].sort((a, b) => (a.id === requestedMeetId ? -1 : 0) + (b.id === requestedMeetId ? 1 : 0))
      : meets;
    list.innerHTML = visibleMeets.length
      ? visibleMeets.map((meet) => renderMeetCard(meet, current)).join("")
      : "<p class=\"panel\">No meet is available right now. Ask the teacher to host a meet.</p>";
    document.querySelectorAll("[data-request-meet]").forEach((button) => {
      button.addEventListener("click", async () => {
        button.disabled = true;
        button.textContent = "Sending request...";
        const student = current || { id: "", name: "Guest Student", email: "" };
        try {
          await apiRequest(`/api/meets/${encodeURIComponent(button.dataset.requestMeet)}/requests`, {
            method: "POST",
            body: JSON.stringify({
              studentId: student.id || "",
              studentName: student.name || "Student",
              studentEmail: student.email || ""
            })
          });
          renderAvailableMeets();
        } catch {
          button.disabled = false;
          button.textContent = "Request to Join";
          showMessage("Unable to send join request. Check backend server.", "error");
        }
      });
    });
  } catch {
    list.innerHTML = "<p class=\"panel message error\">Unable to load meets. Start this folder with npm.cmd start and open the student board from the server URL.</p>";
  }
}

function setupAvailableMeetsPage() {
  if (!bySelector("#availableMeetList")) return;
  renderAvailableMeets();
  bySelector("#refreshMeets")?.addEventListener("click", renderAvailableMeets);
  setInterval(renderAvailableMeets, 15000);
}

if (bySelector("#hostedMeetList")) {
  setInterval(renderMentorHostedMeets, 10000);
}

function setupStudentForm() {
  const form = bySelector("#studentForm");
  if (!form) return;
  form.addEventListener("submit", (event) => {
    event.preventDefault();
    const data = new FormData(form);
    const store = getStore();
    const student = {
      id: crypto.randomUUID(),
      role: "student",
      name: data.get("name"),
      email: data.get("email"),
      password: data.get("password"),
      college: data.get("college"),
      verified: false,
      problemTitle: data.get("problemTitle"),
      problem: data.get("problem"),
      skills: parseList(data.get("skills"))
    };
    store.students.unshift(student);
    const matches = findMatches(student, store.mentors);
    matches.slice(0, 3).forEach((match) => {
      const session = createVideoSession(student, match.mentor);
      store.matches.unshift({
        id: crypto.randomUUID(),
        studentName: student.name,
        mentorName: match.mentor.name,
        problemTitle: student.problemTitle,
        score: match.score,
        sessionUrl: session.localUrl
      });
    });
    saveStore(store);
    sendEmailVerification(student.email);
    showMessage("Student account created. Email verification code sent. Matches are visible in Dashboard.");
    form.reset();
  });
}

function setupMentorForm() {
  const form = bySelector("#mentorForm");
  if (!form) return;
  let collegeVerified = false;

  bySelector("[data-send-mentor-verify]")?.addEventListener("click", () => {
    showMessage(sendFirebaseMentorNotification({
      email: form.elements.email.value,
      collegeId: form.elements.collegeId.value
    }));
    collegeVerified = false;
  });

  bySelector("[data-check-mentor-verify]")?.addEventListener("click", () => {
    collegeVerified = verifyMentorCollegeId({
      email: form.elements.email.value,
      collegeId: form.elements.collegeId.value,
      code: form.elements.mentorCode.value
    });
    showMessage(collegeVerified ? "Mentor college ID verified." : "College ID verification failed. Use demo code 246810.", collegeVerified ? "success" : "error");
  });

  form.addEventListener("submit", (event) => {
    event.preventDefault();
    if (!collegeVerified) {
      showMessage("Verify mentor college ID before creating the mentor account.", "error");
      return;
    }
    const data = new FormData(form);
    const store = getStore();
    const mentor = {
      id: crypto.randomUUID(),
      role: "mentor",
      name: data.get("name"),
      email: data.get("email"),
      password: data.get("password"),
      college: data.get("college"),
      collegeId: data.get("collegeId"),
      branch: data.get("branch"),
      year: data.get("year"),
      skills: parseList(data.get("skills")),
      slots: parseList(data.get("slots")),
      availabilityLink: normalizeAvailabilityLink(data.get("availabilityLink")),
      bio: data.get("bio"),
      verified: false,
      collegeVerified: true,
      rating: 4.5,
      sessionsCompleted: 0,
      badges: ["New Mentor", "College Verified"]
    };
    store.mentors.unshift(mentor);
    saveStore(store);
    sendEmailVerification(mentor.email);
    showMessage("Mentor account created. Email verification code sent. Demo code: 123456");
    form.reset();
    collegeVerified = false;
  });
}

function setupVerifyForm() {
  const form = bySelector("#verifyForm");
  if (!form) return;
  bySelector("[data-send-email-code]")?.addEventListener("click", () => {
    showMessage(sendEmailVerification(form.elements.email.value));
  });
  form.addEventListener("submit", (event) => {
    event.preventDefault();
    const ok = verifyEmail(form.elements.email.value, form.elements.code.value);
    showMessage(ok ? "Email verified successfully." : "Invalid code. Use demo code 123456.", ok ? "success" : "error");
  });
}

function setupLoginForm() {
  const form = bySelector("#loginForm");
  if (!form) return;
  form.addEventListener("submit", (event) => {
    event.preventDefault();
    const store = getStore();
    const email = form.elements.email.value.toLowerCase();
    const password = form.elements.password.value;
    const user = [...store.students, ...store.mentors].find((item) => item.email.toLowerCase() === email && item.password === password);
    if (!user) {
      showMessage("Invalid login details.", "error");
      return;
    }
    const requestedRole = getRequestedRole();
    if (requestedRole && user.role !== requestedRole) {
      showMessage(`This is ${requestedRole} login. Please use a ${requestedRole} account.`, "error");
      return;
    }
    store.currentUserEmail = user.email;
    saveStore(store);
    location.href = roleHome(user.role);
  });
}

setupRoleContext();
setUserNav();
setupStudentForm();
setupMentorForm();
setupVerifyForm();
setupLoginForm();
setupAvailabilityLinkForm();
setupMentorFilters();
renderMentorList();
renderDashboard();
setupVideoCallPage();
setupTeacherDetailPage();
setupHostMeetPage();
setupAvailableMeetsPage();
renderMentorHostedMeets();
bySelector("#mentorSearch")?.addEventListener("input", renderMentorList);




