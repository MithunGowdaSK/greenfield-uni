export type Subject = {
  code: string;
  name: string;
  credits: number;
  type: "Theory" | "Lab" | "Project";
};

export type Semester = {
  semester: number;
  subjects: Subject[];
};

export type DepartmentSyllabus = {
  id: string;
  name: string;
  degree: string;
  duration: string;
  totalCredits: number;
  semesters: Semester[];
};

export const syllabusData: Record<string, DepartmentSyllabus> = {
  cse: {
    id: "cse",
    name: "Computer Science Engineering",
    degree: "Bachelor of Technology (B.Tech)",
    duration: "4 Years (8 Semesters)",
    totalCredits: 160,
    semesters: [
      {
        semester: 1,
        subjects: [
          { code: "MA101", name: "Engineering Mathematics I", credits: 4, type: "Theory" },
          { code: "PH101", name: "Engineering Physics", credits: 3, type: "Theory" },
          { code: "CS101", name: "Introduction to Programming (C)", credits: 3, type: "Theory" },
          { code: "ME101", name: "Engineering Graphics", credits: 3, type: "Theory" },
          { code: "EN101", name: "English Communication", credits: 2, type: "Theory" },
          { code: "PH191", name: "Physics Lab", credits: 1, type: "Lab" },
          { code: "CS191", name: "Programming Lab", credits: 1, type: "Lab" },
        ],
      },
      {
        semester: 2,
        subjects: [
          { code: "MA102", name: "Engineering Mathematics II", credits: 4, type: "Theory" },
          { code: "CH101", name: "Engineering Chemistry", credits: 3, type: "Theory" },
          { code: "CS102", name: "Data Structures", credits: 3, type: "Theory" },
          { code: "EE101", name: "Basic Electrical Engineering", credits: 3, type: "Theory" },
          { code: "CS192", name: "Data Structures Lab", credits: 1, type: "Lab" },
          { code: "CH191", name: "Chemistry Lab", credits: 1, type: "Lab" },
          { code: "EE191", name: "Electrical Lab", credits: 1, type: "Lab" },
        ],
      },
      {
        semester: 3,
        subjects: [
          { code: "CS201", name: "Object Oriented Programming (Java)", credits: 4, type: "Theory" },
          { code: "CS202", name: "Discrete Mathematics", credits: 3, type: "Theory" },
          { code: "CS203", name: "Computer Organization & Architecture", credits: 3, type: "Theory" },
          { code: "MA201", name: "Probability & Statistics", credits: 3, type: "Theory" },
          { code: "CS291", name: "OOP Lab", credits: 1, type: "Lab" },
          { code: "CS292", name: "System Software Lab", credits: 1, type: "Lab" },
        ],
      },
      {
        semester: 4,
        subjects: [
          { code: "CS301", name: "Operating Systems", credits: 4, type: "Theory" },
          { code: "CS302", name: "Database Management Systems", credits: 4, type: "Theory" },
          { code: "CS303", name: "Design & Analysis of Algorithms", credits: 3, type: "Theory" },
          { code: "CS304", name: "Computer Networks", credits: 3, type: "Theory" },
          { code: "CS391", name: "OS Lab", credits: 1, type: "Lab" },
          { code: "CS392", name: "DBMS Lab", credits: 1, type: "Lab" },
        ],
      },
      {
        semester: 5,
        subjects: [
          { code: "CS401", name: "Artificial Intelligence", credits: 4, type: "Theory" },
          { code: "CS402", name: "Software Engineering", credits: 3, type: "Theory" },
          { code: "CS403", name: "Theory of Computation", credits: 3, type: "Theory" },
          { code: "CS404", name: "Web Technologies", credits: 3, type: "Theory" },
          { code: "CS491", name: "AI Lab", credits: 1, type: "Lab" },
          { code: "CS492", name: "Web Dev Lab", credits: 1, type: "Lab" },
        ],
      },
      {
        semester: 6,
        subjects: [
          { code: "CS501", name: "Machine Learning", credits: 4, type: "Theory" },
          { code: "CS502", name: "Cloud Computing", credits: 3, type: "Theory" },
          { code: "CS503", name: "Cyber Security", credits: 3, type: "Theory" },
          { code: "CS504", name: "Elective I (Data Science / IoT / Blockchain)", credits: 3, type: "Theory" },
          { code: "CS591", name: "ML Lab", credits: 1, type: "Lab" },
          { code: "CS592", name: "Mini Project", credits: 2, type: "Project" },
        ],
      },
      {
        semester: 7,
        subjects: [
          { code: "CS601", name: "Deep Learning", credits: 4, type: "Theory" },
          { code: "CS602", name: "Distributed Systems", credits: 3, type: "Theory" },
          { code: "CS603", name: "Elective II (NLP / Computer Vision / AR-VR)", credits: 3, type: "Theory" },
          { code: "CS691", name: "Project Work Phase I", credits: 4, type: "Project" },
          { code: "CS692", name: "Industrial Training", credits: 2, type: "Project" },
        ],
      },
      {
        semester: 8,
        subjects: [
          { code: "CS701", name: "Elective III (Quantum Computing / Edge AI)", credits: 3, type: "Theory" },
          { code: "CS702", name: "Professional Ethics & IPR", credits: 2, type: "Theory" },
          { code: "CS791", name: "Project Work Phase II", credits: 8, type: "Project" },
          { code: "CS792", name: "Seminar", credits: 2, type: "Project" },
        ],
      },
    ],
  },
  ece: {
    id: "ece",
    name: "Electronics & Communication Engineering",
    degree: "Bachelor of Technology (B.Tech)",
    duration: "4 Years (8 Semesters)",
    totalCredits: 160,
    semesters: [
      {
        semester: 1,
        subjects: [
          { code: "MA101", name: "Engineering Mathematics I", credits: 4, type: "Theory" },
          { code: "PH101", name: "Engineering Physics", credits: 3, type: "Theory" },
          { code: "CS101", name: "Introduction to Programming", credits: 3, type: "Theory" },
          { code: "ME101", name: "Engineering Graphics", credits: 3, type: "Theory" },
          { code: "EN101", name: "English Communication", credits: 2, type: "Theory" },
          { code: "PH191", name: "Physics Lab", credits: 1, type: "Lab" },
          { code: "CS191", name: "Programming Lab", credits: 1, type: "Lab" },
        ],
      },
      {
        semester: 2,
        subjects: [
          { code: "MA102", name: "Engineering Mathematics II", credits: 4, type: "Theory" },
          { code: "EE101", name: "Basic Electrical Engineering", credits: 3, type: "Theory" },
          { code: "EC101", name: "Electronic Devices & Circuits", credits: 3, type: "Theory" },
          { code: "CH101", name: "Engineering Chemistry", credits: 3, type: "Theory" },
          { code: "EC191", name: "Electronic Circuits Lab", credits: 1, type: "Lab" },
          { code: "EE191", name: "Electrical Lab", credits: 1, type: "Lab" },
          { code: "CH191", name: "Chemistry Lab", credits: 1, type: "Lab" },
        ],
      },
      {
        semester: 3,
        subjects: [
          { code: "EC201", name: "Signals & Systems", credits: 4, type: "Theory" },
          { code: "EC202", name: "Analog Circuits", credits: 3, type: "Theory" },
          { code: "EC203", name: "Digital Electronics", credits: 3, type: "Theory" },
          { code: "MA201", name: "Probability & Random Processes", credits: 3, type: "Theory" },
          { code: "EC291", name: "Analog Lab", credits: 1, type: "Lab" },
          { code: "EC292", name: "Digital Electronics Lab", credits: 1, type: "Lab" },
        ],
      },
      {
        semester: 4,
        subjects: [
          { code: "EC301", name: "Communication Theory", credits: 4, type: "Theory" },
          { code: "EC302", name: "VLSI Design", credits: 3, type: "Theory" },
          { code: "EC303", name: "Microprocessors & Microcontrollers", credits: 3, type: "Theory" },
          { code: "EC304", name: "Electromagnetic Theory", credits: 3, type: "Theory" },
          { code: "EC391", name: "Communication Lab", credits: 1, type: "Lab" },
          { code: "EC392", name: "Microprocessor Lab", credits: 1, type: "Lab" },
        ],
      },
      {
        semester: 5,
        subjects: [
          { code: "EC401", name: "Digital Communication", credits: 4, type: "Theory" },
          { code: "EC402", name: "Embedded Systems", credits: 3, type: "Theory" },
          { code: "EC403", name: "Antennas & Wave Propagation", credits: 3, type: "Theory" },
          { code: "EC404", name: "Digital Signal Processing", credits: 3, type: "Theory" },
          { code: "EC491", name: "DSP Lab", credits: 1, type: "Lab" },
          { code: "EC492", name: "Embedded Systems Lab", credits: 1, type: "Lab" },
        ],
      },
      {
        semester: 6,
        subjects: [
          { code: "EC501", name: "Wireless Communication", credits: 4, type: "Theory" },
          { code: "EC502", name: "IoT & Applications", credits: 3, type: "Theory" },
          { code: "EC503", name: "Elective I (MEMS / Photonics)", credits: 3, type: "Theory" },
          { code: "EC504", name: "Optical Fiber Communication", credits: 3, type: "Theory" },
          { code: "EC591", name: "Wireless Lab", credits: 1, type: "Lab" },
          { code: "EC592", name: "Mini Project", credits: 2, type: "Project" },
        ],
      },
      {
        semester: 7,
        subjects: [
          { code: "EC601", name: "5G & Beyond Wireless Networks", credits: 4, type: "Theory" },
          { code: "EC602", name: "RADAR & Satellite Communication", credits: 3, type: "Theory" },
          { code: "EC603", name: "Elective II (Medical Electronics / Robotics)", credits: 3, type: "Theory" },
          { code: "EC691", name: "Project Work Phase I", credits: 4, type: "Project" },
          { code: "EC692", name: "Industrial Training", credits: 2, type: "Project" },
        ],
      },
      {
        semester: 8,
        subjects: [
          { code: "EC701", name: "Elective III (AI for ECE / Quantum Comm)", credits: 3, type: "Theory" },
          { code: "EC702", name: "Professional Ethics & IPR", credits: 2, type: "Theory" },
          { code: "EC791", name: "Project Work Phase II", credits: 8, type: "Project" },
          { code: "EC792", name: "Seminar", credits: 2, type: "Project" },
        ],
      },
    ],
  },
  me: {
    id: "me",
    name: "Mechanical Engineering",
    degree: "Bachelor of Technology (B.Tech)",
    duration: "4 Years (8 Semesters)",
    totalCredits: 160,
    semesters: [
      {
        semester: 1,
        subjects: [
          { code: "MA101", name: "Engineering Mathematics I", credits: 4, type: "Theory" },
          { code: "PH101", name: "Engineering Physics", credits: 3, type: "Theory" },
          { code: "CS101", name: "Introduction to Programming", credits: 3, type: "Theory" },
          { code: "ME101", name: "Engineering Graphics", credits: 3, type: "Theory" },
          { code: "EN101", name: "English Communication", credits: 2, type: "Theory" },
          { code: "PH191", name: "Physics Lab", credits: 1, type: "Lab" },
          { code: "ME191", name: "Engineering Graphics Lab", credits: 1, type: "Lab" },
        ],
      },
      {
        semester: 2,
        subjects: [
          { code: "MA102", name: "Engineering Mathematics II", credits: 4, type: "Theory" },
          { code: "ME102", name: "Engineering Mechanics", credits: 3, type: "Theory" },
          { code: "ME103", name: "Material Science", credits: 3, type: "Theory" },
          { code: "EE101", name: "Basic Electrical Engineering", credits: 3, type: "Theory" },
          { code: "ME192", name: "Workshop Practice", credits: 2, type: "Lab" },
          { code: "EE191", name: "Electrical Lab", credits: 1, type: "Lab" },
        ],
      },
      {
        semester: 3,
        subjects: [
          { code: "ME201", name: "Thermodynamics", credits: 4, type: "Theory" },
          { code: "ME202", name: "Strength of Materials", credits: 4, type: "Theory" },
          { code: "ME203", name: "Manufacturing Processes I", credits: 3, type: "Theory" },
          { code: "MA201", name: "Numerical Methods", credits: 3, type: "Theory" },
          { code: "ME291", name: "Thermodynamics Lab", credits: 1, type: "Lab" },
        ],
      },
      {
        semester: 4,
        subjects: [
          { code: "ME301", name: "Fluid Mechanics", credits: 4, type: "Theory" },
          { code: "ME302", name: "Theory of Machines", credits: 4, type: "Theory" },
          { code: "ME303", name: "Manufacturing Processes II", credits: 3, type: "Theory" },
          { code: "ME304", name: "CAD/CAM", credits: 3, type: "Theory" },
          { code: "ME391", name: "Fluid Mechanics Lab", credits: 1, type: "Lab" },
          { code: "ME392", name: "CAD Lab", credits: 1, type: "Lab" },
        ],
      },
      {
        semester: 5,
        subjects: [
          { code: "ME401", name: "Heat & Mass Transfer", credits: 4, type: "Theory" },
          { code: "ME402", name: "Machine Design I", credits: 3, type: "Theory" },
          { code: "ME403", name: "Dynamics of Machinery", credits: 3, type: "Theory" },
          { code: "ME404", name: "Metrology & Quality Control", credits: 3, type: "Theory" },
          { code: "ME491", name: "Heat Transfer Lab", credits: 1, type: "Lab" },
          { code: "ME492", name: "Metrology Lab", credits: 1, type: "Lab" },
        ],
      },
      {
        semester: 6,
        subjects: [
          { code: "ME501", name: "Automobile Engineering", credits: 3, type: "Theory" },
          { code: "ME502", name: "Industrial Engineering", credits: 3, type: "Theory" },
          { code: "ME503", name: "Robotics & Automation", credits: 3, type: "Theory" },
          { code: "ME504", name: "Elective I (FEA / Tribology)", credits: 3, type: "Theory" },
          { code: "ME591", name: "Robotics Lab", credits: 1, type: "Lab" },
          { code: "ME592", name: "Mini Project", credits: 2, type: "Project" },
        ],
      },
      {
        semester: 7,
        subjects: [
          { code: "ME601", name: "Refrigeration & Air Conditioning", credits: 3, type: "Theory" },
          { code: "ME602", name: "Elective II (Nano Technology / Composites)", credits: 3, type: "Theory" },
          { code: "ME691", name: "Project Work Phase I", credits: 4, type: "Project" },
          { code: "ME692", name: "Industrial Training", credits: 2, type: "Project" },
          { code: "ME693", name: "Seminar", credits: 2, type: "Project" },
        ],
      },
      {
        semester: 8,
        subjects: [
          { code: "ME701", name: "Elective III (3D Printing / EV Technology)", credits: 3, type: "Theory" },
          { code: "ME702", name: "Professional Ethics & IPR", credits: 2, type: "Theory" },
          { code: "ME791", name: "Project Work Phase II", credits: 8, type: "Project" },
          { code: "ME792", name: "Comprehensive Viva", credits: 2, type: "Project" },
        ],
      },
    ],
  },
  ce: {
    id: "ce",
    name: "Civil Engineering",
    degree: "Bachelor of Technology (B.Tech)",
    duration: "4 Years (8 Semesters)",
    totalCredits: 160,
    semesters: [
      {
        semester: 1,
        subjects: [
          { code: "MA101", name: "Engineering Mathematics I", credits: 4, type: "Theory" },
          { code: "PH101", name: "Engineering Physics", credits: 3, type: "Theory" },
          { code: "CS101", name: "Introduction to Programming", credits: 3, type: "Theory" },
          { code: "CE101", name: "Engineering Drawing", credits: 3, type: "Theory" },
          { code: "EN101", name: "English Communication", credits: 2, type: "Theory" },
          { code: "PH191", name: "Physics Lab", credits: 1, type: "Lab" },
          { code: "CE191", name: "Drawing Lab", credits: 1, type: "Lab" },
        ],
      },
      {
        semester: 2,
        subjects: [
          { code: "MA102", name: "Engineering Mathematics II", credits: 4, type: "Theory" },
          { code: "CE102", name: "Building Materials", credits: 3, type: "Theory" },
          { code: "CE103", name: "Surveying I", credits: 3, type: "Theory" },
          { code: "ME101", name: "Engineering Mechanics", credits: 3, type: "Theory" },
          { code: "CE192", name: "Surveying Lab", credits: 1, type: "Lab" },
          { code: "CE193", name: "Materials Testing Lab", credits: 1, type: "Lab" },
        ],
      },
      {
        semester: 3,
        subjects: [
          { code: "CE201", name: "Strength of Materials", credits: 4, type: "Theory" },
          { code: "CE202", name: "Fluid Mechanics", credits: 4, type: "Theory" },
          { code: "CE203", name: "Surveying II", credits: 3, type: "Theory" },
          { code: "CE204", name: "Soil Mechanics", credits: 3, type: "Theory" },
          { code: "CE291", name: "Fluid Mechanics Lab", credits: 1, type: "Lab" },
          { code: "CE292", name: "Soil Testing Lab", credits: 1, type: "Lab" },
        ],
      },
      {
        semester: 4,
        subjects: [
          { code: "CE301", name: "Structural Analysis I", credits: 4, type: "Theory" },
          { code: "CE302", name: "Concrete Technology", credits: 3, type: "Theory" },
          { code: "CE303", name: "Transportation Engineering I", credits: 3, type: "Theory" },
          { code: "CE304", name: "Hydraulics & Hydraulic Machines", credits: 3, type: "Theory" },
          { code: "CE391", name: "Hydraulics Lab", credits: 1, type: "Lab" },
          { code: "CE392", name: "Concrete Lab", credits: 1, type: "Lab" },
        ],
      },
      {
        semester: 5,
        subjects: [
          { code: "CE401", name: "Structural Analysis II", credits: 4, type: "Theory" },
          { code: "CE402", name: "Foundation Engineering", credits: 3, type: "Theory" },
          { code: "CE403", name: "Water Resources Engineering", credits: 3, type: "Theory" },
          { code: "CE404", name: "Environmental Engineering", credits: 3, type: "Theory" },
          { code: "CE491", name: "Environmental Lab", credits: 1, type: "Lab" },
          { code: "CE492", name: "CAD for Civil Lab", credits: 1, type: "Lab" },
        ],
      },
      {
        semester: 6,
        subjects: [
          { code: "CE501", name: "Design of Steel Structures", credits: 4, type: "Theory" },
          { code: "CE502", name: "Design of RCC Structures", credits: 4, type: "Theory" },
          { code: "CE503", name: "Elective I (GIS & Remote Sensing)", credits: 3, type: "Theory" },
          { code: "CE591", name: "Structural Design Lab", credits: 1, type: "Lab" },
          { code: "CE592", name: "Mini Project", credits: 2, type: "Project" },
        ],
      },
      {
        semester: 7,
        subjects: [
          { code: "CE601", name: "Construction Management", credits: 3, type: "Theory" },
          { code: "CE602", name: "Elective II (Smart Cities / Green Buildings)", credits: 3, type: "Theory" },
          { code: "CE691", name: "Project Work Phase I", credits: 4, type: "Project" },
          { code: "CE692", name: "Industrial Training", credits: 2, type: "Project" },
          { code: "CE693", name: "Seminar", credits: 2, type: "Project" },
        ],
      },
      {
        semester: 8,
        subjects: [
          { code: "CE701", name: "Elective III (Earthquake Engg / Infrastructure)", credits: 3, type: "Theory" },
          { code: "CE702", name: "Professional Ethics & IPR", credits: 2, type: "Theory" },
          { code: "CE791", name: "Project Work Phase II", credits: 8, type: "Project" },
          { code: "CE792", name: "Comprehensive Viva", credits: 2, type: "Project" },
        ],
      },
    ],
  },
  mba: {
    id: "mba",
    name: "MBA (Management)",
    degree: "Master of Business Administration (MBA)",
    duration: "2 Years (4 Semesters)",
    totalCredits: 96,
    semesters: [
      {
        semester: 1,
        subjects: [
          { code: "MB101", name: "Management Principles & Practices", credits: 4, type: "Theory" },
          { code: "MB102", name: "Financial Accounting & Analysis", credits: 4, type: "Theory" },
          { code: "MB103", name: "Micro & Macro Economics", credits: 4, type: "Theory" },
          { code: "MB104", name: "Organizational Behaviour", credits: 4, type: "Theory" },
          { code: "MB105", name: "Business Statistics", credits: 4, type: "Theory" },
          { code: "MB191", name: "Business Communication Lab", credits: 2, type: "Lab" },
        ],
      },
      {
        semester: 2,
        subjects: [
          { code: "MB201", name: "Marketing Management", credits: 4, type: "Theory" },
          { code: "MB202", name: "Financial Management", credits: 4, type: "Theory" },
          { code: "MB203", name: "Human Resource Management", credits: 4, type: "Theory" },
          { code: "MB204", name: "Operations Management", credits: 4, type: "Theory" },
          { code: "MB205", name: "Business Research Methods", credits: 4, type: "Theory" },
          { code: "MB291", name: "Business Analytics Lab", credits: 2, type: "Lab" },
        ],
      },
      {
        semester: 3,
        subjects: [
          { code: "MB301", name: "Strategic Management", credits: 4, type: "Theory" },
          { code: "MB302", name: "Elective I: Digital Marketing / Investment Banking", credits: 4, type: "Theory" },
          { code: "MB303", name: "Elective II: Supply Chain / Talent Management", credits: 4, type: "Theory" },
          { code: "MB304", name: "Entrepreneurship & Innovation", credits: 4, type: "Theory" },
          { code: "MB391", name: "Summer Internship Report", credits: 6, type: "Project" },
        ],
      },
      {
        semester: 4,
        subjects: [
          { code: "MB401", name: "International Business", credits: 4, type: "Theory" },
          { code: "MB402", name: "Elective III: FinTech / Brand Management", credits: 4, type: "Theory" },
          { code: "MB403", name: "Business Ethics & CSR", credits: 3, type: "Theory" },
          { code: "MB491", name: "Dissertation / Major Project", credits: 10, type: "Project" },
          { code: "MB492", name: "Comprehensive Viva", credits: 3, type: "Project" },
        ],
      },
    ],
  },
  it: {
    id: "it",
    name: "Information Technology",
    degree: "Bachelor of Technology (B.Tech)",
    duration: "4 Years (8 Semesters)",
    totalCredits: 160,
    semesters: [
      {
        semester: 1,
        subjects: [
          { code: "MA101", name: "Engineering Mathematics I", credits: 4, type: "Theory" },
          { code: "PH101", name: "Engineering Physics", credits: 3, type: "Theory" },
          { code: "IT101", name: "Introduction to IT & Programming", credits: 3, type: "Theory" },
          { code: "ME101", name: "Engineering Graphics", credits: 3, type: "Theory" },
          { code: "EN101", name: "English Communication", credits: 2, type: "Theory" },
          { code: "PH191", name: "Physics Lab", credits: 1, type: "Lab" },
          { code: "IT191", name: "Programming Lab", credits: 1, type: "Lab" },
        ],
      },
      {
        semester: 2,
        subjects: [
          { code: "MA102", name: "Engineering Mathematics II", credits: 4, type: "Theory" },
          { code: "IT102", name: "Data Structures & Algorithms", credits: 4, type: "Theory" },
          { code: "IT103", name: "Digital Logic & Computer Architecture", credits: 3, type: "Theory" },
          { code: "IT104", name: "Basic Electronics", credits: 3, type: "Theory" },
          { code: "IT192", name: "Data Structures Lab", credits: 1, type: "Lab" },
          { code: "IT193", name: "Electronics Lab", credits: 1, type: "Lab" },
        ],
      },
      {
        semester: 3,
        subjects: [
          { code: "IT201", name: "Object Oriented Programming", credits: 4, type: "Theory" },
          { code: "IT202", name: "Database Management Systems", credits: 4, type: "Theory" },
          { code: "IT203", name: "Operating Systems", credits: 3, type: "Theory" },
          { code: "MA201", name: "Probability & Statistics", credits: 3, type: "Theory" },
          { code: "IT291", name: "OOP Lab", credits: 1, type: "Lab" },
          { code: "IT292", name: "DBMS Lab", credits: 1, type: "Lab" },
        ],
      },
      {
        semester: 4,
        subjects: [
          { code: "IT301", name: "Computer Networks", credits: 4, type: "Theory" },
          { code: "IT302", name: "Software Engineering", credits: 3, type: "Theory" },
          { code: "IT303", name: "Web Application Development", credits: 3, type: "Theory" },
          { code: "IT304", name: "Theory of Computation", credits: 3, type: "Theory" },
          { code: "IT391", name: "Networking Lab", credits: 1, type: "Lab" },
          { code: "IT392", name: "Web Dev Lab", credits: 1, type: "Lab" },
        ],
      },
      {
        semester: 5,
        subjects: [
          { code: "IT401", name: "Artificial Intelligence & ML", credits: 4, type: "Theory" },
          { code: "IT402", name: "Cloud Computing & Virtualization", credits: 3, type: "Theory" },
          { code: "IT403", name: "Information Security", credits: 3, type: "Theory" },
          { code: "IT404", name: "Mobile Application Development", credits: 3, type: "Theory" },
          { code: "IT491", name: "AI Lab", credits: 1, type: "Lab" },
          { code: "IT492", name: "Mobile App Lab", credits: 1, type: "Lab" },
        ],
      },
      {
        semester: 6,
        subjects: [
          { code: "IT501", name: "Data Science & Analytics", credits: 4, type: "Theory" },
          { code: "IT502", name: "DevOps & Agile Practices", credits: 3, type: "Theory" },
          { code: "IT503", name: "Elective I (Blockchain / Big Data)", credits: 3, type: "Theory" },
          { code: "IT504", name: "Internet of Things", credits: 3, type: "Theory" },
          { code: "IT591", name: "Data Science Lab", credits: 1, type: "Lab" },
          { code: "IT592", name: "Mini Project", credits: 2, type: "Project" },
        ],
      },
      {
        semester: 7,
        subjects: [
          { code: "IT601", name: "Natural Language Processing", credits: 4, type: "Theory" },
          { code: "IT602", name: "Elective II (Cyber Forensics / AR-VR)", credits: 3, type: "Theory" },
          { code: "IT691", name: "Project Work Phase I", credits: 4, type: "Project" },
          { code: "IT692", name: "Industrial Training", credits: 2, type: "Project" },
          { code: "IT693", name: "Seminar", credits: 2, type: "Project" },
        ],
      },
      {
        semester: 8,
        subjects: [
          { code: "IT701", name: "Elective III (Quantum Computing / AI Ethics)", credits: 3, type: "Theory" },
          { code: "IT702", name: "Professional Ethics & IPR", credits: 2, type: "Theory" },
          { code: "IT791", name: "Project Work Phase II", credits: 8, type: "Project" },
          { code: "IT792", name: "Comprehensive Viva", credits: 2, type: "Project" },
        ],
      },
    ],
  },
};
