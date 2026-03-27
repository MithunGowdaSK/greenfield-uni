export const collegeInfo = {
  name: "Greenfield Institute of Technology",
  shortName: "GIT",
  tagline: "Shaping Tomorrow's Leaders Today",
  location: "Greenfield Campus, Innovation Park, Techno City - 560001",
  phone: "+91 80 1234 5678",
  email: "admissions@git.edu.in",
  established: 1995,
};

export const placementStats = {
  highestPackage: "42 LPA",
  averagePackage: "8.5 LPA",
  placementRate: "94%",
  topRecruiters: ["Google", "Microsoft", "Amazon", "TCS", "Infosys", "Wipro", "Accenture", "Deloitte"],
};

export type Faculty = {
  id: string;
  name: string;
  designation: string;
  qualification: string;
  imageUrl?: string;
};

export type Department = {
  id: string;
  name: string;
  category: "Engineering" | "Management";
  description: string;
  vision: string;
  programs: string[];
  labs: string[];
  faculty: Faculty[];
};

export const departments: Department[] = [
  {
    id: "cse",
    name: "Computer Science Engineering",
    category: "Engineering",
    description: "Fostering innovation in software development, AI, and systems engineering.",
    vision: "To be a center of excellence in computer science education and research, producing globally competent professionals.",
    programs: ["B.Tech in Computer Science", "M.Tech in Artificial Intelligence", "Ph.D. in Computer Science"],
    labs: ["AI & Machine Learning Lab", "Advanced Computing Lab", "Cybersecurity Lab"],
    faculty: [
      { id: "f1", name: "Dr. Alan Turing", designation: "Professor & HOD", qualification: "Ph.D. from MIT" },
      { id: "f2", name: "Dr. Grace Hopper", designation: "Associate Professor", qualification: "Ph.D. from Stanford" },
      { id: "f3", name: "Prof. Linus Torvalds", designation: "Assistant Professor", qualification: "M.Tech from IIT" },
    ],
  },
  {
    id: "ece",
    name: "Electronics & Communication",
    category: "Engineering",
    description: "Bridging the gap between hardware and software through cutting-edge electronics.",
    vision: "To empower students with deep knowledge in electronics and communication systems to meet industry demands.",
    programs: ["B.Tech in ECE", "M.Tech in VLSI Design", "Ph.D. in Electronics"],
    labs: ["VLSI & Embedded Systems Lab", "Communication Networks Lab", "IoT Lab"],
    faculty: [
      { id: "f4", name: "Dr. Claude Shannon", designation: "Professor & HOD", qualification: "Ph.D. from Berkeley" },
      { id: "f5", name: "Dr. Hedy Lamarr", designation: "Associate Professor", qualification: "Ph.D. from Caltech" },
      { id: "f6", name: "Prof. John Bardeen", designation: "Assistant Professor", qualification: "M.Tech from NIT" },
    ],
  },
  {
    id: "me",
    name: "Mechanical Engineering",
    category: "Engineering",
    description: "Designing the future with core principles of mechanics, thermodynamics, and materials.",
    vision: "To create innovative mechanical engineers capable of solving complex global challenges.",
    programs: ["B.Tech in Mechanical Engineering", "M.Tech in Thermal Engineering"],
    labs: ["Robotics & Automation Lab", "Fluid Mechanics Lab", "CAD/CAM Center"],
    faculty: [
      { id: "f7", name: "Dr. Nikola Tesla", designation: "Professor & HOD", qualification: "Ph.D. from ETH Zurich" },
      { id: "f8", name: "Dr. Marie Curie", designation: "Associate Professor", qualification: "Ph.D. from Oxford" },
      { id: "f9", name: "Prof. James Watt", designation: "Assistant Professor", qualification: "M.Tech from BITS" },
    ],
  },
  {
    id: "ce",
    name: "Civil Engineering",
    category: "Engineering",
    description: "Building sustainable infrastructure and smart cities for the future.",
    vision: "To be recognized for excellence in civil engineering education and sustainable development research.",
    programs: ["B.Tech in Civil Engineering", "M.Tech in Structural Engineering"],
    labs: ["Structural Engineering Lab", "Geotech Lab", "Environmental Engineering Lab"],
    faculty: [
      { id: "f10", name: "Dr. Gustave Eiffel", designation: "Professor & HOD", qualification: "Ph.D. from Imperial College" },
      { id: "f11", name: "Dr. Emily Roebling", designation: "Associate Professor", qualification: "Ph.D. from UCL" },
      { id: "f12", name: "Prof. Isambard Brunel", designation: "Assistant Professor", qualification: "M.Tech from IIT Roorkee" },
    ],
  },
  {
    id: "mba",
    name: "MBA (Management)",
    category: "Management",
    description: "Developing strategic thinkers and business leaders for the global market.",
    vision: "To nurture ethical business leaders who drive positive change in global organizations.",
    programs: ["Master of Business Administration", "Executive MBA", "Ph.D. in Management"],
    labs: ["Business Analytics Lab", "Financial Simulation Center"],
    faculty: [
      { id: "f13", name: "Dr. Peter Drucker", designation: "Professor & Dean", qualification: "Ph.D. from Harvard" },
      { id: "f14", name: "Dr. Mary Follett", designation: "Associate Professor", qualification: "Ph.D. from Wharton" },
      { id: "f15", name: "Prof. Philip Kotler", designation: "Assistant Professor", qualification: "MBA from IIM" },
    ],
  },
  {
    id: "it",
    name: "Information Technology",
    category: "Engineering",
    description: "Empowering the digital transformation with advanced IT infrastructure and software.",
    vision: "To produce IT professionals who lead the digital revolution with innovative solutions.",
    programs: ["B.Tech in Information Technology", "M.Tech in Data Science"],
    labs: ["Cloud Computing Lab", "Data Science Center", "Network Security Lab"],
    faculty: [
      { id: "f16", name: "Dr. Tim Berners-Lee", designation: "Professor & HOD", qualification: "Ph.D. from Oxford" },
      { id: "f17", name: "Dr. Ada Lovelace", designation: "Associate Professor", qualification: "Ph.D. from Cambridge" },
      { id: "f18", name: "Prof. Vint Cerf", designation: "Assistant Professor", qualification: "M.Tech from IIIT" },
    ],
  },
];
