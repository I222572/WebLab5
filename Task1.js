let steps = [4500, 6200, 5800, 7100, 4900, 8300, 6700];

// Update steps for a specific day
function addSteps(index, value) {
  if (index >= 0 && index < steps.length) {
    steps[index] = value;
  } else {
    console.log("Invalid day index");
  }
}

// Find highest steps
function getHighestSteps() {
  let max = steps[0];

  for (let i = 1; i < steps.length; i++) {
    if (steps[i] > max) {
      max = steps[i];
    }
  }

  return max;
}

// Find lowest steps
function getLowestSteps() {
  let min = steps[0];

  for (let i = 1; i < steps.length; i++) {
    if (steps[i] < min) {
      min = steps[i];
    }
  }

  return min;
}

// Calculate average steps
function getAverageSteps() {
  let sum = 0;

  for (let i = 0; i < steps.length; i++) {
    sum += steps[i];
  }

  return sum / steps.length;
}

// Get days above average
function getAboveAverageDays() {
  let avg = getAverageSteps();
  let result = [];

  for (let i = 0; i < steps.length; i++) {
    if (steps[i] > avg) {
      result.push(steps[i]);
    }
  }

  return result;
}

// Run the program
console.log("Highest:", getHighestSteps());
console.log("Lowest:", getLowestSteps());
console.log("Average:", getAverageSteps());
console.log("Above Average:", getAboveAverageDays());