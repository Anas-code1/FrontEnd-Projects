const calculateForm = document.getElementById("calculateForm");
const calculateMarks = (event) => {
  event.preventDefault();
  const formData = new FormData(calculateForm);
  const data = {};
  formData.forEach((value, key) => {
    data[key] = +value || 0;
  });
  if (
    data.math > 100 ||
    data.english > 100 ||
    data.urdu > 100 ||
    data.science > 100
  ) {
    alert("Please enter marks out of 100 for each subject.");
    return;
  }
  const maxMarks = 400;
  const totalMarks = data.math + data.urdu + data.english + data.science;
  const percentage = (totalMarks / maxMarks) * 100;
  const percentageText = document.querySelector(".percentage p");
  percentageText.textContent = `Percentage: ${percentage.toFixed(2)}%`;
};
