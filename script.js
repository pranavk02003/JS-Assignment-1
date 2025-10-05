// Function to calculate grade
 function calculateGrade() {

  let total = 0;

  // Total number of subjects
  const numSubjects = 5;

  // Loop to get marks for 5 subjects
  for (let i = 1; i <= numSubjects; i++) {
    // Prompt  to enter marks for each subject
    let mark = parseFloat(prompt(`Enter marks for subject ${i}:`));

    // Validate input: must be a number between 0 and 100
    if (isNaN(mark) || mark < 0 || mark > 100) {
      alert(" Please enter a valid number between 0 and 100.");
      return; // Stop function if invalid input
    }

    // Add valid mark to total
    total += mark;
  }

  // Calculate average
  const average = total / numSubjects;

  
  let grade = "";

  // Determine grade using if-else conditions
  if (average >= 90) {
    grade = "A+";
  } else if (average >= 80) {
    grade = "A";
  } else if (average >= 70) {
    grade = "B";
  } else if (average >= 60) {
    grade = "C";
  } else if (average >= 50) {
    grade = "D";
  } else {
    grade = "F";
  }

  // Display results to user using alert
  alert(`Results:
Total Marks: ${total}
Average Marks: ${average.toFixed(2)}
Grade: ${grade} `);

}