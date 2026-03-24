let courses = [];

  function addCourse() {
    const course = document.getElementById('course').value;
    const unit = parseFloat(document.getElementById('unit').value);
    const grade = parseFloat(document.getElementById('grade').value);

    if (!course || isNaN(unit) || isNaN(grade)) {
      alert('Please fill all fields');
      return;
    }

    courses.push({ course, unit, grade });

    document.getElementById('course').value = '';
    document.getElementById('unit').value = '';
    document.getElementById('grade').value = '';

    alert('Course added!');
  }

  function calculateGP() {
    let totalPoints = 0;
    let totalUnits = 0;

    courses.forEach(c => {
      totalPoints += c.unit * c.grade;
      totalUnits += c.unit;
    });

    if (totalUnits === 0) {
      alert('No courses added');
      return;
    }

    const gp = (totalPoints / totalUnits).toFixed(2);

    document.getElementById('result').innerText = `Your GPA is: ${gp}`;
  }