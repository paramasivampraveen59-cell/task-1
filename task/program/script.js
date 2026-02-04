class Student {
  constructor(name, regno, marks) {
    this.name = name;
    this.regno = regno;
    this.marks = marks;
  }

  // Compute average using reduce
  getAverage() {
    const total = this.marks.reduce((sum, m) => sum + m, 0);
    return (total / this.marks.length).toFixed(2);
  }

  // Categorize grade
  getGrade() {
    const avg = this.getAverage();

    if (avg >= 90) return "A";
    if (avg >= 75) return "B";
    if (avg >= 60) return "C";
    if (avg >= 50) return "D";
    return "F";
  }
}

let students = [];

document.getElementById("studentForm").addEventListener("submit", function (e) {
  e.preventDefault();

  const name = document.getElementById("name").value;
  const regno = document.getElementById("regno").value;
  const marks = [
    Number(document.getElementById("m1").value),
    Number(document.getElementById("m2").value),
    Number(document.getElementById("m3").value)
  ];

  const student = new Student(name, regno, marks);
  students.push(student);

  displayResults();
  displayAnalysis();

  this.reset();
});

function displayResults() {
  const table = document.getElementById("resultTable");
  table.innerHTML = "";

  students.forEach(stu => {
    table.innerHTML += `
      <tr>
        <td>${stu.name}</td>
        <td>${stu.regno}</td>
        <td>${stu.getAverage()}</td>
        <td>${stu.getGrade()}</td>
      </tr>
    `;
  });
}

function displayAnalysis() {
  // map → get grades
  const grades = students.map(s => s.getGrade());

  // filter → count grade categories
  const gradeA = grades.filter(g => g === "A").length;
  const gradeB = grades.filter(g => g === "B").length;
  const gradeC = grades.filter(g => g === "C").length;
  const gradeF = grades.filter(g => g === "F").length;

  document.getElementById("analysis").innerHTML = `
    Total Students: ${students.length} <br>
    Grade A: ${gradeA} <br>
    Grade B: ${gradeB} <br>
    Grade C: ${gradeC} <br>
    Grade F: ${gradeF}
  `;
}
