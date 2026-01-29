// Laboratory Activity 2: TypeScript Variable Types
// Section 1: Primitive Types
let studentName: string = "Ken Langgook";
let age: number = 22;
let isEnrolled: boolean = true;
let studentId: number = 123456;
let courseName: string = "Application Development 1";

console.log("Student Name:", studentName);
console.log("Age:", age);
console.log("Is Enrolled:", isEnrolled);
console.log("Student ID:", studentId);
console.log("Course Name:", courseName);

// Section 2: Null and Undefined
let middleName: string | null = null;
let graduationYear: number | undefined;
let emailAddress: string | null = "ken@gmail.com";

console.log("Middle Name:", middleName);
console.log("Graduation Year:", graduationYear);
console.log("Email Address:", emailAddress);

// Section 3: Number Operations
let num1: number = 25;
let num2: number = 17;

let sum: number = num1 + num2;
let difference: number = num1 - num2;
let product: number = num1 * num2;
let quotient: number = num1 / num2;

console.log("Sum:", sum);
console.log("Difference:", difference);
console.log("Product:", product);
console.log("Quotient:", quotient);

// Section 4: Arrays
let favoriteColors: string[] = ["Blue", "Black", "Red"];
let testScores: number[] = [85, 90, 78, 92, 88];
let mixedArray: (string | number)[] = ["Math", 95, "Science", 88];

console.log("Favorite Colors:", favoriteColors);
console.log("Test Scores:", testScores);
console.log("Mixed Array:", mixedArray);

// Section 5: Tuples
let studentTuple: [string, number, boolean] = ["Ken", 123456, true];

console.log("Tuple Name:", studentTuple[0]);
console.log("Tuple ID:", studentTuple[1]);
console.log("Tuple Enrollment Status:", studentTuple[2]);

// Section 6: Object Types
let student = {
  name: "Ken Langgook",
  id: 123456,
  isActive: true
};

console.log("Student Object:", student);
console.log("Student Name:", student.name);

let book = {
  title: "Clean Code",
  author: "Robert C. Martin",
  pages: 464,
  isAvailable: true
};

console.log("Book Object:", book);
console.log("Book Title:", book.title);

let course = {
  courseCode: "APPDEV1",
  courseName: "Application Development 1",
  units: 3,
  instructor: "Prof. Smith"
};

console.log("Course Object:", course);
console.log("Course Instructor:", course.instructor);