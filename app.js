// =============================
// Lab Task 4 - Single Program
// =============================

// Users Data
const users = [
{ name: "Alice", courses: ["Math", "Science", "English"] },
{ name: "Bob", courses: ["Math", "Art"] },
{ name: "Charlie", courses: ["Science", "Math", "History"] },
{ name: "David", courses: ["Math", "English"] },
{ name: "Eve", courses: ["Art", "Science"] }
];


// ---------- 1. Count students in each course ----------
let courseCount = {};

for (let i = 0; i < users.length; i++) {
    
    for (let j = 0; j < users[i].courses.length; j++) {
        
        let course = users[i].courses[j];
        
        if (courseCount[course]) {
            courseCount[course]++;
        } else {
            courseCount[course] = 1;
        }
    }
}


// ---------- 2. Display each course with student count ----------
for (let course in courseCount) {
    console.log(course + ": " + courseCount[course] + " students");
}


// ---------- 3. Find most popular course ----------
let maxCourse = "";
let maxStudents = 0;

for (let course in courseCount) {
    
    if (courseCount[course] > maxStudents) {
        maxStudents = courseCount[course];
        maxCourse = course;
    }

}

console.log("Most popular course:", maxCourse + " with " + maxStudents + " students");