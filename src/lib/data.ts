// Sample data only. Replaced by the database in a later step.
export const student = { name: "Adaeze Okafor", first: "Adaeze", matric: "OAK/2022/0417", programme: "BSc Computer Science", level: 400 };

export const courses = [
  { code: "CSC 401", title: "Software Engineering", units: 3 },
  { code: "CSC 403", title: "Computer and Network Security", units: 3 },
  { code: "CSC 405", title: "Artificial Intelligence", units: 3 },
  { code: "CSC 407", title: "Human-Computer Interaction", units: 2 },
  { code: "CSC 409", title: "Distributed Systems", units: 3 },
  { code: "CSC 411", title: "Data Warehousing", units: 2 },
  { code: "GST 401", title: "Entrepreneurship Studies", units: 2 },
  { code: "CSC 499", title: "Final Year Project", units: 6 },
];

export const results = [
  { code: "CSC 301", title: "Operating Systems", units: 3, score: 72, grade: "A" },
  { code: "CSC 303", title: "Database Systems", units: 3, score: 68, grade: "B" },
  { code: "CSC 305", title: "Algorithms", units: 3, score: 64, grade: "B" },
  { code: "CSC 307", title: "Compiler Construction", units: 2, score: 57, grade: "C" },
  { code: "MTH 301", title: "Numerical Methods", units: 2, score: 75, grade: "A" },
];

export const fees = [
  { item: "Tuition, 2026/2027", amount: 420000, paid: 420000 },
  { item: "Laboratory levy", amount: 35000, paid: 0 },
  { item: "Library and ICT", amount: 25000, paid: 25000 },
];

export const naira = (n: number) => "₦" + n.toLocaleString("en-NG");
