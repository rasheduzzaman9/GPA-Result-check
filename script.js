function calculateResult() {
      let marks = document.getElementById("marks").value;
      let resultText = "";

      if (marks === "" || marks < 0 || marks > 100) {
        resultText = "Please enter valid marks between 0 and 100.";
      } else {
        marks = parseFloat(marks);
        if (marks >= 90) {
          resultText = "Grade: Golden A+ (Excellent!)";
        } else if (marks >= 80) {
          resultText = "Grade: A+ (Very Good)";
        } else if (marks >= 75) {
          resultText = "Grade: A (Very Good)";
        } else if (marks >= 70) {
          resultText = "Grade: A- (Pass)V";
        } else if (marks >= 65) {
          resultText = "Grade: B (Pass)";
        } else if (marks >= 60) {
          resultText = "Grade: B- (Pass)";
        } else if (marks >= 50) {
          resultText = "Grade: C (Pass)";
        } else if (marks >= 40) {
          resultText = "Grade: D (Pass)";
        } else if (marks >= 33) {
          resultText = "Grade: D (Pass)";
         
        } else {
          resultText = "Grade: F (Fail, Try Again)";
        }
      }

      document.getElementById("result").innerHTML = resultText;
    }