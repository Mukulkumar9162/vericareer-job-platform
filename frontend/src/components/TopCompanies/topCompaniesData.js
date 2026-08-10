import { FaGoogle, FaMicrosoft, FaAmazon, FaApple } from "react-icons/fa";

const topCompaniesData = {
  badge: "🏆 Trusted Companies",

  title: {
    normal1: "Top",
    gradient: "Hiring Companies",
  },

  description:
    "Join thousands of professionals working at India's most trusted and fastest-growing companies.",

  companies: [
    {
      id: 1,
      logo: FaGoogle,
      name: "Google",
      rating: "4.9",
      location: "Bangalore",
      employees: "1.8L+ Employees",
      jobs: "125 Open Jobs",
      growth: "+18% Hiring",
      recruiter: "12 Recruiters Online",
      verified: true,
      topEmployer: true,
      link: "/companies/google",
    },

    {
      id: 2,
      logo: FaMicrosoft,
      name: "Microsoft",
      rating: "4.8",
      location: "Hyderabad",
      employees: "2.2L+ Employees",
      jobs: "96 Open Jobs",
      growth: "+14% Hiring",
      recruiter: "8 Recruiters Online",
      verified: true,
      topEmployer: true,
      link: "/companies/microsoft",
    },

    {
      id: 3,
      logo: FaAmazon,
      name: "Amazon",
      rating: "4.7",
      location: "Remote",
      employees: "15L+ Employees",
      jobs: "142 Open Jobs",
      growth: "+22% Hiring",
      recruiter: "20 Recruiters Online",
      verified: true,
      topEmployer: false,
      link: "/companies/amazon",
    },

    {
      id: 4,
      logo: FaApple,
      name: "Apple",
      rating: "4.9",
      location: "Mumbai",
      employees: "1.6L+ Employees",
      jobs: "54 Open Jobs",
      growth: "+12% Hiring",
      recruiter: "6 Recruiters Online",
      verified: true,
      topEmployer: true,
      link: "/companies/apple",
    },
  ],
};

export default topCompaniesData;
