import heroImage from "../../assets/hero.svg";

import {
  FaArrowRight,
  FaCheckCircle,
  FaBriefcase,
  FaBuilding,
  FaUsers,
} from "react-icons/fa";

const heroData = {
  badge: "🚀 India's Trusted Job Platform",

  title: {
    normal1: "Find Your",
    gradient: "Dream Job",
    normal2: "With Trusted Companies",
  },

  description:
    "Discover verified companies, explore premium opportunities, and build your career with confidence. Join thousands of professionals already growing with VeriCareer.",

  primaryButton: {
    text: "Explore Jobs",
    link: "/jobs",
    icon: FaArrowRight,
  },

  secondaryButton: {
    text: "Post a Job",
    link: "/companies",
  },

  features: [
    {
      icon: FaCheckCircle,
      title: "Verified Companies",
    },

    {
      icon: FaCheckCircle,
      title: "Fast Hiring",
    },

    {
      icon: FaCheckCircle,
      title: "Secure Recruitment",
    },
  ],

  stats: [
    {
      icon: FaBriefcase,
      value: "50K+",
      label: "Active Jobs",
    },

    {
      icon: FaBuilding,
      value: "10K+",
      label: "Companies",
    },

    {
      icon: FaUsers,
      value: "1M+",
      label: "Professionals",
    },
  ],

  floatingCards: [
    {
      title: "Google Hiring",
      top: "15%",
      left: "-8%",
    },

    {
      title: "₹18 LPA Package",
      bottom: "22%",
      right: "-8%",
    },

    {
      title: "95% Success Rate",
      bottom: "-3%",
      left: "18%",
    },
  ],

  dashboard: {
    title: "Hiring Success",
    subtitle: "Live Recruitment",
    percentage: "95%",
    status: "Placement Success",
  },

  image: heroImage,
};

export default heroData;
