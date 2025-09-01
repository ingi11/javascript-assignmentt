// Challenge – Nested Mapping
// Task: Use map() to return an array of average scores for each student.
// Expected output: [90, 83.33...]

const students = [
  { name: "Alice", scores: [80, 90, 100] },
  { name: "Bob", scores: [70, 85, 95] }
];

const average = students.map((student)=>
{
  const avg = student.scores.reduce((avg1,avg2) => avg1+ avg2 ,0);
  return (avg/student.scores.length).toFixed(2);
}
);
console.log(average)

// Your code here