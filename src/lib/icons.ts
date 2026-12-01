import type { IconType } from "react-icons";
import {
  FaBriefcase,
  FaCloud,
  FaCss3Alt,
  FaGitAlt,
  FaGithub,
  FaHtml5,
  FaJava,
  FaJsSquare,
  FaLaptopCode,
  FaLinkedin,
  FaNodeJs,
  FaPhp,
  FaReact,
  FaShieldAlt,
  FaUniversity,
} from "react-icons/fa";
import { FiMail } from "react-icons/fi";
import {
  SiExpo,
  SiExpress,
  SiMysql,
  SiPostgresql,
  SiPostman,
  SiTailwindcss,
  SiTypescript,
  SiVite,
} from "react-icons/si";
import type { SocialKey, TechKey, TimelineIconKey } from "../types/content";

export const techIcons: Record<TechKey, { label: string; Icon: IconType }> = {
  html: { label: "HTML5", Icon: FaHtml5 },
  css: { label: "CSS3", Icon: FaCss3Alt },
  js: { label: "JavaScript", Icon: FaJsSquare },
  react: { label: "React", Icon: FaReact },
  reactNative: { label: "React Native", Icon: FaReact },
  php: { label: "PHP", Icon: FaPhp },
  node: { label: "Node.js", Icon: FaNodeJs },
  express: { label: "Express", Icon: SiExpress },
  postgres: { label: "PostgreSQL", Icon: SiPostgresql },
  mysql: { label: "MySQL", Icon: SiMysql },
  tailwind: { label: "Tailwind CSS", Icon: SiTailwindcss },
  typescript: { label: "TypeScript", Icon: SiTypescript },
  java: { label: "Java", Icon: FaJava },
  vite: { label: "Vite", Icon: SiVite },
  expo: { label: "Expo", Icon: SiExpo },
  git: { label: "Git", Icon: FaGitAlt },
  postman: { label: "Postman", Icon: SiPostman },
};

export const timelineIcons: Record<TimelineIconKey, IconType> = {
  university: FaUniversity,
  shield: FaShieldAlt,
  laptop: FaLaptopCode,
  briefcase: FaBriefcase,
  cloud: FaCloud,
};

export const socialIcons: Record<SocialKey, IconType> = {
  github: FaGithub,
  linkedin: FaLinkedin,
  email: FiMail,
};
