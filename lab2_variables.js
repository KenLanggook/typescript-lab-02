// Laboratory Activity 2: TypeScript Variable Types
// Section 1: Primitive Types
var studentName = "Ken Langgook";
var age = 22;
var isEnrolled = true;
var studentId = 123456;
var courseName = "Application Development 1";
console.log("Student Name:", studentName);
console.log("Age:", age);
console.log("Is Enrolled:", isEnrolled);
console.log("Student ID:", studentId);
console.log("Course Name:", courseName);
// Section 2: Null and Undefined
var middleName = null;
var graduationYear;
var emailAddress = "ken@gmail.com";
console.log("Middle Name:", middleName);
console.log("Graduation Year:", graduationYear);
console.log("Email Address:", emailAddress);
// Section 3: Number Operations
var num1 = 25;
var num2 = 17;
var sum = num1 + num2;
var difference = num1 - num2;
var product = num1 * num2;
var quotient = num1 / num2;
console.log("Sum:", sum);
console.log("Difference:", difference);
console.log("Product:", product);
console.log("Quotient:", quotient);
// Section 4: Arrays
var favoriteColors = ["Blue", "Black", "Red"];
var testScores = [85, 90, 78, 92, 88];
var mixedArray = ["Math", 95, "Science", 88];
console.log("Favorite Colors:", favoriteColors);
console.log("Test Scores:", testScores);
console.log("Mixed Array:", mixedArray);
// Section 5: Tuples
var studentTuple = ["Ken", 123456, true];
console.log("Tuple Name:", studentTuple[0]);
console.log("Tuple ID:", studentTuple[1]);
console.log("Tuple Enrollment Status:", studentTuple[2]);
// Section 6: Object Types
var student = {
    name: "Ken Langgook",
    id: 123456,
    isActive: true
};
console.log("Student Object:", student);
console.log("Student Name:", student.name);
var book = {
    title: "Clean Code",
    author: "Robert C. Martin",
    pages: 464,
    isAvailable: true
};
console.log("Book Object:", book);
console.log("Book Title:", book.title);
var course = {
    courseCode: "APPDEV1",
    courseName: "Application Development 1",
    units: 3,
    instructor: "Prof. Smith"
};
console.log("Course Object:", course);
console.log("Course Instructor:", course.instructor);
