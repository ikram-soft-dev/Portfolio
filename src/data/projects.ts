import type { Project } from "../lib/types"

export const projects: Project[] = [
  {
    id: 1,
    title: "Text to Voice Changer ChatBot",
    description: "An advanced Streamlit-based dictionary app providing word definitions, pronunciations, and text-to-speech with 20+ global voice options.",
    techStack: ["Python", "Flask", "NLP", "Hugging Face", "Transformers"],
    githubUrl: "https://github.com/ikram-soft-dev/Text-to-Voice-Changer",
    demoUrl: "https://text-to-voice-changer-kjqpzwf3wcwmxr4ry6kjxf.streamlit.app/",
    image: "https://placehold.co/600x400?text=Text+to+Voice"
  },
  {
    id: 2,
    title: "Flask Blogging Web Application",
    description: "A modern, secure blogging platform with admin dashboard, rich text editor, and user engagement features like comments and likes.",
    techStack: ["Python", "Flask", "SQLite3", "Bootstrap 5", "SQLAlchemy"],
    githubUrl: "https://github.com/ikram-soft-dev/personal_web_app",
    demoUrl: "https://github.com/ikram-soft-dev/personal_web_app",
    image: "https://placehold.co/600x400?text=Blogging+App"
  },
  {
    id: 3,
    title: "Student Support Chatbot",
    description: "An AI-powered chatbot designed to assist students with academic queries, finding resources, and managing their study schedules effectively.",
    techStack: ["Python", "NLP", "Flask", "JavaScript", "HTML/CSS"],
    githubUrl: "https://github.com/ikram-soft-dev/student_chatbot",
    demoUrl: "https://github.com/ikram-soft-dev/student_chatbot",
    image: "https://placehold.co/600x400?text=Student+Chatbot"
  },
  {
    id: 4,
    title: "EduBot - AI Tutor",
    description: "A Flask-based AI chatbot acting as an intelligent tutor, featuring persistent conversation memory and OpenAI integration for personalized learning support.",
    techStack: ["Python", "Flask", "LangChain", "OpenAI API", "JavaScript"],
    githubUrl: "https://github.com/ikram-soft-dev/EduBot",
    demoUrl: "https://github.com/ikram-soft-dev/EduBot",
    image: "https://placehold.co/600x400?text=EduBot"
  }
]
