// Import avatar photo
import avatarImg from "../assets/avatar.jpg";

const portfolioData = {
  personal: {
    name: "Shubham",
    title: "Full-Stack Developer & Software Engineer",
    taglines: [
      "Full-Stack Developer",
      "React & Node.js Dev",
      "Problem Solver",
    ],
    email: "sh.ubham8969000403@gmail.com",
    phone: "+91 8969000403",
    location: "Lovely Professional University, Punjab",
    bio: "I'm a Computer Science undergraduate passionate about building clean, functional software. I enjoy working across the stack — from crafting responsive UIs to engineering robust backend systems — always looking for new challenges to sharpen my skills.",
    avatar: avatarImg,
    social: {
      github:   "https://github.com/Shubham8969000403",
      linkedin: "https://linkedin.com/in/shubham7637/",
      email:    "mailto:sh.ubham8969000403@gmail.com",
    },
  },

  about: {
    description:
      "I'm a B.Tech Computer Science student at Lovely Professional University with a strong foundation in Java, Python, and full-stack web development. I love building projects that solve real problems — from AI-powered chatbots to event management systems. I believe in writing clean code, continuous learning, and delivering impactful user experiences.",
    highlights: [
      "3 Projects Built",
      "4 Certifications",
      "5★ C++ HackerRank",
      "4★ Java HackerRank",
    ],
    interests: ["Open Source", "UI Design", "Competitive Programming", "Problem Solving"],
  },

  education: [
    {
      degree: "B.Tech — Computer Science & Engineering",
      school: "Lovely Professional University, Punjab",
      year:   "Aug 2023 – Present",
      gpa:    "7.53 CGPA",
      icon:   "🎓",
      desc:   "Pursuing a Bachelor of Technology in CSE. Strong foundation in DSA, DBMS, Operating Systems, and Web Development.",
    },
    {
      degree: "Intermediate (Class XII)",
      school: "Kendriya Vidyalaya, Bihar",
      year:   "Mar 2021 – May 2022",
      gpa:    "81%",
      icon:   "🏛️",
      desc:   "Science stream with strong performance in Mathematics, Physics, and Chemistry.",
    },
    {
      degree: "Matriculation (Class X)",
      school: "Kendriya Vidyalaya, Bihar",
      year:   "Mar 2019 – May 2020",
      gpa:    "87%",
      icon:   "🏫",
      desc:   "Excellent academic record with focus on Science and Mathematics.",
    },
  ],

  skills: [
    {
      category: "Languages",
      items: [
        { name: "Java",   level: 85 },
        { name: "C++",    level: 80 },
        { name: "Python", level: 75 },
        { name: "SQL",    level: 72 },
      ],
    },
    {
      category: "Frontend",
      items: [
        { name: "React",       level: 78 },
        { name: "HTML & CSS",  level: 88 },
        { name: "JavaScript",  level: 82 },
        { name: "Tailwind CSS",level: 75 },
      ],
    },
    {
      category: "Backend",
      items: [
        { name: "Node.js", level: 76 },
        { name: "Express", level: 72 },
        { name: "PHP",     level: 65 },
        { name: "MySQL",   level: 74 },
      ],
    },
    {
      category: "Tools",
      items: [
        { name: "Git & GitHub", level: 85 },
        { name: "VS Code",      level: 90 },
        { name: "MySQL",        level: 74 },
        { name: "Linux",        level: 65 },
      ],
    },
  ],

  projects: [
    {
      id: 1,
      title: "GUI Quiz App",
      desc:  "A Java-based quiz application with multiple-choice questions and a 10-second countdown timer per question. Displays real-time feedback on correct/incorrect answers and a final score summary with visually intuitive layout.",
      tech:  ["Java", "Swing", "AWT"],
      github: "https://github.com/Shubham8969000403/GUI_QuizzApp",
      color:  "#ff3333",
      emoji:  "🧠",
      featured: true,
      date: "Aug 2025",
    },
    {
      id: 2,
      title: "Event Calendar Website",
      desc:  "An event calendar website that lets users select specific dates and receive automated event notifications via email using PHPMailer. Clean interface simplifies event scheduling and prevents missed schedules.",
      tech:  ["HTML", "CSS", "JavaScript", "MySQL", "PHP", "PHPMailer"],
      github: "https://github.com/Shubham8969000403/Calender",
      color:  "#cc2222",
      emoji:  "📅",
      featured: true,
      date: "Apr 2025",
    },
    {
      id: 3,
      title: "Finance Saving Tracker Chatbot",
      desc:  "An AI-powered Finance Saving Tracker Chatbot where users set savings goals and a duration. Automatically calculates daily, monthly, and yearly savings needed to hit the financial target through a conversational interface.",
      tech:  ["JavaScript", "HTML", "CSS", "Tailwind CSS"],
      github: "https://github.com/Shubham8969000403/CHatbot",
      color:  "#10b981",
      emoji:  "💰",
      featured: false,
      date: "Mar 2025",
    },
    {
      id: 4,
      title: "TaskLoop",
      desc:  "A task management application that helps users organize, track, and loop through their daily tasks efficiently with a clean and intuitive interface.",
      tech:  ["JavaScript", "HTML", "CSS"],
      github: "https://github.com/Shubham8969000403/TaskLoop",
      color:  "#8b5cf6",
      emoji:  "✅",
      featured: false,
      date: "2025",
    },
    {
      id: 5,
      title: "Enterprise Resource Planning",
      desc:  "A comprehensive ERP system designed to streamline and integrate core business processes including resource management, workflow automation, and enterprise-level data handling.",
      tech:  ["HTML", "CSS", "JavaScript", "MySQL"],
      github: "https://github.com/Shubham8969000403/Enterprise-Resource-Planning",
      color:  "#f59e0b",
      emoji:  "🏢",
      featured: false,
      date: "2025",
    },
  ],

  certifications: [
    {
      title:  "Java Maestro: Hands-On Training on Developing GUI Applications",
      issuer: "Centre for Professional Enhancement, LPU",
      date:   "Jun–Jul 2025",
      badge:  "☕",
      color:  "#ff3333",
      link:   "/certificatesummer.pdf",
      grade:  "O Grade (90%+)",
    },
    {
      title:  "ChatGPT Made Easy: AI Essentials for Beginners",
      issuer: "Udemy",
      date:   "Aug 2025",
      badge:  "🤖",
      color:  "#a435f0",
      link:   "/chatgpt.pdf",
    },
    {
      title:  "Cloud Computing",
      issuer: "NPTEL · IIT Kharagpur",
      date:   "Jan–Apr 2025",
      badge:  "☁️",
      color:  "#f59e0b",
      link:   "/cloudcomputing.pdf",
    },
    {
      title:  "Introduction to Hardware and Operating Systems",
      issuer: "IBM · Coursera",
      date:   "Sep 2024",
      badge:  "🖥️",
      color:  "#0056d3",
      link:   "/hardwareos.pdf",
    },
    {
      title:  "The Bits and Bytes of Computer Networking",
      issuer: "Google · Coursera",
      date:   "Sep 2024",
      badge:  "🌐",
      color:  "#34a853",
      link:   "/bitsandbytes.pdf",
    },
  ],

  achievements: [
    {
      title: "5-Star Rating in C++ — HackerRank",
      org:   "HackerRank",
      year:  "Nov 2025",
      desc:  "Achieved 5-star rating in C++ on HackerRank, demonstrating strong command over data structures, algorithms, and competitive programming.",
      icon:  "⭐",
      link:  "https://www.hackerrank.com/sh_ubham89690001",
    },
    {
      title: "4-Star Rating in Java — HackerRank",
      org:   "HackerRank",
      year:  "Nov 2025",
      desc:  "Acquired 4-star rating in Java on HackerRank, showcasing proficiency in Java programming including OOP, collections, and problem-solving.",
      icon:  "☕",
      link:  "https://www.hackerrank.com/sh_ubham89690001",
    },
  ],

  experience: [
    {
      role:     "Seeking Internship / Work Opportunity",
      company:  "Open to Opportunities",
      period:   "2025 – Present",
      location: "Remote / India",
      desc:     "Actively seeking internship and entry-level opportunities in Full-Stack Development, Java Development, or Software Engineering. Ready to contribute, learn, and grow in a professional environment.",
      tech:     ["React", "Node.js", "Java", "Python", "MySQL"],
      color:    "#ff3333",
    },
  ],

  hackathons: [
    {
      name:    "Add Hackathon Name Here",
      result:  "🏆 Add Your Result",
      project: "Describe the project you built — what problem it solved, what tech you used, and what you learned.",
      prize:   "Prize / Recognition",
    },
  ],

  publications: [
    {
      title:    "Add Research / Publication Title Here",
      journal:  "Journal / Conference Name, Year",
      authors:  "Shubham et al.",
      abstract: "Add abstract or description of your research work here.",
      link:     "#",
      type:     "Conference Paper",
    },
  ],
};

export default portfolioData;
