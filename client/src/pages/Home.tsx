import { Button } from "@/components/ui/button";
import {
  Mail,
  Github,
  Linkedin,
  ArrowRight,
  Search,
  Heart,
  Send,
} from "lucide-react";
import { useEffect, useState } from "react";
import { useLocation } from "wouter";
// Animated logo URL
const ANIMATED_LOGO = "https://d2xsxph8kpxj0f.cloudfront.net/310519663435137278/9F4zrXfsFqTmwfZivBj4WR/stark_logo_ba634a40.gif";

interface Project {
  id: string;
  title: string;
  description: string;
  technologies: string[];
  github?: string;
  demo?: string;
}

interface ContactInfo {
  email: string;
  github: string;
  linkedin: string;
}

interface Testimonial {
  id: string;
  name: string;
  role: string;
  company: string;
  message: string;
  rating: number;
}

interface BlogPost {
  id: string;
  title: string;
  category: string;
  excerpt: string;
  date: string;
  author: string;
}

export default function Home() {
  const [projects, setProjects] = useState<Project[]>([]);
  const [contactInfo, setContactInfo] = useState<ContactInfo>({
    email: "contact@stark-ai.com",
    github: "github.com/mido685",
    linkedin: "linkedin.com/in/stark-ai",
  });
  const [, setLocation] = useLocation();
  const [blogSearch, setBlogSearch] = useState("");
  const [blogCategory, setBlogCategory] = useState("");
  const [email, setEmail] = useState("");

  const testimonials: Testimonial[] = [
    {
      id: "1",
      name: "Sarah Johnson",
      role: "CTO",
      company: "TechCorp",
      message:
        "STARK AI transformed our customer service with their intelligent chatbot. The NLP implementation was flawless and the results exceeded our expectations.",
      rating: 5,
    },
    {
      id: "2",
      name: "Michael Chen",
      role: "Product Manager",
      company: "DataFlow Inc",
      message:
        "Working with STARK AI was a game-changer. Their expertise in machine learning helped us build a robust automation system that increased efficiency by 300%.",
      rating: 5,
    },
    {
      id: "3",
      name: "Emma Williams",
      role: "Director of Innovation",
      company: "FutureAI Labs",
      message:
        "The custom NLP pipeline they developed for us is production-grade and incredibly efficient. Highly recommend for any serious AI project.",
      rating: 5,
    },
  ];

  const blogPosts: BlogPost[] = [
    {
      id: "1",
      title: "Building Production-Ready NLP Systems",
      category: "NLP",
      excerpt:
        "Learn the best practices for deploying NLP models in production environments with high reliability and performance.",
      date: "2026-03-10",
      author: "STARK AI",
    },
    {
      id: "2",
      title: "Advanced Transformer Architectures",
      category: "AI",
      excerpt:
        "Deep dive into the latest transformer models and how they're revolutionizing natural language understanding.",
      date: "2026-03-08",
      author: "STARK AI",
    },
    {
      id: "3",
      title: "Getting Started with FastAPI",
      category: "Tutorial",
      excerpt:
        "A comprehensive guide to building high-performance APIs with FastAPI and integrating them with AI models.",
      date: "2026-03-05",
      author: "STARK AI",
    },
    {
      id: "4",
      title: "AI Trends in 2026",
      category: "News",
      excerpt:
        "Exploring the most important AI trends and technologies that will shape the industry this year.",
      date: "2026-03-01",
      author: "STARK AI",
    },
  ];

  useEffect(() => {
    // Load projects from localStorage
    const savedProjects = localStorage.getItem("starkAIProjects");
    if (savedProjects) {
      setProjects(JSON.parse(savedProjects));
    } else {
      // Default projects
      setProjects([
        {
          id: "1",
          title: "STARK Medical Assistant",
          description:
            "AI system that extracts medication information using NER, schedules reminders, and sends Telegram alerts.",
          technologies: ["Python", "FastAPI", "NLP", "Named Entity Recognition"],
          github: "https://github.com/mido685/medical-assistant",
          demo: "https://medical-demo.stark-ai.com",
        },
        {
          id: "2",
          title: "Equipment AI Chatbot",
          description:
            "NLP chatbot capable of answering equipment inventory questions using sentence embeddings and intent classification.",
          technologies: ["Python", "Sentence Transformers", "NLP"],
          github: "https://github.com/mido685/equipment-chatbot",
          demo: "https://chatbot-demo.stark-ai.com",
        },
        {
          id: "3",
          title: "Custom NLP Pipeline",
          description:
            "A custom NLP pipeline including tokenizer development, dataset preprocessing, and Named Entity Recognition training.",
          technologies: ["Python", "NLP", "Data Processing"],
          github: "https://github.com/mido685/nlp-pipeline",
          demo: "https://nlp-pipeline-demo.stark-ai.com",
        },
      ]);
    }

    // Load contact info from localStorage
    const savedContact = localStorage.getItem("starkAIContact");
    if (savedContact) {
      setContactInfo(JSON.parse(savedContact));
    }
  }, []);

  const technologies = [
    { name: "Python", icon: "🐍" },
    { name: "Machine Learning", icon: "🤖" },
    { name: "NLP", icon: "💬" },
    { name: "FastAPI", icon: "⚡" },
    { name: "Transformers", icon: "🔄" },
    { name: "Neural Networks", icon: "🧠" },
    { name: "APIs", icon: "🔌" },
    { name: "Databases", icon: "💾" },
  ];

  const filteredBlogPosts = blogPosts.filter((post) => {
    const matchesSearch = post.title
      .toLowerCase()
      .includes(blogSearch.toLowerCase());
    const matchesCategory = !blogCategory || post.category === blogCategory;
    return matchesSearch && matchesCategory;
  });

  const handleNewsletterSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    alert(`Thank you for subscribing with ${email}!`);
    setEmail("");
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-950 via-slate-900 to-slate-950 text-white">
      {/* Navigation */}
      <nav className="fixed top-0 w-full z-50 bg-slate-950/80 backdrop-blur-md border-b border-slate-800">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4 flex justify-between items-center">
          <div className="flex items-center gap-3">
            <img src={ANIMATED_LOGO} alt="STARK AI Logo" className="w-10 h-10" />
            <span className="text-2xl font-bold bg-gradient-to-r from-cyan-400 to-blue-500 bg-clip-text text-transparent">
              STARK AI
            </span>
          </div>
          <div className="hidden md:flex gap-8 items-center">
            <a href="#home" className="hover:text-cyan-400 transition">
              Home
            </a>
            <a href="#about" className="hover:text-cyan-400 transition">
              About
            </a>
            <a href="#projects" className="hover:text-cyan-400 transition">
              Projects
            </a>
            <a href="#tech" className="hover:text-cyan-400 transition">
              Tech
            </a>
            <a href="#architecture" className="hover:text-cyan-400 transition">
              Architecture
            </a>
            <a href="#testimonials" className="hover:text-cyan-400 transition">
              Testimonials
            </a>
            <a href="#blog" className="hover:text-cyan-400 transition">
              Blog
            </a>
            <a href="#contact" className="hover:text-cyan-400 transition">
              Contact
            </a>
            <Button
              variant="outline"
              size="sm"
              onClick={() => setLocation("/admin")}
              className="border-cyan-400 text-cyan-400 hover:bg-cyan-400/10"
            >
              Admin
            </Button>
          </div>
        </div>
      </nav>

      {/* Hero Section */}
      <section
        id="home"
        className="pt-32 pb-20 px-4 sm:px-6 lg:px-8 relative overflow-hidden"
      >
        <div className="absolute inset-0 overflow-hidden">
          <div className="absolute -top-40 -right-40 w-80 h-80 bg-cyan-500/10 rounded-full blur-3xl"></div>
          <div className="absolute -bottom-40 -left-40 w-80 h-80 bg-blue-500/10 rounded-full blur-3xl"></div>
        </div>

        <div className="max-w-4xl mx-auto relative z-10">
          <div className="text-center mb-8">
            <div className="inline-block px-4 py-2 rounded-full bg-cyan-500/10 border border-cyan-400/30 mb-6">
              <span className="text-cyan-400 text-sm font-semibold">
                AVAILABLE FOR PROJECTS
              </span>
            </div>
          </div>

          <h1 className="text-6xl sm:text-7xl font-bold mb-6 leading-tight">
            Building Intelligent
            <br />
            <span className="bg-gradient-to-r from-cyan-400 via-blue-400 to-purple-400 bg-clip-text text-transparent">
              AI Systems
            </span>
          </h1>

          <p className="text-xl text-slate-300 mb-8 max-w-2xl mx-auto leading-relaxed">
            We develop cutting-edge AI assistants, advanced NLP systems, and
            intelligent automation solutions that transform businesses and
            enhance human capabilities through artificial intelligence.
          </p>

          <div className="flex gap-4 justify-center mb-16 flex-wrap">
            <Button
              size="lg"
              className="bg-gradient-to-r from-cyan-500 to-blue-500 hover:from-cyan-600 hover:to-blue-600 text-white border-0"
              onClick={() =>
                document.getElementById("projects")?.scrollIntoView({
                  behavior: "smooth",
                })
              }
            >
              View Projects <ArrowRight className="ml-2" />
            </Button>
            <Button
              size="lg"
              variant="outline"
              className="border-cyan-400 text-cyan-400 hover:bg-cyan-400/10"
              onClick={() =>
                document.getElementById("contact")?.scrollIntoView({
                  behavior: "smooth",
                })
              }
            >
              Get In Touch
            </Button>
          </div>

          {/* Stats */}
          <div className="grid grid-cols-3 gap-8 pt-8 border-t border-slate-800">
            <div className="text-center">
              <div className="text-4xl font-bold text-cyan-400 mb-2">
                {projects.length}+
              </div>
              <div className="text-slate-400">AI Projects</div>
            </div>
            <div className="text-center">
              <div className="text-4xl font-bold text-blue-400 mb-2">
                {technologies.length}+
              </div>
              <div className="text-slate-400">Technologies</div>
            </div>
            <div className="text-center">
              <div className="text-4xl font-bold text-purple-400 mb-2">100%</div>
              <div className="text-slate-400">Dedicated</div>
            </div>
          </div>
        </div>
      </section>

      {/* About Section */}
      <section id="about" className="py-20 px-4 sm:px-6 lg:px-8 bg-slate-900/50">
        <div className="max-w-4xl mx-auto">
          <h2 className="text-4xl font-bold mb-4">
            Intelligent Systems
            <br />
            <span className="text-cyan-400">Built for the Future</span>
          </h2>

          <p className="text-slate-300 text-lg mb-8 leading-relaxed">
            STARK AI specializes in developing intelligent systems that leverage
            the power of artificial intelligence and machine learning. We bridge
            the gap between cutting-edge AI research and real-world applications.
          </p>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {[
              {
                icon: "🧠",
                title: "Artificial Intelligence",
                desc: "Advanced AI models and algorithms built for production.",
              },
              {
                icon: "💬",
                title: "NLP Systems",
                desc: "Understanding and processing human language at scale.",
              },
              {
                icon: "🔧",
                title: "AI Assistants",
                desc: "Intelligent conversational systems for business needs.",
              },
              {
                icon: "⚙️",
                title: "Automation",
                desc: "Smart workflow automation with AI-powered pipelines.",
              },
            ].map((item, i) => (
              <div
                key={i}
                className="p-6 rounded-lg bg-slate-800/50 border border-slate-700 hover:border-cyan-400/50 transition group"
              >
                <div className="text-4xl mb-3">{item.icon}</div>
                <h3 className="font-bold text-lg mb-2 group-hover:text-cyan-400 transition">
                  {item.title}
                </h3>
                <p className="text-slate-400 text-sm">{item.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Projects Section */}
      <section id="projects" className="py-20 px-4 sm:px-6 lg:px-8">
        <div className="max-w-6xl mx-auto">
          <h2 className="text-4xl font-bold mb-4">
            Our <span className="text-cyan-400">Projects</span>
          </h2>
          <p className="text-slate-400 mb-12">
            Real-world AI systems built with precision — from clinical NLP to
            intelligent chatbots and custom pipelines.
          </p>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {projects.map((project) => (
              <div
                key={project.id}
                className="group relative bg-gradient-to-br from-slate-800 to-slate-900 rounded-lg border border-slate-700 p-6 hover:border-cyan-400/50 transition overflow-hidden"
              >
                <div className="absolute inset-0 bg-gradient-to-r from-cyan-500/0 to-blue-500/0 group-hover:from-cyan-500/10 group-hover:to-blue-500/10 transition"></div>

                <div className="relative z-10">
                  <h3 className="text-xl font-bold mb-3 group-hover:text-cyan-400 transition">
                    {project.title}
                  </h3>

                  <p className="text-slate-400 text-sm mb-4 leading-relaxed">
                    {project.description}
                  </p>

                  <div className="flex flex-wrap gap-2 mb-6">
                    {project.technologies.map((tech, i) => (
                      <span
                        key={i}
                        className="px-3 py-1 rounded-full text-xs bg-cyan-500/10 text-cyan-300 border border-cyan-400/30"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>

                  <div className="flex gap-3">
                    {project.github && (
                      <a
                        href={project.github}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="flex-1 py-2 px-4 rounded-lg bg-slate-700 hover:bg-cyan-500/20 text-cyan-400 text-sm font-semibold transition flex items-center justify-center gap-2"
                      >
                        <Github size={16} /> Source
                      </a>
                    )}
                    {project.demo && (
                      <a
                        href={project.demo}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="flex-1 py-2 px-4 rounded-lg bg-gradient-to-r from-cyan-500 to-blue-500 text-white text-sm font-semibold transition hover:from-cyan-600 hover:to-blue-600 flex items-center justify-center gap-2"
                      >
                        🚀 Live Demo
                      </a>
                    )}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Technologies Section */}
      <section id="tech" className="py-20 px-4 sm:px-6 lg:px-8 bg-slate-900/50">
        <div className="max-w-6xl mx-auto">
          <h2 className="text-4xl font-bold mb-4">
            Technologies & <span className="text-cyan-400">Tools</span>
          </h2>
          <p className="text-slate-400 mb-12">
            The tools and frameworks that power our AI solutions.
          </p>

          <div className="grid grid-cols-2 sm:grid-cols-4 gap-6">
            {technologies.map((tech, i) => (
              <div
                key={i}
                className="p-6 rounded-lg bg-slate-800/50 border border-slate-700 hover:border-cyan-400/50 hover:bg-slate-800 transition text-center group"
              >
                <div className="text-4xl mb-3 group-hover:scale-110 transition">
                  {tech.icon}
                </div>
                <p className="font-semibold text-sm group-hover:text-cyan-400 transition">
                  {tech.name}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Architecture Section */}
      <section id="architecture" className="py-20 px-4 sm:px-6 lg:px-8">
        <div className="max-w-6xl mx-auto">
          <h2 className="text-4xl font-bold mb-4">
            AI System <span className="text-cyan-400">Architecture</span>
          </h2>

          <div className="bg-gradient-to-br from-slate-800 to-slate-900 rounded-lg border border-slate-700 p-8 mb-8">
            <div className="flex flex-wrap items-center justify-center gap-4 mb-8">
              {[
                "User",
                "Web Interface",
                "FastAPI Backend",
                "NLP Model",
                "Database",
                "Notification System",
              ].map((item, i) => (
                <div key={i} className="flex items-center gap-4">
                  <div className="px-6 py-3 rounded-lg bg-gradient-to-r from-cyan-500/20 to-blue-500/20 border border-cyan-400/30 font-semibold text-cyan-300">
                    {item}
                  </div>
                  {i < 5 && (
                    <ArrowRight className="text-cyan-400 hidden sm:block" />
                  )}
                </div>
              ))}
            </div>

            <p className="text-slate-300 text-center leading-relaxed">
              Our architecture is designed for scalability, reliability, and
              performance. Each component is optimized to handle complex AI
              operations while maintaining low latency and high throughput.
            </p>
          </div>
        </div>
      </section>

      {/* Testimonials Section */}
      <section id="testimonials" className="py-20 px-4 sm:px-6 lg:px-8 bg-slate-900/50">
        <div className="max-w-6xl mx-auto">
          <h2 className="text-4xl font-bold mb-4">
            What Our <span className="text-cyan-400">Clients Say</span>
          </h2>
          <p className="text-slate-400 mb-12">
            Real feedback from companies we've worked with.
          </p>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {testimonials.map((testimonial) => (
              <div
                key={testimonial.id}
                className="bg-gradient-to-br from-slate-800 to-slate-900 rounded-lg border border-slate-700 p-6 hover:border-cyan-400/50 transition"
              >
                <div className="flex items-center gap-1 mb-4">
                  {[...Array(testimonial.rating)].map((_, i) => (
                    <Heart
                      key={i}
                      size={16}
                      className="fill-cyan-400 text-cyan-400"
                    />
                  ))}
                </div>

                <p className="text-slate-300 mb-6 italic leading-relaxed">
                  "{testimonial.message}"
                </p>

                <div className="border-t border-slate-700 pt-4">
                  <p className="font-semibold text-white">{testimonial.name}</p>
                  <p className="text-sm text-slate-400">
                    {testimonial.role} at {testimonial.company}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Blog Section */}
      <section id="blog" className="py-20 px-4 sm:px-6 lg:px-8">
        <div className="max-w-6xl mx-auto">
          <h2 className="text-4xl font-bold mb-4">
            Latest <span className="text-cyan-400">Articles</span>
          </h2>

          <div className="flex gap-4 mb-12 flex-col sm:flex-row">
            <div className="flex-1 relative">
              <Search className="absolute left-3 top-3 text-slate-400" size={20} />
              <input
                type="text"
                placeholder="Search articles..."
                value={blogSearch}
                onChange={(e) => setBlogSearch(e.target.value)}
                className="w-full pl-10 pr-4 py-3 rounded-lg bg-slate-800/50 border border-slate-700 focus:border-cyan-400 focus:outline-none text-white placeholder-slate-400 transition"
              />
            </div>
            <select
              value={blogCategory}
              onChange={(e) => setBlogCategory(e.target.value)}
              className="px-4 py-3 rounded-lg bg-slate-800/50 border border-slate-700 focus:border-cyan-400 focus:outline-none text-white transition"
            >
              <option value="">All Categories</option>
              <option value="AI">AI</option>
              <option value="NLP">NLP</option>
              <option value="Tutorial">Tutorial</option>
              <option value="News">News</option>
            </select>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {filteredBlogPosts.map((post) => (
              <div
                key={post.id}
                className="bg-gradient-to-br from-slate-800 to-slate-900 rounded-lg border border-slate-700 p-6 hover:border-cyan-400/50 transition group"
              >
                <div className="flex items-center justify-between mb-3">
                  <span className="px-3 py-1 rounded-full text-xs bg-cyan-500/10 text-cyan-300 border border-cyan-400/30">
                    {post.category}
                  </span>
                  <span className="text-xs text-slate-400">{post.date}</span>
                </div>

                <h3 className="text-lg font-bold mb-3 group-hover:text-cyan-400 transition">
                  {post.title}
                </h3>

                <p className="text-slate-400 text-sm mb-4 leading-relaxed">
                  {post.excerpt}
                </p>

                <div className="flex items-center justify-between pt-4 border-t border-slate-700">
                  <span className="text-xs text-slate-400">By {post.author}</span>
                  <button className="text-cyan-400 hover:text-cyan-300 transition">
                    Read More →
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Newsletter Section */}
      <section id="newsletter" className="py-20 px-4 sm:px-6 lg:px-8 bg-slate-900/50">
        <div className="max-w-2xl mx-auto text-center">
          <h2 className="text-4xl font-bold mb-4">
            Stay Updated with <span className="text-cyan-400">STARK AI</span>
          </h2>
          <p className="text-slate-300 mb-8">
            Get the latest insights on AI, NLP, and intelligent systems
            delivered to your inbox.
          </p>

          <form onSubmit={handleNewsletterSubmit} className="flex gap-3 mb-4">
            <input
              type="email"
              placeholder="Enter your email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              required
              className="flex-1 px-4 py-3 rounded-lg bg-slate-800/50 border border-slate-700 focus:border-cyan-400 focus:outline-none text-white placeholder-slate-400 transition"
            />
            <Button className="bg-gradient-to-r from-cyan-500 to-blue-500 hover:from-cyan-600 hover:to-blue-600 text-white border-0">
              <Send size={18} />
            </Button>
          </form>

          <p className="text-xs text-slate-400">
            We respect your privacy. Unsubscribe at any time.
          </p>
        </div>
      </section>

      {/* Contact Section */}
      <section id="contact" className="py-20 px-4 sm:px-6 lg:px-8">
        <div className="max-w-4xl mx-auto">
          <h2 className="text-4xl font-bold mb-4">
            Get In <span className="text-cyan-400">Touch</span>
          </h2>
          <p className="text-slate-400 mb-12">
            Have a project in mind? Reach out and let's discuss how STARK AI
            can help bring your ideas to life.
          </p>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-12">
            <a
              href={`mailto:${contactInfo.email}`}
              className="p-6 rounded-lg bg-slate-800/50 border border-slate-700 hover:border-cyan-400/50 transition group"
            >
              <Mail className="w-8 h-8 text-cyan-400 mb-4 group-hover:scale-110 transition" />
              <p className="text-sm text-slate-400 mb-2">Email</p>
              <p className="font-semibold group-hover:text-cyan-400 transition">
                {contactInfo.email}
              </p>
            </a>

            <a
              href={`https://${contactInfo.github}`}
              target="_blank"
              rel="noopener noreferrer"
              className="p-6 rounded-lg bg-slate-800/50 border border-slate-700 hover:border-cyan-400/50 transition group"
            >
              <Github className="w-8 h-8 text-cyan-400 mb-4 group-hover:scale-110 transition" />
              <p className="text-sm text-slate-400 mb-2">GitHub</p>
              <p className="font-semibold group-hover:text-cyan-400 transition">
                {contactInfo.github}
              </p>
            </a>

            <a
              href={`https://${contactInfo.linkedin}`}
              target="_blank"
              rel="noopener noreferrer"
              className="p-6 rounded-lg bg-slate-800/50 border border-slate-700 hover:border-cyan-400/50 transition group"
            >
              <Linkedin className="w-8 h-8 text-cyan-400 mb-4 group-hover:scale-110 transition" />
              <p className="text-sm text-slate-400 mb-2">LinkedIn</p>
              <p className="font-semibold group-hover:text-cyan-400 transition">
                {contactInfo.linkedin}
              </p>
            </a>
          </div>

          {/* Contact Form */}
          <div className="bg-gradient-to-br from-slate-800 to-slate-900 rounded-lg border border-slate-700 p-8">
            <h3 className="text-2xl font-bold mb-6">Send us a Message</h3>
            <form
              onSubmit={(e) => {
                e.preventDefault();
                alert("Thank you for your message! We will get back to you soon.");
                (e.target as HTMLFormElement).reset();
              }}
              className="space-y-4"
            >
              <input
                type="text"
                placeholder="Your Name"
                className="w-full px-4 py-3 rounded-lg bg-slate-700/50 border border-slate-600 focus:border-cyan-400 focus:outline-none text-white placeholder-slate-400 transition"
                required
              />
              <input
                type="email"
                placeholder="Your Email"
                className="w-full px-4 py-3 rounded-lg bg-slate-700/50 border border-slate-600 focus:border-cyan-400 focus:outline-none text-white placeholder-slate-400 transition"
                required
              />
              <textarea
                placeholder="Your Message"
                rows={5}
                className="w-full px-4 py-3 rounded-lg bg-slate-700/50 border border-slate-600 focus:border-cyan-400 focus:outline-none text-white placeholder-slate-400 transition"
                required
              ></textarea>
              <Button className="w-full bg-gradient-to-r from-cyan-500 to-blue-500 hover:from-cyan-600 hover:to-blue-600 text-white border-0">
                Send Message
              </Button>
            </form>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t border-slate-800 bg-slate-950/50 py-8 px-4 sm:px-6 lg:px-8">
        <div className="max-w-6xl mx-auto text-center text-slate-400 text-sm">
          <p>
            © {new Date().getFullYear()} STARK AI — AI Engineering & Intelligent
            Systems
          </p>
        </div>
      </footer>
    </div>
  );
}
