let grades = [];

let gradeInput = document.getElementById('gradeInput');
let addBtn = document.getElementById('addBtn');
let gradesList = document.getElementById('gradesList');
let countText = document.getElementById('count');
let sumText = document.getElementById('sum');
let averageText = document.getElementById('average');

addBtn.addEventListener('click', addGrade);

// Enter dabane par bhi grade add ho jaye
gradeInput.addEventListener('keypress', function(event) {
  if (event.key === 'Enter') {
    addGrade();
  }
});

function addGrade() {
  let grade = parseFloat(gradeInput.value);

  if (isNaN(grade) || grade < 0 || grade > 5) {
    alert("Please enter a grade between 0 and 5");
    return;
  }

  grades.push(grade);
  displayGrades();
  calculateSummary();

  gradeInput.value = '';
  gradeInput.focus();
}

function displayGrades() {
  gradesList.innerHTML = "";

  for (let i = 0; i < grades.length; i++) {
    gradesList.innerHTML += '<span class="grade-item">' + grades[i].toFixed(1) + '</span>';
  }
}

function calculateSummary() {
  let sum = 0;

  for (let i = 0; i < grades.length; i++) {
    sum = sum + grades[i];
  }

  let average = sum / grades.length;

  countText.innerText = grades.length;
  sumText.innerText = sum.toFixed(1);
  averageText.innerText = average.toFixed(2);
}