const instructors = [
  {
    id: 1,
    name: "Madina Rahimova",
    role: "Senior Frontend Engineer",
    photo: "photo-1758518729459-235dcaadc611",
    rating: 4.9,
    students: 12400,
    bio: "Builds web apps for a fintech team and has taught JavaScript to beginners for six years."
  },
  {
    id: 2,
    name: "Daniel Brooks",
    role: "Product Designer",
    photo: "photo-1758518729286-e8d94cc231f5",
    rating: 4.8,
    students: 7800,
    bio: "Designs mobile apps used by millions and runs small design workshops on weekends."
  },
  {
    id: 3,
    name: "Sara Lindqvist",
    role: "Data Scientist",
    photo: "photo-1758518727888-ffa196002e59",
    rating: 4.9,
    students: 9100,
    bio: "Turns messy data into clear answers and loves explaining hard ideas with simple charts."
  },
  {
    id: 4,
    name: "Omar Haddad",
    role: "Head of Product",
    photo: "photo-1758876204244-930299843f07",
    rating: 4.7,
    students: 5300,
    bio: "Has led product teams at three startups and shares what worked and what did not."
  }
];

const courses = [
  {
    id: 1,
    title: "Modern JavaScript from Zero",
    category: "dev",
    level: "Beginner",
    teacher: 1,
    image: "photo-1756830231350-3b501f63c5c1",
    rating: 4.9,
    students: 8420,
    price: 0,
    text: "Start from the very first line of code and finish by building a small interactive app on your own.",
    lessons: [
      ["Welcome and setup", 6],
      ["Variables and data types", 12],
      ["Conditions and loops", 14],
      ["Functions", 15],
      ["Arrays and objects", 16],
      ["Working with the DOM", 18],
      ["Events and forms", 14],
      ["Final project: to-do app", 22]
    ]
  },
  {
    id: 2,
    title: "React in Practice",
    category: "dev",
    level: "Intermediate",
    teacher: 1,
    image: "photo-1760548425425-e42e77fa38f1",
    rating: 4.8,
    students: 5210,
    price: 39,
    text: "Learn components, state and effects by building three real projects step by step.",
    lessons: [
      ["Why React", 8],
      ["Components and props", 14],
      ["State with useState", 16],
      ["Lists and keys", 12],
      ["Effects and data loading", 18],
      ["Forms in React", 15],
      ["Sharing state", 17],
      ["Deploy your app", 10]
    ]
  },
  {
    id: 3,
    title: "UI Design Foundations",
    category: "design",
    level: "Beginner",
    teacher: 2,
    image: "photo-1735639013995-086e648eaa38",
    rating: 4.8,
    students: 6140,
    price: 29,
    text: "Layout, color, type and spacing explained with real screens, so your designs look clean and clear.",
    lessons: [
      ["What makes a good interface", 9],
      ["Layout and grids", 14],
      ["Typography basics", 13],
      ["Color that works", 15],
      ["Spacing and rhythm", 11],
      ["Buttons and forms", 14],
      ["User research in a day", 16],
      ["Design a full screen", 20]
    ]
  },
  {
    id: 4,
    title: "Data Analysis with Python",
    category: "data",
    level: "Intermediate",
    teacher: 3,
    image: "photo-1460925895917-afdab827c52f",
    rating: 4.9,
    students: 7030,
    price: 49,
    text: "Clean, explore and chart real data sets with Python and pandas, then share what you found.",
    lessons: [
      ["Python refresher", 12],
      ["Notebooks and pandas", 15],
      ["Cleaning messy data", 18],
      ["Grouping and summaries", 16],
      ["Charts that tell a story", 17],
      ["Working with dates", 13],
      ["A small case study", 20],
      ["Presenting results", 12]
    ]
  },
  {
    id: 5,
    title: "Product Management Essentials",
    category: "business",
    level: "Beginner",
    teacher: 4,
    image: "photo-1758691736836-0413b066787a",
    rating: 4.7,
    students: 3980,
    price: 35,
    text: "Learn how product teams decide what to build, how to plan it and how to measure if it worked.",
    lessons: [
      ["What a product manager does", 10],
      ["Talking to users", 14],
      ["Writing a clear problem", 12],
      ["Roadmaps that stay useful", 15],
      ["Working with engineers", 13],
      ["Metrics that matter", 16],
      ["Running a launch", 14],
      ["Learning after launch", 11]
    ]
  },
  {
    id: 6,
    title: "Algorithms and Problem Solving",
    category: "dev",
    level: "Advanced",
    teacher: 3,
    image: "photo-1758685848895-e724272475d2",
    rating: 4.8,
    students: 2860,
    price: 59,
    text: "Train the way you think about problems with classic algorithms, explained with drawings first and code second.",
    lessons: [
      ["How to approach a problem", 12],
      ["Big O without fear", 14],
      ["Searching and sorting", 18],
      ["Recursion", 16],
      ["Hash maps in practice", 15],
      ["Trees and graphs", 20],
      ["Dynamic programming", 22],
      ["Interview practice", 18]
    ]
  }
];

const categoryNames = {
  dev: "Development",
  design: "Design",
  data: "Data",
  business: "Business"
};

const icons = {
  check: '<svg viewBox="0 0 24 24"><path d="M20 6L9 17l-5-5"/></svg>',
  play: '<svg viewBox="0 0 24 24"><path d="M8 5l11 7-11 7z"/></svg>',
  star: '<svg class="star" viewBox="0 0 24 24"><path d="M12 2l3.1 6.3 6.9 1-5 4.9 1.2 6.8L12 17.8 5.8 21l1.2-6.8-5-4.9 6.9-1z"/></svg>',
  clock: '<svg viewBox="0 0 24 24"><circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/></svg>',
  book: '<svg viewBox="0 0 24 24"><path d="M12 6c-2-1.5-5-2-8-1.5v13c3-.5 6 0 8 1.5 2-1.5 5-2 8-1.5v-13c-3-.5-6 0-8 1.5z"/></svg>',
  users: '<svg viewBox="0 0 24 24"><circle cx="9" cy="8" r="4"/><path d="M2 21c0-4 3-6 7-6s7 2 7 6M16 4a4 4 0 0 1 0 8M22 21c0-3-2-5-4-5.5"/></svg>',
  warn: '<svg viewBox="0 0 24 24"><circle cx="12" cy="12" r="9.5"/><path d="M12 8v5M12 16.5v.5"/></svg>',
  award: '<svg viewBox="0 0 24 24"><circle cx="12" cy="9" r="6"/><path d="M8.5 14l-1.5 7 5-3 5 3-1.5-7"/></svg>',
  flag: '<svg viewBox="0 0 24 24"><path d="M5 21V4M5 4h11l-2 4 2 4H5"/></svg>',
  bolt: '<svg viewBox="0 0 24 24"><path d="M13 2L4 14h7l-1 8 9-12h-7z"/></svg>',
  compass: '<svg viewBox="0 0 24 24"><circle cx="12" cy="12" r="9"/><path d="M15.5 8.5l-2 5-5 2 2-5z"/></svg>'
};

const baseWeek = [35, 50, 20, 65, 40, 30, 25];
const dayNames = ["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"];
const todayIndex = (new Date().getDay() + 6) % 7;
const todayKey = new Date().toDateString();

function freshState() {
  return {
    enrolled: [1, 3, 4],
    done: { 1: [0, 1, 2, 3, 4], 3: [0, 1], 4: [0] },
    current: 1,
    lesson: 5,
    todayKey: todayKey,
    todayMinutes: 0
  };
}

function loadState() {
  try {
    const saved = JSON.parse(localStorage.getItem("studiaState"));
    if (saved && Array.isArray(saved.enrolled)) {
      if (saved.todayKey !== todayKey) {
        saved.todayKey = todayKey;
        saved.todayMinutes = 0;
      }
      return saved;
    }
  } catch (error) {}
  return freshState();
}

function saveState() {
  try {
    localStorage.setItem("studiaState", JSON.stringify(state));
  } catch (error) {}
}

let state = loadState();
let category = "all";
let level = "all";
let modalId = 1;

function photo(id, width) {
  return "https://images.unsplash.com/" + id + "?auto=format&fit=crop&w=" + width + "&q=80";
}

function findCourse(id) {
  return courses.find(function (course) {
    return course.id === id;
  });
}

function findTeacher(id) {
  return instructors.find(function (teacher) {
    return teacher.id === id;
  });
}

function doneList(id) {
  return state.done[id] || [];
}

function percent(id) {
  return Math.round((doneList(id).length / findCourse(id).lessons.length) * 100);
}

function totalMinutes(course) {
  let sum = 0;
  course.lessons.forEach(function (lesson) {
    sum += lesson[1];
  });
  return sum;
}

function timeText(minutes) {
  const h = Math.floor(minutes / 60);
  const m = minutes % 60;
  return h > 0 ? h + "h " + m + "m" : m + " min";
}

function firstOpenLesson(id) {
  const done = doneList(id);
  const course = findCourse(id);
  for (let i = 0; i < course.lessons.length; i++) {
    if (!done.includes(i)) return i;
  }
  return 0;
}

function weekData() {
  return baseWeek.map(function (minutes, i) {
    if (i < todayIndex) return minutes;
    if (i === todayIndex) return state.todayMinutes;
    return 0;
  });
}

function streak() {
  const week = weekData();
  let count = 4;
  for (let i = todayIndex - 1; i >= 0; i--) {
    if (week[i] > 0) count++;
  }
  return state.todayMinutes > 0 ? count + 1 : count;
}

const alertBox = document.getElementById("alert");
const toast = document.getElementById("toast");
let toastTimer;

function showAlert(title, text, type) {
  const icon = document.getElementById("alertIcon");
  icon.innerHTML = type === "error" ? icons.warn : icons.award;
  icon.className = "alert-icon " + (type === "error" ? "is-error" : "is-success");
  document.getElementById("alertTitle").textContent = title;
  document.getElementById("alertText").textContent = text;
  alertBox.classList.add("show");
}

document.getElementById("alertButton").addEventListener("click", function () {
  alertBox.classList.remove("show");
});

alertBox.addEventListener("click", function (event) {
  if (event.target === alertBox) alertBox.classList.remove("show");
});

function showToast(text) {
  toast.querySelector("span").textContent = text;
  toast.classList.add("show");
  clearTimeout(toastTimer);
  toastTimer = setTimeout(function () {
    toast.classList.remove("show");
  }, 2200);
}

function setRing(circle, value) {
  const length = 2 * Math.PI * Number(circle.getAttribute("r"));
  circle.style.strokeDasharray = length;
  circle.style.strokeDashoffset = length - (length * value) / 100;
}

function renderHero() {
  const course = findCourse(state.current);
  const value = percent(course.id);
  document.getElementById("heroCourse").textContent = course.title.split(" ").slice(0, 2).join(" ");
  document.getElementById("heroPercent").textContent = value + "% complete";
  document.getElementById("heroNext").textContent = course.lessons[firstOpenLesson(course.id)][0];
  setRing(document.getElementById("heroRing"), value);

  const week = weekData();
  const max = Math.max.apply(null, week.concat([60]));
  document.getElementById("heroBars").innerHTML = week
    .map(function (minutes, i) {
      return '<i class="' + (i === todayIndex ? "today" : "") + '" style="height:' + Math.max(8, (minutes / max) * 100) + '%"></i>';
    })
    .join("");
}

function renderLearning() {
  document.getElementById("learningGrid").innerHTML = state.enrolled
    .map(function (id) {
      const course = findCourse(id);
      const value = percent(id);
      const next = course.lessons[firstOpenLesson(id)][0];
      return (
        '<article class="learn-card">' +
        '<div class="learn-photo"><img src="' + photo(course.image, 600) + '" alt="' + course.title + '" loading="lazy">' +
        '<span class="pill">' + categoryNames[course.category] + "</span></div>" +
        '<div class="learn-body">' +
        "<h3>" + course.title + "</h3>" +
        '<p class="learn-next">' + (value === 100 ? "Course finished, well done" : "Next: " + next) + "</p>" +
        '<div class="learn-row"><div class="bar"><span style="width:' + value + '%"></span></div><b>' + value + "%</b></div>" +
        '<button class="btn btn-dark btn-small btn-wide" data-continue="' + id + '">' + icons.play + (value === 0 ? "Start course" : value === 100 ? "Watch again" : "Continue") + "</button>" +
        "</div>" +
        "</article>"
      );
    })
    .join("");
}

const video = document.getElementById("video");
const videoFill = document.getElementById("videoFill");
const videoTime = document.getElementById("videoTime");
let playing = false;
let elapsed = 0;
let playTimer;

function clock(seconds) {
  const m = Math.floor(seconds / 60);
  const s = Math.floor(seconds % 60);
  return m + ":" + String(s).padStart(2, "0");
}

function lessonLength() {
  return findCourse(state.current).lessons[state.lesson][1] * 60;
}

function showTime() {
  const length = lessonLength();
  videoFill.style.width = (elapsed / length) * 100 + "%";
  videoTime.textContent = clock(elapsed) + " / " + clock(length);
}

function stopVideo() {
  playing = false;
  clearInterval(playTimer);
  video.classList.remove("playing");
}

function playVideo() {
  playing = true;
  video.classList.add("playing");
  const length = lessonLength();
  if (elapsed >= length) elapsed = 0;

  playTimer = setInterval(function () {
    elapsed = Math.min(length, elapsed + length / 90);
    showTime();
    if (elapsed >= length) {
      stopVideo();
      if (!doneList(state.current).includes(state.lesson)) {
        completeLesson();
      }
    }
  }, 100);
}

document.getElementById("playBtn").addEventListener("click", function () {
  if (playing) {
    stopVideo();
  } else {
    playVideo();
  }
});

document.getElementById("videoTrack").addEventListener("click", function (event) {
  const box = this.getBoundingClientRect();
  elapsed = ((event.clientX - box.left) / box.width) * lessonLength();
  showTime();
});

function renderPlayer() {
  const course = findCourse(state.current);
  const lesson = course.lessons[state.lesson];
  const done = doneList(course.id);
  const isDone = done.includes(state.lesson);

  stopVideo();
  elapsed = 0;

  document.getElementById("playerCourse").textContent = course.title;
  document.getElementById("playerDone").textContent = done.length + " of " + course.lessons.length + " lessons";
  document.getElementById("playerBar").style.width = percent(course.id) + "%";
  document.getElementById("videoPoster").src = photo(course.image, 1200);
  document.getElementById("lessonNumber").textContent = "Lesson " + (state.lesson + 1) + " · " + lesson[1] + " min";
  document.getElementById("lessonTitle").textContent = lesson[0];
  document.getElementById("lessonText").textContent =
    "In this lesson " + findTeacher(course.teacher).name.split(" ")[0] + " walks you through " + lesson[0].toLowerCase() + " with short examples you can try right away.";
  document.getElementById("lessonHours").textContent = timeText(totalMinutes(course));

  const completeBtn = document.getElementById("completeBtn");
  completeBtn.classList.toggle("is-done", isDone);
  completeBtn.querySelector("span").textContent = isDone ? "Completed" : "Mark as complete";
  document.getElementById("prevLesson").disabled = state.lesson === 0;
  document.getElementById("nextLesson").disabled = state.lesson === course.lessons.length - 1;

  document.getElementById("lessonList").innerHTML = course.lessons
    .map(function (item, i) {
      let className = "lesson-item";
      if (done.includes(i)) className += " done";
      if (i === state.lesson) className += " current";
      return (
        '<button class="' + className + '" data-lesson="' + i + '">' +
        '<span class="lesson-state">' + (done.includes(i) ? icons.check : "<b>" + (i + 1) + "</b>") + "</span>" +
        '<span class="lesson-name">' + item[0] + "<small>" + item[1] + " min</small></span>" +
        (i === state.lesson ? '<span class="now-playing"><i></i><i></i><i></i></span>' : "") +
        "</button>"
      );
    })
    .join("");

  showTime();
  video.classList.remove("swap");
  void video.offsetWidth;
  video.classList.add("swap");
}

document.getElementById("lessonList").addEventListener("click", function (event) {
  const item = event.target.closest("[data-lesson]");
  if (!item) return;
  state.lesson = Number(item.dataset.lesson);
  saveState();
  renderPlayer();
});

document.getElementById("prevLesson").addEventListener("click", function () {
  if (state.lesson > 0) {
    state.lesson--;
    saveState();
    renderPlayer();
  }
});

document.getElementById("nextLesson").addEventListener("click", function () {
  if (state.lesson < findCourse(state.current).lessons.length - 1) {
    state.lesson++;
    saveState();
    renderPlayer();
  }
});

function completeLesson() {
  const course = findCourse(state.current);
  const done = doneList(course.id);

  if (done.includes(state.lesson)) {
    state.done[course.id] = done.filter(function (i) {
      return i !== state.lesson;
    });
    saveState();
    renderAll();
    showToast("Lesson marked as not finished");
    return;
  }

  done.push(state.lesson);
  state.done[course.id] = done;
  state.todayMinutes += course.lessons[state.lesson][1];
  saveState();

  if (done.length === course.lessons.length) {
    renderAll();
    showAlert("Course finished", "You finished every lesson of " + course.title + ". Your certificate is now in your progress page.", "success");
    return;
  }

  showToast("Nice work! Lesson " + (state.lesson + 1) + " finished");
  if (state.lesson < course.lessons.length - 1) {
    state.lesson++;
    saveState();
  }
  renderAll();
}

document.getElementById("completeBtn").addEventListener("click", completeLesson);

function openPlayer(id) {
  state.current = id;
  state.lesson = firstOpenLesson(id);
  saveState();
  renderAll();
  document.getElementById("player").scrollIntoView({ behavior: "smooth" });
}

function courseCard(course, i) {
  const teacher = findTeacher(course.teacher);
  const enrolled = state.enrolled.includes(course.id);
  const value = percent(course.id);

  return (
    '<article class="course-card" style="animation-delay:' + i * 0.07 + 's" data-open="' + course.id + '">' +
    '<div class="course-photo">' +
    '<img src="' + photo(course.image, 700) + '" alt="' + course.title + '" loading="lazy">' +
    '<span class="pill">' + categoryNames[course.category] + "</span>" +
    '<span class="level level-' + course.level.toLowerCase() + '">' + course.level + "</span>" +
    "</div>" +
    '<div class="course-body">' +
    '<div class="course-meta"><span>' + icons.book + course.lessons.length + " lessons</span><span>" + icons.clock + timeText(totalMinutes(course)) + "</span></div>" +
    "<h3>" + course.title + "</h3>" +
    '<div class="course-teacher"><img src="' + photo(teacher.photo, 120) + '" alt="' + teacher.name + '"><span>' + teacher.name + "</span></div>" +
    (enrolled ? '<div class="learn-row"><div class="bar"><span style="width:' + value + '%"></span></div><b>' + value + "%</b></div>" : "") +
    '<div class="course-foot">' +
    '<span class="rating">' + icons.star + course.rating + " <small>(" + course.students.toLocaleString("en-US") + ")</small></span>" +
    '<b class="price">' + (enrolled ? "Enrolled" : course.price === 0 ? "Free" : "$" + course.price) + "</b>" +
    "</div>" +
    "</div>" +
    "</article>"
  );
}

function renderCourses() {
  const word = document.getElementById("searchInput").value.trim().toLowerCase();
  const list = courses.filter(function (course) {
    const okCategory = category === "all" || course.category === category;
    const okLevel = level === "all" || course.level === level;
    const okWord = course.title.toLowerCase().includes(word) || findTeacher(course.teacher).name.toLowerCase().includes(word);
    return okCategory && okLevel && okWord;
  });

  document.getElementById("courseGrid").innerHTML = list.map(courseCard).join("");
  document.getElementById("courseCount").textContent = list.length + (list.length === 1 ? " course" : " courses");
  document.getElementById("emptyState").hidden = list.length > 0;
}

document.querySelectorAll(".chip").forEach(function (chip) {
  chip.addEventListener("click", function () {
    category = chip.dataset.cat;
    document.querySelectorAll(".chip").forEach(function (item) {
      item.classList.toggle("active", item === chip);
    });
    renderCourses();
  });
});

document.getElementById("searchInput").addEventListener("input", renderCourses);

const levelBox = document.getElementById("levelBox");

document.getElementById("levelBtn").addEventListener("click", function () {
  levelBox.classList.toggle("open");
});

document.querySelectorAll(".dropdown-menu button").forEach(function (option) {
  option.addEventListener("click", function () {
    level = option.dataset.level;
    document.getElementById("levelLabel").textContent = option.textContent;
    document.querySelectorAll(".dropdown-menu button").forEach(function (item) {
      item.classList.toggle("active", item === option);
    });
    levelBox.classList.remove("open");
    renderCourses();
  });
});

document.addEventListener("click", function (event) {
  if (!levelBox.contains(event.target)) {
    levelBox.classList.remove("open");
  }

  const card = event.target.closest("[data-open]");
  if (card) openModal(Number(card.dataset.open));

  const go = event.target.closest("[data-continue]");
  if (go) openPlayer(Number(go.dataset.continue));
});

const modal = document.getElementById("courseModal");

function openModal(id) {
  const course = findCourse(id);
  const teacher = findTeacher(course.teacher);
  const done = doneList(id);
  const enrolled = state.enrolled.includes(id);
  modalId = id;

  document.getElementById("modalImage").src = photo(course.image, 1000);
  document.getElementById("modalImage").alt = course.title;
  document.getElementById("modalTags").innerHTML =
    '<span class="pill pill-soft">' + categoryNames[course.category] + "</span>" +
    '<span class="level level-' + course.level.toLowerCase() + '">' + course.level + "</span>" +
    '<span class="rating">' + icons.star + course.rating + "</span>";
  document.getElementById("modalTitle").textContent = course.title;
  document.getElementById("modalText").textContent = course.text;
  document.getElementById("modalTeacher").innerHTML =
    '<img src="' + photo(teacher.photo, 160) + '" alt="' + teacher.name + '">' +
    "<div><b>" + teacher.name + "</b><small>" + teacher.role + "</small></div>" +
    '<span class="modal-stat">' + icons.users + course.students.toLocaleString("en-US") + " students</span>";
  document.getElementById("modalLessons").innerHTML = course.lessons
    .map(function (lesson, i) {
      return (
        '<li class="' + (done.includes(i) ? "done" : "") + '">' +
        '<span class="syl-num">' + (done.includes(i) ? icons.check : i + 1) + "</span>" +
        "<span>" + lesson[0] + "</span><small>" + lesson[1] + " min</small></li>"
      );
    })
    .join("");
  document.getElementById("modalPrice").textContent = enrolled ? percent(id) + "% done" : course.price === 0 ? "Free" : "$" + course.price;
  document.getElementById("modalAction").textContent = enrolled ? "Continue learning" : "Enroll now";

  modal.classList.add("show");
  document.body.classList.add("no-scroll");
}

function closeModal() {
  modal.classList.remove("show");
  document.body.classList.remove("no-scroll");
}

document.querySelector("[data-close]").addEventListener("click", closeModal);

modal.addEventListener("click", function (event) {
  if (event.target === modal) closeModal();
});

document.addEventListener("keydown", function (event) {
  if (event.key === "Escape") {
    closeModal();
    alertBox.classList.remove("show");
  }
});

document.getElementById("modalAction").addEventListener("click", function () {
  const course = findCourse(modalId);

  if (!state.enrolled.includes(modalId)) {
    state.enrolled.push(modalId);
    saveState();
    closeModal();
    renderAll();
    showAlert("You are enrolled", "Welcome to " + course.title + ". Your first lesson is ready in the player.", "success");
    openPlayer(modalId);
    return;
  }

  closeModal();
  openPlayer(modalId);
});

function renderProgress() {
  let lessonsDone = 0;
  let lessonsTotal = 0;
  let minutes = 0;
  let certs = 0;

  state.enrolled.forEach(function (id) {
    const course = findCourse(id);
    const done = doneList(id);
    lessonsDone += done.length;
    lessonsTotal += course.lessons.length;
    done.forEach(function (i) {
      minutes += course.lessons[i][1];
    });
    if (done.length === course.lessons.length) certs++;
  });

  const overall = lessonsTotal ? Math.round((lessonsDone / lessonsTotal) * 100) : 0;
  setRing(document.getElementById("overallRing"), overall);
  document.getElementById("overallValue").textContent = overall + "%";
  document.getElementById("overallNote").textContent =
    lessonsTotal - lessonsDone > 0 ? lessonsTotal - lessonsDone + " lessons left across " + state.enrolled.length + " courses." : "Every enrolled lesson is finished.";

  document.getElementById("statLessons").textContent = lessonsDone;
  document.getElementById("statHours").textContent = timeText(minutes);
  document.getElementById("statStreak").textContent = streak();
  document.getElementById("statCerts").textContent = certs;
  document.getElementById("streakCount").textContent = streak();

  const week = weekData();
  const max = Math.max.apply(null, week.concat([60]));
  let weekSum = 0;
  week.forEach(function (m) {
    weekSum += m;
  });
  document.getElementById("weekTotal").textContent = timeText(weekSum) + " this week";
  document.getElementById("weekChart").innerHTML = week
    .map(function (m, i) {
      return (
        '<div class="col' + (i === todayIndex ? " today" : "") + (i > todayIndex ? " future" : "") + '">' +
        '<span class="col-value">' + m + "m</span>" +
        '<div class="col-bar"><i style="height:' + Math.max(3, (m / max) * 100) + '%"></i></div>' +
        "<small>" + dayNames[i] + "</small>" +
        "</div>"
      );
    })
    .join("");

  document.getElementById("courseProgress").innerHTML = state.enrolled
    .map(function (id) {
      const course = findCourse(id);
      const value = percent(id);
      return (
        '<button class="cp-row" data-continue="' + id + '">' +
        '<img src="' + photo(course.image, 160) + '" alt="' + course.title + '">' +
        '<div class="cp-text"><b>' + course.title + "</b>" +
        '<div class="learn-row"><div class="bar"><span style="width:' + value + '%"></span></div><small>' + doneList(id).length + "/" + course.lessons.length + "</small></div></div>" +
        '<span class="cp-value">' + value + "%</span>" +
        "</button>"
      );
    })
    .join("");

  const badges = [
    { name: "First steps", text: "Finish your first lesson", icon: icons.flag, ok: lessonsDone >= 1 },
    { name: "On a roll", text: "Finish 10 lessons", icon: icons.bolt, ok: lessonsDone >= 10 },
    { name: "Graduate", text: "Complete a full course", icon: icons.award, ok: certs >= 1 },
    { name: "Explorer", text: "Enroll in 4 courses", icon: icons.compass, ok: state.enrolled.length >= 4 }
  ];
  let unlocked = 0;
  document.getElementById("badgeGrid").innerHTML = badges
    .map(function (badge) {
      if (badge.ok) unlocked++;
      return (
        '<div class="badge-item' + (badge.ok ? " unlocked" : "") + '">' +
        '<span class="badge-icon">' + badge.icon + "</span>" +
        "<b>" + badge.name + "</b><small>" + badge.text + "</small>" +
        "</div>"
      );
    })
    .join("");
  document.getElementById("badgeCount").textContent = unlocked + " of " + badges.length;
}

function renderTeachers() {
  document.getElementById("teacherGrid").innerHTML = instructors
    .map(function (teacher, i) {
      const count = courses.filter(function (course) {
        return course.teacher === teacher.id;
      }).length;
      return (
        '<article class="teacher reveal" style="transition-delay:' + i * 0.08 + 's">' +
        '<div class="teacher-photo"><img src="' + photo(teacher.photo, 600) + '" alt="' + teacher.name + '" loading="lazy">' +
        '<p class="teacher-bio">' + teacher.bio + "</p></div>" +
        '<div class="teacher-body">' +
        "<h3>" + teacher.name + "</h3>" +
        "<span>" + teacher.role + "</span>" +
        '<div class="teacher-stats">' +
        "<div>" + icons.star + "<b>" + teacher.rating + "</b></div>" +
        "<div>" + icons.users + "<b>" + (teacher.students / 1000).toFixed(1) + "k</b></div>" +
        "<div>" + icons.book + "<b>" + count + (count === 1 ? " course" : " courses") + "</b></div>" +
        "</div>" +
        "</div>" +
        "</article>"
      );
    })
    .join("");
}

function renderAll() {
  renderHero();
  renderLearning();
  renderPlayer();
  renderCourses();
  renderProgress();
}

const observer = new IntersectionObserver(
  function (entries) {
    entries.forEach(function (entry) {
      if (entry.isIntersecting) {
        entry.target.classList.add("visible");
        observer.unobserve(entry.target);
      }
    });
  },
  { threshold: 0.12 }
);

function observeReveals() {
  document.querySelectorAll(".reveal:not(.visible)").forEach(function (item) {
    observer.observe(item);
  });
}

const header = document.getElementById("header");

window.addEventListener("scroll", function () {
  header.classList.toggle("is-scrolled", window.scrollY > 10);
});

document.querySelectorAll(".nav a").forEach(function (link) {
  link.addEventListener("click", function () {
    document.getElementById("navToggle").checked = false;
  });
});

document.getElementById("heroContinue").addEventListener("click", function (event) {
  event.preventDefault();
  openPlayer(state.current);
});

document.addEventListener(
  "error",
  function (event) {
    if (event.target.tagName === "IMG") {
      event.target.style.opacity = "0";
    }
  },
  true
);

function countUp() {
  document.querySelectorAll("[data-count]").forEach(function (item) {
    const target = Number(item.dataset.count);
    let step = 0;
    const timer = setInterval(function () {
      step++;
      item.textContent = Math.round((target * step) / 30);
      if (step === 30) clearInterval(timer);
    }, 35);
  });
}

renderTeachers();
renderAll();
observeReveals();

const loaderRing = document.getElementById("loaderRing");
const loaderCount = document.getElementById("loaderCount");
let loadValue = 0;
let pageLoaded = false;

window.addEventListener("load", function () {
  pageLoaded = true;
});

setTimeout(function () {
  pageLoaded = true;
}, 4000);

const loadTimer = setInterval(function () {
  const limit = pageLoaded ? 100 : 85;
  if (loadValue < limit) loadValue = Math.min(limit, loadValue + (pageLoaded ? 4 : 2));
  setRing(loaderRing, loadValue);
  loaderCount.textContent = loadValue + "%";

  if (loadValue === 100) {
    clearInterval(loadTimer);
    setTimeout(function () {
      document.body.classList.remove("is-loading");
      document.body.classList.add("is-ready");
      countUp();
    }, 350);
  }
}, 30);
