// Select the form element
const form = document.querySelector('form');

// When the form is submitted, run this function
form.addEventListener('submit', function (e) {

  e.preventDefault();  // stop all the default action , page refresh

  // Read height and weight values
  const height = parseInt(document.querySelector('#height').value);
  const weight = parseInt(document.querySelector('#weight').value);

  // Select the result area
  const results = document.querySelector('#results');

  // Validate height
  if (isNaN(height) || height <= 0) {
    results.innerHTML = `Please enter a valid height`;
    return; // stop the function
  }

  // Validate weight
  if (isNaN(weight) || weight <= 0) {
    results.innerHTML = `Please enter a valid weight`;
    return;
  }

  // Calculate BMI (height in cm → m)
  const bmi = (weight / ((height * height) / 10000)).toFixed(2);

  // Show result
  results.innerHTML = `<span>Your BMI is: ${bmi}</span>`;
});
