class Student {
  #name;
  #grades;
  #attendance;
  constructor(name, g1, g2, g3, attendance) {
    if (!name || name.trim() === "") throw new Error("لازم تكتبي اسم الطالب");
    this.#name = name;
    this.grades = [g1, g2, g3];
    this.attendance = attendance;
  }
  set grades(value) {
    for (let g of value) {
      if (g === "" || g === null || isNaN(g)) throw new Error("لازم تملي كل الدرجات");
      if (g < 0 || g > 100) throw new Error("الدرجة لازم تكون بين 0 و 100");
    }
    this.#grades = value.map(Number);
  }
  set attendance(value) {
    if (value === "" || value === null || isNaN(value)) throw new Error("لازم تكتبي نسبة الحضور");
    if (value < 0 || value > 100) throw new Error("نسبة الحضور لازم تكون بين 0 و 100");
    this.#attendance = Number(value);
  }
  get name() { return this.#name; }
  get grades() { return this.#grades; }
  get attendance() { return this.#attendance; }
  getAverage() {
    let sum = this.#grades.reduce((a, b) => a + b, 0);
    return sum / this.#grades.length;
  }
}
let studentsList = [];
let nameInput = document.getElementById("studentName");
let g1Input = document.getElementById("grade1");
let g2Input = document.getElementById("grade2");
let g3Input = document.getElementById("grade3");
let attInput = document.getElementById("attendance");
let addBtn = document.getElementById("addBtn");
let raafaBtn = document.getElementById("raafaBtn");
let errorBox = document.getElementById("errorBox");
let studentsDiv = document.getElementById("studentsListDiv");
let reportDiv = document.getElementById("reportDiv");
addBtn.onclick = function() {
  try {
    errorBox.classList.add("d-none");
    let student = new Student(nameInput.value, g1Input.value, g2Input.value, g3Input.value, attInput.value);
    studentsList.push(student);
    studentsDiv.innerHTML = studentsList.map(s => `<div> ${s.name} - المتوسط: ${s.getAverage().toFixed(1)} </div>`).join("");
    nameInput.value = ""; g1Input.value = ""; g2Input.value = ""; g3Input.value = ""; attInput.value = "";
  } catch (error) {
    errorBox.textContent = error.message;
    errorBox.classList.remove("d-none");
  }
};
raafaBtn.onclick = function() {
  let struggling = studentsList.filter(s => s.getAverage() >= 40 && s.getAverage() <= 49);
  if (struggling.length === 0) { reportDiv.innerHTML = "مفيش طلاب متعثرين"; return; }
  let newAverages = struggling.map(s => s.getAverage() + 5);
  let total = newAverages.reduce((a, b) => a + b, 0);
  let generalAvg = total / newAverages.length;
  let names = struggling.map(s => s.name).join(" ، ");
  reportDiv.innerHTML = `<p><b>عدد الطلاب المتعثرين:</b> ${struggling.length}</p><p><b>أسمائهم:</b> ${names}</p><p><b>المتوسط العام بعد الرأفة:</b> ${generalAvg.toFixed(2)}</p>`;
};
