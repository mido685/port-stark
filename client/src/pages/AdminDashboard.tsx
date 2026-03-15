import { Button } from "@/components/ui/button";
import {
  Plus,
  Edit2,
  Trash2,
  LogOut,
  Settings,
  BarChart3,
  FileText,
  Mail,
  Download,
  Upload,
  RotateCcw,
  Eye,
  EyeOff,
  X,
} from "lucide-react";
import { useEffect, useState } from "react";
import { useLocation } from "wouter";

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

interface AdminStats {
  totalProjects: number;
  totalTechs: number;
  lastUpdated: string;
}

export default function AdminDashboard() {
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [projects, setProjects] = useState<Project[]>([]);
  const [contactInfo, setContactInfo] = useState<ContactInfo>({
    email: "contact@stark-ai.com",
    github: "github.com/mido685",
    linkedin: "linkedin.com/in/stark-ai",
  });
  const [activeTab, setActiveTab] = useState("projects");
  const [editingProject, setEditingProject] = useState<Project | null>(null);
  const [showProjectForm, setShowProjectForm] = useState(false);
  const [formData, setFormData] = useState<Project>({
    id: "",
    title: "",
    description: "",
    technologies: [],
    github: "",
    demo: "",
  });
  const [stats, setStats] = useState<AdminStats>({
    totalProjects: 0,
    totalTechs: 0,
    lastUpdated: new Date().toLocaleDateString(),
  });
  const [, setLocation] = useLocation();

  const ADMIN_PASSWORD = "stark2024"; // Change this to a secure password

  useEffect(() => {
    // Load projects from localStorage
    const savedProjects = localStorage.getItem("starkAIProjects");
    if (savedProjects) {
      const parsed = JSON.parse(savedProjects);
      setProjects(parsed);
      updateStats(parsed);
    }

    // Load contact info
    const savedContact = localStorage.getItem("starkAIContact");
    if (savedContact) {
      setContactInfo(JSON.parse(savedContact));
    }

    // Check if already authenticated
    const isAuth = localStorage.getItem("starkAIAdminAuth") === "true";
    setIsAuthenticated(isAuth);
  }, []);

  const updateStats = (projectsList: Project[]) => {
    const allTechs = new Set<string>();
    projectsList.forEach((p) => {
      p.technologies.forEach((t) => allTechs.add(t));
    });

    setStats({
      totalProjects: projectsList.length,
      totalTechs: allTechs.size,
      lastUpdated: new Date().toLocaleDateString(),
    });
  };

  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault();
    if (password === ADMIN_PASSWORD) {
      setIsAuthenticated(true);
      localStorage.setItem("starkAIAdminAuth", "true");
      setPassword("");
    } else {
      alert("Invalid password");
    }
  };

  const handleLogout = () => {
    setIsAuthenticated(false);
    localStorage.removeItem("starkAIAdminAuth");
    setLocation("/");
  };

  const handleAddProject = (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.title || !formData.description) {
      alert("Please fill in all required fields");
      return;
    }

    let updatedProjects;
    if (editingProject) {
      updatedProjects = projects.map((p) =>
        p.id === editingProject.id
          ? { ...formData, id: editingProject.id }
          : p
      );
    } else {
      updatedProjects = [
        ...projects,
        { ...formData, id: Date.now().toString() },
      ];
    }

    setProjects(updatedProjects);
    localStorage.setItem("starkAIProjects", JSON.stringify(updatedProjects));
    updateStats(updatedProjects);

    // Reset form
    setFormData({
      id: "",
      title: "",
      description: "",
      technologies: [],
      github: "",
      demo: "",
    });
    setEditingProject(null);
    setShowProjectForm(false);
  };

  const handleEditProject = (project: Project) => {
    setEditingProject(project);
    setFormData(project);
    setShowProjectForm(true);
  };

  const handleDeleteProject = (id: string) => {
    if (confirm("Are you sure you want to delete this project?")) {
      const updatedProjects = projects.filter((p) => p.id !== id);
      setProjects(updatedProjects);
      localStorage.setItem("starkAIProjects", JSON.stringify(updatedProjects));
      updateStats(updatedProjects);
    }
  };

  const handleSaveContact = (e: React.FormEvent) => {
    e.preventDefault();
    localStorage.setItem("starkAIContact", JSON.stringify(contactInfo));
    alert("Contact information saved successfully!");
  };

  const handleExportData = () => {
    const data = {
      projects,
      contactInfo,
      exportDate: new Date().toISOString(),
    };
    const dataStr = JSON.stringify(data, null, 2);
    const dataBlob = new Blob([dataStr], { type: "application/json" });
    const url = URL.createObjectURL(dataBlob);
    const link = document.createElement("a");
    link.href = url;
    link.download = `stark-ai-backup-${Date.now()}.json`;
    link.click();
    URL.revokeObjectURL(url);
  };

  const handleImportData = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    const reader = new FileReader();
    reader.onload = (event) => {
      try {
        const data = JSON.parse(event.target?.result as string);
        if (data.projects && data.contactInfo) {
          setProjects(data.projects);
          setContactInfo(data.contactInfo);
          localStorage.setItem("starkAIProjects", JSON.stringify(data.projects));
          localStorage.setItem(
            "starkAIContact",
            JSON.stringify(data.contactInfo)
          );
          updateStats(data.projects);
          alert("Data imported successfully!");
        }
      } catch (error) {
        alert("Error importing data. Please check the file format.");
      }
    };
    reader.readAsText(file);
  };

  const handleResetData = () => {
    if (
      confirm(
        "Are you sure you want to reset all data to defaults? This cannot be undone."
      )
    ) {
      const defaultProjects = [
        {
          id: "1",
          title: "STARK Medical Assistant",
          description:
            "AI system that extracts medication information using NER, schedules reminders, and sends Telegram alerts.",
          technologies: ["Python", "FastAPI", "NLP", "Named Entity Recognition"],
          github: "https://github.com/stark-ai/medical-assistant",
        },
        {
          id: "2",
          title: "Equipment AI Chatbot",
          description:
            "NLP chatbot capable of answering equipment inventory questions using sentence embeddings and intent classification.",
          technologies: ["Python", "Sentence Transformers", "NLP"],
          github: "https://github.com/stark-ai/equipment-chatbot",
        },
        {
          id: "3",
          title: "Custom NLP Pipeline",
          description:
            "A custom NLP pipeline including tokenizer development, dataset preprocessing, and Named Entity Recognition training.",
          technologies: ["Python", "NLP", "Data Processing"],
          github: "https://github.com/stark-ai/nlp-pipeline",
        },
      ];

      setProjects(defaultProjects);
      localStorage.setItem("starkAIProjects", JSON.stringify(defaultProjects));
      updateStats(defaultProjects);
      alert("Data reset to defaults!");
    }
  };

  if (!isAuthenticated) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-slate-950 via-slate-900 to-slate-950 text-white flex items-center justify-center p-4">
        <div className="w-full max-w-md">
          <div className="bg-gradient-to-br from-slate-800 to-slate-900 rounded-lg border border-slate-700 p-8">
            <h1 className="text-3xl font-bold mb-2 text-center">
              STARK AI
              <br />
              <span className="text-cyan-400">Admin Dashboard</span>
            </h1>
            <p className="text-slate-400 text-center mb-8 text-sm">
              Secure access required
            </p>

            <form onSubmit={handleLogin} className="space-y-4">
              <div>
                <label className="block text-sm font-semibold mb-2">
                  Admin Password
                </label>
                <div className="relative">
                  <input
                    type={showPassword ? "text" : "password"}
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    placeholder="Enter admin password"
                    className="w-full px-4 py-3 rounded-lg bg-slate-700/50 border border-slate-600 focus:border-cyan-400 focus:outline-none text-white placeholder-slate-400 transition"
                    autoFocus
                  />
                  <button
                    type="button"
                    onClick={() => setShowPassword(!showPassword)}
                    className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-400 hover:text-cyan-400 transition"
                  >
                    {showPassword ? <EyeOff size={20} /> : <Eye size={20} />}
                  </button>
                </div>
              </div>

              <Button
                type="submit"
                className="w-full bg-gradient-to-r from-cyan-500 to-blue-500 hover:from-cyan-600 hover:to-blue-600 text-white border-0"
              >
                Login
              </Button>
            </form>

            <div className="mt-6 p-4 rounded-lg bg-slate-800/50 border border-slate-700">
              <p className="text-xs text-slate-400">
                <strong>Demo Password:</strong> stark2024
              </p>
            </div>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-950 via-slate-900 to-slate-950 text-white">
      {/* Header */}
      <header className="border-b border-slate-800 bg-slate-950/80 backdrop-blur-md sticky top-0 z-40">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4 flex justify-between items-center">
          <div>
            <h1 className="text-2xl font-bold bg-gradient-to-r from-cyan-400 to-blue-500 bg-clip-text text-transparent">
              STARK AI Admin
            </h1>
            <p className="text-xs text-slate-400">Dashboard & Management</p>
          </div>
          <Button
            onClick={handleLogout}
            variant="outline"
            className="border-red-400/50 text-red-400 hover:bg-red-400/10"
          >
            <LogOut size={18} className="mr-2" />
            Logout
          </Button>
        </div>
      </header>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Stats */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
          <div className="bg-gradient-to-br from-slate-800 to-slate-900 rounded-lg border border-slate-700 p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-slate-400 text-sm">Total Projects</p>
                <p className="text-3xl font-bold text-cyan-400">
                  {stats.totalProjects}
                </p>
              </div>
              <BarChart3 className="w-8 h-8 text-cyan-400/50" />
            </div>
          </div>

          <div className="bg-gradient-to-br from-slate-800 to-slate-900 rounded-lg border border-slate-700 p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-slate-400 text-sm">Technologies</p>
                <p className="text-3xl font-bold text-blue-400">
                  {stats.totalTechs}
                </p>
              </div>
              <FileText className="w-8 h-8 text-blue-400/50" />
            </div>
          </div>

          <div className="bg-gradient-to-br from-slate-800 to-slate-900 rounded-lg border border-slate-700 p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-slate-400 text-sm">Last Updated</p>
                <p className="text-lg font-bold text-purple-400">
                  {stats.lastUpdated}
                </p>
              </div>
              <Settings className="w-8 h-8 text-purple-400/50" />
            </div>
          </div>
        </div>

        {/* Tabs */}
        <div className="flex gap-2 mb-8 border-b border-slate-800">
          {[
            { id: "projects", label: "Projects", icon: FileText },
            { id: "contact", label: "Contact Info", icon: Mail },
            { id: "data", label: "Data Management", icon: Download },
          ].map((tab) => {
            const Icon = tab.icon;
            return (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id)}
                className={`px-4 py-3 font-semibold flex items-center gap-2 border-b-2 transition ${
                  activeTab === tab.id
                    ? "border-cyan-400 text-cyan-400"
                    : "border-transparent text-slate-400 hover:text-slate-300"
                }`}
              >
                <Icon size={18} />
                {tab.label}
              </button>
            );
          })}
        </div>

        {/* Projects Tab */}
        {activeTab === "projects" && (
          <div className="space-y-6">
            {!showProjectForm ? (
              <Button
                onClick={() => {
                  setShowProjectForm(true);
                  setEditingProject(null);
                  setFormData({
                    id: "",
                    title: "",
                    description: "",
                    technologies: [],
                    github: "",
                    demo: "",
                  });
                }}
                className="bg-gradient-to-r from-cyan-500 to-blue-500 hover:from-cyan-600 hover:to-blue-600 text-white border-0"
              >
                <Plus size={18} className="mr-2" />
                Add New Project
              </Button>
            ) : (
              <div className="bg-gradient-to-br from-slate-800 to-slate-900 rounded-lg border border-slate-700 p-6">
                <div className="flex justify-between items-center mb-6">
                  <h3 className="text-xl font-bold">
                    {editingProject ? "Edit Project" : "Add New Project"}
                  </h3>
                  <button
                    onClick={() => {
                      setShowProjectForm(false);
                      setEditingProject(null);
                    }}
                    className="text-slate-400 hover:text-white transition"
                  >
                    <X size={24} />
                  </button>
                </div>

                <form onSubmit={handleAddProject} className="space-y-4">
                  <input
                    type="text"
                    placeholder="Project Title"
                    value={formData.title}
                    onChange={(e) =>
                      setFormData({ ...formData, title: e.target.value })
                    }
                    className="w-full px-4 py-3 rounded-lg bg-slate-700/50 border border-slate-600 focus:border-cyan-400 focus:outline-none text-white placeholder-slate-400 transition"
                    required
                  />

                  <textarea
                    placeholder="Project Description"
                    value={formData.description}
                    onChange={(e) =>
                      setFormData({ ...formData, description: e.target.value })
                    }
                    rows={4}
                    className="w-full px-4 py-3 rounded-lg bg-slate-700/50 border border-slate-600 focus:border-cyan-400 focus:outline-none text-white placeholder-slate-400 transition"
                    required
                  ></textarea>

                  <input
                    type="text"
                    placeholder="Technologies (comma-separated)"
                    value={formData.technologies.join(", ")}
                    onChange={(e) =>
                      setFormData({
                        ...formData,
                        technologies: e.target.value
                          .split(",")
                          .map((t) => t.trim()),
                      })
                    }
                    className="w-full px-4 py-3 rounded-lg bg-slate-700/50 border border-slate-600 focus:border-cyan-400 focus:outline-none text-white placeholder-slate-400 transition"
                  />

                  <input
                    type="url"
                    placeholder="GitHub URL"
                    value={formData.github || ""}
                    onChange={(e) =>
                      setFormData({ ...formData, github: e.target.value })
                    }
                    className="w-full px-4 py-3 rounded-lg bg-slate-700/50 border border-slate-600 focus:border-cyan-400 focus:outline-none text-white placeholder-slate-400 transition"
                  />

                  <input
                    type="url"
                    placeholder="Live Demo URL"
                    value={formData.demo || ""}
                    onChange={(e) =>
                      setFormData({ ...formData, demo: e.target.value })
                    }
                    className="w-full px-4 py-3 rounded-lg bg-slate-700/50 border border-slate-600 focus:border-cyan-400 focus:outline-none text-white placeholder-slate-400 transition"
                  />

                  <div className="flex gap-3">
                    <Button
                      type="submit"
                      className="flex-1 bg-gradient-to-r from-cyan-500 to-blue-500 hover:from-cyan-600 hover:to-blue-600 text-white border-0"
                    >
                      {editingProject ? "Update Project" : "Add Project"}
                    </Button>
                    <Button
                      type="button"
                      variant="outline"
                      onClick={() => {
                        setShowProjectForm(false);
                        setEditingProject(null);
                      }}
                      className="flex-1"
                    >
                      Cancel
                    </Button>
                  </div>
                </form>
              </div>
            )}

            {/* Projects List */}
            <div className="space-y-4">
              {projects.length === 0 ? (
                <div className="text-center py-12 text-slate-400">
                  No projects yet. Add your first project to get started!
                </div>
              ) : (
                projects.map((project) => (
                  <div
                    key={project.id}
                    className="bg-gradient-to-br from-slate-800 to-slate-900 rounded-lg border border-slate-700 p-6 hover:border-cyan-400/50 transition"
                  >
                    <div className="flex justify-between items-start mb-4">
                      <div className="flex-1">
                        <h3 className="text-lg font-bold mb-2">
                          {project.title}
                        </h3>
                        <p className="text-slate-400 text-sm mb-3">
                          {project.description}
                        </p>
                        <div className="flex flex-wrap gap-2">
                          {project.technologies.map((tech, i) => (
                            <span
                              key={i}
                              className="px-2 py-1 rounded text-xs bg-cyan-500/10 text-cyan-300 border border-cyan-400/30"
                            >
                              {tech}
                            </span>
                          ))}
                        </div>
                      </div>
                      <div className="flex gap-2 ml-4">
                        <button
                          onClick={() => handleEditProject(project)}
                          className="p-2 rounded-lg bg-slate-700 hover:bg-blue-500/20 text-blue-400 transition"
                        >
                          <Edit2 size={18} />
                        </button>
                        <button
                          onClick={() => handleDeleteProject(project.id)}
                          className="p-2 rounded-lg bg-slate-700 hover:bg-red-500/20 text-red-400 transition"
                        >
                          <Trash2 size={18} />
                        </button>
                      </div>
                    </div>
                  </div>
                ))
              )}
            </div>
          </div>
        )}

        {/* Contact Tab */}
        {activeTab === "contact" && (
          <div className="bg-gradient-to-br from-slate-800 to-slate-900 rounded-lg border border-slate-700 p-6">
            <form onSubmit={handleSaveContact} className="space-y-4">
              <div>
                <label className="block text-sm font-semibold mb-2">
                  Email
                </label>
                <input
                  type="email"
                  value={contactInfo.email}
                  onChange={(e) =>
                    setContactInfo({ ...contactInfo, email: e.target.value })
                  }
                  className="w-full px-4 py-3 rounded-lg bg-slate-700/50 border border-slate-600 focus:border-cyan-400 focus:outline-none text-white placeholder-slate-400 transition"
                />
              </div>

              <div>
                <label className="block text-sm font-semibold mb-2">
                  GitHub URL
                </label>
                <input
                  type="text"
                  value={contactInfo.github}
                  onChange={(e) =>
                    setContactInfo({ ...contactInfo, github: e.target.value })
                  }
                  className="w-full px-4 py-3 rounded-lg bg-slate-700/50 border border-slate-600 focus:border-cyan-400 focus:outline-none text-white placeholder-slate-400 transition"
                />
              </div>

              <div>
                <label className="block text-sm font-semibold mb-2">
                  LinkedIn URL
                </label>
                <input
                  type="text"
                  value={contactInfo.linkedin}
                  onChange={(e) =>
                    setContactInfo({
                      ...contactInfo,
                      linkedin: e.target.value,
                    })
                  }
                  className="w-full px-4 py-3 rounded-lg bg-slate-700/50 border border-slate-600 focus:border-cyan-400 focus:outline-none text-white placeholder-slate-400 transition"
                />
              </div>

              <Button
                type="submit"
                className="w-full bg-gradient-to-r from-cyan-500 to-blue-500 hover:from-cyan-600 hover:to-blue-600 text-white border-0"
              >
                Save Contact Information
              </Button>
            </form>
          </div>
        )}

        {/* Data Management Tab */}
        {activeTab === "data" && (
          <div className="space-y-6">
            <div className="bg-gradient-to-br from-slate-800 to-slate-900 rounded-lg border border-slate-700 p-6">
              <h3 className="text-lg font-bold mb-4">Backup & Restore</h3>
              <div className="space-y-3">
                <Button
                  onClick={handleExportData}
                  className="w-full bg-gradient-to-r from-green-500 to-emerald-500 hover:from-green-600 hover:to-emerald-600 text-white border-0 justify-center"
                >
                  <Download size={18} className="mr-2" />
                  Export Data (JSON)
                </Button>

                <div className="relative">
                  <input
                    type="file"
                    accept=".json"
                    onChange={handleImportData}
                    className="hidden"
                    id="importFile"
                  />
                  <label htmlFor="importFile" className="block">
                    <button
                      className="w-full px-4 py-2 rounded-md bg-gradient-to-r from-blue-500 to-cyan-500 hover:from-blue-600 hover:to-cyan-600 text-white border-0 justify-center cursor-pointer flex items-center gap-2"
                    >
                      <Upload size={18} />
                      Import Data (JSON)
                    </button>
                  </label>
                </div>
              </div>
            </div>

            <div className="bg-gradient-to-br from-slate-800 to-slate-900 rounded-lg border border-red-700/50 p-6">
              <h3 className="text-lg font-bold mb-2 text-red-400">
                Danger Zone
              </h3>
              <p className="text-slate-400 text-sm mb-4">
                Reset all data to default projects. This action cannot be
                undone.
              </p>
              <Button
                onClick={handleResetData}
                className="w-full bg-gradient-to-r from-red-600 to-red-700 hover:from-red-700 hover:to-red-800 text-white border-0 justify-center"
              >
                <RotateCcw size={18} className="mr-2" />
                Reset to Default
              </Button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
