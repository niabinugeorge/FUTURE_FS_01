// Everything you'll want to edit lives here. Replace the placeholder links.

export const profile = {
  name: "Nia",
  email: "niabinugeorge@gmail.com",
  github: "https://github.com/niabinugeorge",
  linkedin: "https://www.linkedin.com/in/nia-binu-george",
  resume: "", // when you have a PDF: put it in /public and set this to "/resume.pdf"
  location: "Chennai, India",
  status: "Exploring ideas. Building things. Staying curious.", // adjust to what you are actually looking for
  intro:
    "I'm Nia Binu George, a CS student at SRM interested in technology, creative problem-solving, and thoughtful design. Always curious to explore new ideas through projects, research, and collaboration",
};

export const navItems = [
  { id: "about", label: "About" },
  { id: "skills", label: "Skills" },
  { id: "projects", label: "Projects" },
  { id: "contact", label: "Contact" },
];

export const facts = [
  { label: "Studying", value: "B.Tech CSE, SRM Institute of Science and Technology" },
  { label: "Current focus", value: "React front ends on top of Java and MySQL back ends" },
  { label: "Looking for", value: "projects, research oppurtunities" },
];

export const projects = [
  {
    number: "01",
    type: "Java · Database",
    title: "Book Management System",
    description:
      "A Java JDBC application for managing book records, checking availability, and running database operations against MySQL.",
    learned:
      "Connecting Java to MySQL with JDBC and keeping database logic separate from the interface.",
    tags: ["Java", "JDBC", "MySQL"],
    symbol: "B.",
    href: "https://github.com/niabinugeorge/book-management-system",
    hrefLabel: "View on GitHub",
  },
  {
    number: "02",
    type: "Java · OOP",
    title: "Student Management System",
    description:
      "A student management application built around object-oriented design and structured data handling.",
    learned:
      "Modelling real records with classes, encapsulation and clear responsibilities.",
    tags: ["Java", "OOP", "Problem Solving"],
    symbol: "S.",
    href: "https://github.com/niabinugeorge/student-management-system",
    hrefLabel: "View on GitHub",
  },
  {
    number: "03",
    type: "Job simulation · Data",
    title: "Data Analytics Simulation",
    description:
      "Deloitte Australia job simulation on Forage: classified data in Excel and presented findings in a Tableau dashboard.",
    learned:
      "Turning raw data into a dashboard a non-technical reader can act on.",
    tags: ["Excel", "Tableau", "Data Analysis"],
    symbol: "D.",
    href: "/deloitte-certificate.pdf", // add a Tableau Public or certificate link if you have one
    hrefLabel: "View certificate",
  },
  {
    number: "04",
    type: "React · Future Interns",
    title: "Portfolio Website",
    description:
      "This site: a responsive React portfolio with dark and light mode, an accessible layout, and a contact form that emails me.",
    learned:
      "Building accessible, responsive UI in React and connecting a form to an email service.",
    tags: ["React", "Vite", "CSS"],
    symbol: "P.",
    href: "https://github.com/niabinugeorge/FUTURE_FS_01",
    hrefLabel: "View on GitHub",
  },
];

export const skillGroups = [
  { heading: "Languages", skills: ["Java", "C", "Python", "JavaScript"] },
  { heading: "Web & database", skills: ["HTML", "CSS", "React", "MySQL"] },
  { heading: "Tools", skills: ["Git", "GitHub", "VS Code", "IntelliJ IDEA"] },
];

// Fill in your real years
export const education = [
    {
    title: "School education",
    place: "ISWK Muscat, Oman",
    period: "2011 - 2025",
    },
  {
    title: "B.Tech, Computer Science and Engineering",
    place: "SRM Institute of Science and Technology",
    period: "2025 – 2029",
  },
  
];