
//part A
const getAverage = (arr) => {
  let sum = 0;
  arr.forEach(num => sum += num);
  return sum / arr.length;
};

console.log(getAverage([10, 20, 30])); // 20

//Part B
function findLongestWord(str) {
  let words = str.split(" ");
  return words.reduce((a, b) => {
    if (a.length > b.length) {
      return a;
    } else {
      return b;
    }
  });
}

console.log(findLongestWord("JavaScript is very powerful language")); // JavaScript


//Part C
const checkPass = (marks) => {
  if (marks.some(m => m >= 50))
    return "Pass";
  else
    return "Fail";
};

console.log(checkPass([20, 30, 40])); // Fail