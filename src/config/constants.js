export const roles = [
  "Frontend Developer",
  "Backend Developer",
  "Fullstack Developer",
];

export const skillsOptions = [
  "React",
  "Node.js",
  "MongoDB",
  "Express",
  "Git",
  "Docker",
];

export const registrationColumns = ["Name", "Age", "DOB", "Role", "Skills"];

export const registrationInitialValues = {
  name: "",
  age: "",
  dob: "",
  password: "",
  bio: "",
  role: "",
  skills: [],
};


let idCounter = 3;

export const getNextId = () => idCounter++;


