"use client"

import { useState, useEffect } from "react"
import {
  ChevronDown,
  Download,
  Mail,
  Github,
  Linkedin,
  Twitter,
  ExternalLink,
  Calendar,
  MapPin,
  Menu,
  X,
  Sun,
  Moon,
  Code,
  Database,
  Server,
  Smartphone,
  Award,
  Users,
  Coffee,
  Zap,
  CheckCircle,
  Briefcase,
  User,
} from "lucide-react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Progress } from "@/components/ui/progress"
import { useTheme } from "next-themes"
import ContactForm from "@/components/contact-form"
import { personalDetails } from "@/lib/personalDetails"

export default function Portfolio() {
  const [activeSection, setActiveSection] = useState("home")
  const [isMenuOpen, setIsMenuOpen] = useState(false)
  const [mounted, setMounted] = useState(false)
  const { theme, setTheme } = useTheme()

  useEffect(() => {
    setMounted(true)

    console.log("[v0] Personal details loaded:", personalDetails)
    console.log("[v0] Environment variables check:", {
      name: process.env.PUBLIC_NAME,
      email: process.env.PUBLIC_EMAIL,
      phone: process.env.PUBLIC_PHONE,
      location: process.env.PUBLIC_LOCATION,
      github: process.env.PUBLIC_GITHUB,
      linkedin: process.env.PUBLIC_LINKEDIN,
      twitter: process.env.PUBLIC_TWITTER,
    })

    const handleScroll = () => {
      const sections = ["home", "about", "skills", "projects", "experience", "contact"]
      const scrollPosition = window.scrollY + 100

      for (const section of sections) {
        const element = document.getElementById(section)
        if (element) {
          const offsetTop = element.offsetTop
          const offsetHeight = element.offsetHeight

          if (scrollPosition >= offsetTop && scrollPosition < offsetTop + offsetHeight) {
            setActiveSection(section)
            break
          }
        }
      }
    }

    window.addEventListener("scroll", handleScroll)
    return () => window.removeEventListener("scroll", handleScroll)
  }, [])

  const scrollToSection = (sectionId: string) => {
    const element = document.getElementById(sectionId)
    if (element) {
      element.scrollIntoView({ behavior: "smooth" })
    }
    setIsMenuOpen(false)
  }

  const skills = {
    Frontend: {
      icon: <Code className="h-6 w-6" />,
      skills: [
        { name: "Angular", level: 90 },
        { name: "JavaScript", level: 92 },
        { name: "TypeScript", level: 85 },
        { name: "HTML5/CSS3", level: 88 },
        { name: "Bootstrap", level: 80 },
      ],
    },
    Backend: {
      icon: <Server className="h-6 w-6" />,
      skills: [
        { name: "Node.js", level: 88 },
        { name: "Express.js", level: 85 },
        { name: "REST APIs", level: 90 },
        { name: "GraphQL", level: 75 },
        { name: "Java", level: 70 },
        { name: "Spring Boot", level: 65 },
      ],
    },
    Database: {
      icon: <Database className="h-6 w-6" />,
      skills: [
        { name: "MongoDB", level: 88 },
        { name: "Redis", level: 80 },
        { name: "ElasticSearch", level: 75 },
        { name: "SQL", level: 70 },
      ],
    },
    "Cloud & Tools": {
      icon: <Smartphone className="h-6 w-6" />,
      skills: [
        { name: "AWS S3", level: 85 },
        { name: "AWS Lambda", level: 80 },
        { name: "Git/GitHub", level: 90 },
        { name: "JIRA", level: 85 },
        { name: "Postman", level: 88 },
        { name: "PM2", level: 82 },
      ],
    },
  }

  const projects = [
    {
      name: "BatchSkipTracing",
      description:
        "A powerful SaaS product that combines property and homeowner data to provide actionable insights for real estate businesses. Features real-time data updates, file processing, and comprehensive contact enrichment.",
      techStack: ["Angular", "Node.js", "Socket.io", "ElasticSearch", "AWS S3", "Redis", "Bull", "OAuth", "Stripe"],
      liveDemo: "#",
      github: "#",
      image: "/real-estate-dashboard.png",
      stats: { users: "Active", processing: "Real-time", integrations: "Multiple" },
      featured: true,
    },
    {
      name: "CRM Enrichment with Podio Integration",
      description:
        "Automated real estate data enrichment system that integrates with Podio platform. Features OAuth authentication, automatic token refresh, and real-time property insights synchronization.",
      techStack: ["Angular", "Node.js", "Socket.io", "AWS S3", "Redis", "Bull", "OAuth", "AWS Lambda"],
      liveDemo: "#",
      github: "#",
      image: "/crm-integration-dashboard.png",
      stats: { sync: "Real-time", automation: "Daily", accuracy: "High" },
      featured: true,
    },
  ]

  const experiences = [
    {
      company: "La Net Team Software Solution Pvt Ltd.",
      role: "Full Stack Developer",
      period: "January 2023 – Present",
      location: "Surat, India",
      type: "Full-time",
      responsibilities: [
        "Developed dynamic web applications using MongoDB, Express.js, Angular, and Node.js (MEAN Stack)",
        "Designed responsive front-end interfaces with Angular, improving user experience across devices",
        "Integrated RESTful APIs and optimized back-end services with Node.js for better performance",
        "Collaborated with business analysts to gather and understand user requirements effectively",
        "Conducted unit testing and debugging to ensure application reliability and scalability",
        "Contributed to the full software development lifecycle from design to deployment",
      ],
      achievements: [
        "Successfully delivered BatchSkipTracing SaaS platform serving real estate businesses",
        "Implemented real-time data processing with Socket.IO and Redis",
        "Migrated tax calculation system from Avalara to Stripe Tax improving accuracy",
      ],
    },
  ]

  const stats = [
    { label: "Years Experience", value: "2+", icon: <Calendar className="h-6 w-6" /> },
    { label: "Projects Completed", value: "10+", icon: <CheckCircle className="h-6 w-6" /> },
    { label: "Technologies", value: "15+", icon: <Code className="h-6 w-6" /> },
    { label: "Happy Clients", value: "5+", icon: <Users className="h-6 w-6" /> },
  ]

  if (!mounted) {
    return null
  }

  return (
    <div className="min-h-screen bg-background text-foreground">
      {/* Navigation */}
      <nav className="fixed top-0 left-0 right-0 z-50 bg-background/95 backdrop-blur-md border-b border-border/50">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-16">
            <div className="font-bold text-xl bg-gradient-to-r from-primary to-secondary bg-clip-text text-transparent">
              Shubham.dev
            </div>

            {/* Desktop Navigation */}
            <div className="hidden md:flex items-center space-x-8">
              {["Home", "About", "Skills", "Projects", "Experience", "Contact"].map((item) => (
                <button
                  key={item}
                  onClick={() => scrollToSection(item.toLowerCase())}
                  className={`text-sm font-medium transition-all duration-300 hover:text-primary relative ${
                    activeSection === item.toLowerCase() ? "text-primary" : "text-muted-foreground"
                  }`}
                >
                  {item}
                  {activeSection === item.toLowerCase() && (
                    <div className="absolute -bottom-1 left-0 right-0 h-0.5 bg-gradient-to-r from-primary to-secondary rounded-full" />
                  )}
                </button>
              ))}
              <Button
                variant="ghost"
                size="icon"
                onClick={() => setTheme(theme === "dark" ? "light" : "dark")}
                className="hover:bg-primary/10"
              >
                {theme === "dark" ? <Sun className="h-4 w-4" /> : <Moon className="h-4 w-4" />}
              </Button>
            </div>

            {/* Mobile Navigation */}
            <div className="md:hidden flex items-center space-x-2">
              <Button
                variant="ghost"
                size="icon"
                onClick={() => setTheme(theme === "dark" ? "light" : "dark")}
                className="hover:bg-primary/10"
              >
                {theme === "dark" ? <Sun className="h-4 w-4" /> : <Moon className="h-4 w-4" />}
              </Button>
              <Button variant="ghost" size="icon" onClick={() => setIsMenuOpen(!isMenuOpen)}>
                {isMenuOpen ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
              </Button>
            </div>
          </div>

          {/* Mobile Menu */}
          {isMenuOpen && (
            <div className="md:hidden py-4 border-t border-border/50 bg-background/95 backdrop-blur-md">
              {["Home", "About", "Skills", "Projects", "Experience", "Contact"].map((item) => (
                <button
                  key={item}
                  onClick={() => scrollToSection(item.toLowerCase())}
                  className="block w-full text-left py-3 px-2 text-sm font-medium text-muted-foreground hover:text-primary transition-colors"
                >
                  {item}
                </button>
              ))}
            </div>
          )}
        </div>
      </nav>

      {/* Hero Section */}
      <section id="home" className="min-h-screen flex items-center justify-center relative overflow-hidden pt-16">
        {/* Animated Background */}
        <div className="absolute inset-0">
          <div className="absolute inset-0 bg-gradient-to-br from-primary/20 via-background to-secondary/20" />
          <div className="absolute top-1/4 left-1/4 w-72 h-72 bg-primary/30 rounded-full mix-blend-multiply filter blur-xl opacity-70 animate-pulse" />
          <div className="absolute top-1/3 right-1/4 w-72 h-72 bg-secondary/30 rounded-full mix-blend-multiply filter blur-xl opacity-70 animate-pulse delay-1000" />
          <div className="absolute bottom-1/4 left-1/3 w-72 h-72 bg-primary/20 rounded-full mix-blend-multiply filter blur-xl opacity-70 animate-pulse delay-2000" />
        </div>

        <div className="container mx-auto px-4 sm:px-6 lg:px-8 text-center relative z-10">
          <div className="max-w-5xl mx-auto">
            {/* Profile Image */}
            <div className="mb-8 mt-8">
              <div className="w-32 h-32 mx-auto rounded-full bg-gradient-to-br from-primary to-secondary p-1 relative z-30">
                <div className="w-full h-full rounded-full bg-background flex items-center justify-center relative z-30">
                  <span className="text-4xl font-bold bg-gradient-to-r from-primary to-secondary bg-clip-text text-transparent">
                    SP
                  </span>
                </div>
              </div>
            </div>

            <div className="mb-6">
              <Badge variant="outline" className="mb-4 px-4 py-2 text-sm">
                <Zap className="mr-2 h-4 w-4" />
                Available for new opportunities
              </Badge>
            </div>

            <h1 className="text-5xl sm:text-7xl lg:text-8xl font-bold mb-6 bg-gradient-to-r from-primary via-secondary to-primary bg-clip-text text-transparent leading-tight">
              {personalDetails.name}
            </h1>
            <h2 className="text-2xl sm:text-4xl lg:text-5xl font-semibold mb-6 text-muted-foreground">
              Full Stack Developer | MEAN Stack Developer
            </h2>
            <p className="text-lg sm:text-xl mb-8 text-muted-foreground max-w-3xl mx-auto leading-relaxed">
              Experienced Full Stack Developer with <span className="text-primary font-semibold">2 years</span> in
              building and deploying efficient, scalable web applications. Proficient in JavaScript, Angular, Node.js,
              MongoDB, and cloud platforms like AWS.
            </p>

            {/* Stats */}
            <div className="grid grid-cols-2 md:grid-cols-4 gap-6 mb-12 max-w-2xl mx-auto">
              {stats.map((stat, index) => (
                <div key={index} className="text-center">
                  <div className="flex justify-center mb-2 text-primary">{stat.icon}</div>
                  <div className="text-2xl font-bold text-foreground">{stat.value}</div>
                  <div className="text-sm text-muted-foreground">{stat.label}</div>
                </div>
              ))}
            </div>

            <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
              <Button
                size="lg"
                className="w-full sm:w-auto bg-gradient-to-r from-primary to-secondary hover:from-primary/90 hover:to-secondary/90"
                onClick={() => {
                  const link = document.createElement("a")
                  link.href = "/Shubham-Pareta-Resume.pdf"
                  link.download = "Shubham-Pareta-Resume.pdf"
                  document.body.appendChild(link)
                  link.click()
                  document.body.removeChild(link)
                }}
              >
                <Download className="mr-2 h-5 w-5" />
                Download Resume
              </Button>
              <Button
                variant="outline"
                size="lg"
                className="w-full sm:w-auto border-primary/50 hover:bg-primary/10 bg-transparent"
                onClick={() => scrollToSection("contact")}
              >
                <Mail className="mr-2 h-5 w-5" />
                Let's Talk
              </Button>
            </div>

            {/* Social Links */}
            <div className="flex justify-center space-x-6 mt-8">
              <Button variant="ghost" size="icon" className="hover:text-primary hover:bg-primary/10" asChild>
                <a href={personalDetails.github} target="_blank" rel="noopener noreferrer">
                  <Github className="h-5 w-5" />
                </a>
              </Button>
              <Button variant="ghost" size="icon" className="hover:text-primary hover:bg-primary/10" asChild>
                <a href={personalDetails.linkedin} target="_blank" rel="noopener noreferrer">
                  <Linkedin className="h-5 w-5" />
                </a>
              </Button>
              <Button variant="ghost" size="icon" className="hover:text-primary hover:bg-primary/10">
                <Twitter className="h-5 w-5" />
              </Button>
            </div>
          </div>
        </div>

        <div className="absolute bottom-8 left-1/2 transform -translate-x-1/2 animate-bounce">
          <ChevronDown className="h-6 w-6 text-muted-foreground" />
        </div>
      </section>

      {/* About Section */}
      <section id="about" className="py-24 bg-muted/30">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-6xl mx-auto">
            <div className="text-center mb-16">
              <Badge variant="outline" className="mb-4">
                <User className="mr-2 h-4 w-4" />
                About Me
              </Badge>
              <h2 className="text-4xl sm:text-5xl font-bold mb-6">
                Passionate About{" "}
                <span className="bg-gradient-to-r from-primary to-secondary bg-clip-text text-transparent">
                  Development
                </span>
              </h2>
              <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
                I believe in the power of technology to solve real-world problems and create meaningful experiences.
              </p>
            </div>

            <div className="grid lg:grid-cols-2 gap-16 items-center">
              <div className="space-y-8">
                <div className="space-y-6">
                  <p className="text-lg text-muted-foreground leading-relaxed">
                    Hello! I'm Shubham, a passionate Full Stack Developer with nearly{" "}
                    <span className="text-primary font-semibold">2 years</span> of experience creating efficient and
                    scalable web applications. My journey in web development started with curiosity and has evolved into
                    expertise in the MEAN stack.
                  </p>
                  <p className="text-lg text-muted-foreground leading-relaxed">
                    I specialize in JavaScript, Angular, Node.js, and MongoDB, with extensive experience in cloud
                    platforms like AWS. I believe in writing clean, maintainable code and staying up-to-date with the
                    latest industry trends and best practices.
                  </p>
                  <p className="text-lg text-muted-foreground leading-relaxed">
                    Currently working at La Net Team Software Solution, I focus on delivering high-quality solutions
                    efficiently, with strong problem-solving abilities and a keen focus on performance optimization and
                    user experience.
                  </p>
                </div>

                <div className="grid grid-cols-2 gap-6">
                  <div className="space-y-2">
                    <h4 className="font-semibold text-foreground">Specialties</h4>
                    <div className="flex flex-wrap gap-2">
                      <Badge variant="secondary">MEAN Stack</Badge>
                      <Badge variant="secondary">REST APIs</Badge>
                      <Badge variant="secondary">AWS</Badge>
                      <Badge variant="secondary">Real-time Apps</Badge>
                    </div>
                  </div>
                  <div className="space-y-2">
                    <h4 className="font-semibold text-foreground">Location</h4>
                    <div className="flex items-center space-x-2 text-muted-foreground">
                      <MapPin className="h-4 w-4" />
                      <span>{personalDetails.location}</span>
                    </div>
                  </div>
                </div>
              </div>

              <div className="relative">
                <div className="relative z-10">
                  <div className="w-80 h-80 mx-auto bg-gradient-to-br from-primary to-secondary rounded-2xl p-1">
                    <div className="w-full h-full bg-background rounded-2xl flex items-center justify-center">
                      <div className="text-center">
                        <div className="text-8xl font-bold bg-gradient-to-r from-primary to-secondary bg-clip-text text-transparent mb-4">
                          SP
                        </div>
                        <p className="text-muted-foreground">Full Stack Developer</p>
                      </div>
                    </div>
                  </div>
                </div>
                <div className="absolute -top-4 -right-4 w-24 h-24 bg-primary/20 rounded-full blur-xl" />
                <div className="absolute -bottom-4 -left-4 w-32 h-32 bg-secondary/20 rounded-full blur-xl" />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Skills Section */}
      <section id="skills" className="py-24">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-6xl mx-auto">
            <div className="text-center mb-16">
              <Badge variant="outline" className="mb-4">
                <Code className="mr-2 h-4 w-4" />
                Skills & Technologies
              </Badge>
              <h2 className="text-4xl sm:text-5xl font-bold mb-6">
                My{" "}
                <span className="bg-gradient-to-r from-primary to-secondary bg-clip-text text-transparent">
                  Expertise
                </span>
              </h2>
              <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
                A comprehensive toolkit built over years of hands-on experience and continuous learning.
              </p>
            </div>

            <div className="grid md:grid-cols-2 gap-8">
              {Object.entries(skills).map(([category, data]) => (
                <Card key={category} className="hover:shadow-xl transition-all duration-300 border-border/50">
                  <CardHeader>
                    <div className="flex items-center space-x-3">
                      <div className="p-2 bg-primary/10 rounded-lg text-primary">{data.icon}</div>
                      <CardTitle className="text-2xl">{category}</CardTitle>
                    </div>
                  </CardHeader>
                  <CardContent>
                    <div className="space-y-4">
                      {data.skills.map((skill) => (
                        <div key={skill.name} className="space-y-2">
                          <div className="flex justify-between items-center">
                            <span className="font-medium text-foreground">{skill.name}</span>
                            <span className="text-sm text-muted-foreground">{skill.level}%</span>
                          </div>
                          <Progress value={skill.level} className="h-2" />
                        </div>
                      ))}
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Projects Section */}
      <section id="projects" className="py-24 bg-muted/30">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-7xl mx-auto">
            <div className="text-center mb-16">
              <Badge variant="outline" className="mb-4">
                <Briefcase className="mr-2 h-4 w-4" />
                Featured Work
              </Badge>
              <h2 className="text-4xl sm:text-5xl font-bold mb-6">
                Recent{" "}
                <span className="bg-gradient-to-r from-primary to-secondary bg-clip-text text-transparent">
                  Projects
                </span>
              </h2>
              <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
                A showcase of my latest work, demonstrating expertise across the full development stack.
              </p>
            </div>

            {/* Featured Projects */}
            <div className="space-y-12">
              {projects.map((project, index) => (
                <Card
                  key={index}
                  className="group hover:shadow-2xl transition-all duration-500 border-border/50 overflow-hidden"
                >
                  <div className={`grid lg:grid-cols-2 gap-0 ${index % 2 === 1 ? "lg:grid-flow-col-dense" : ""}`}>
                    <div className={`relative overflow-hidden ${index % 2 === 1 ? "lg:col-start-2" : ""}`}>
                      <img
                        src={project.image || "/placeholder.svg"}
                        alt={project.name}
                        className="w-full h-80 lg:h-full object-cover group-hover:scale-105 transition-transform duration-500"
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                      <div className="absolute bottom-4 left-4 right-4 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                        <div className="flex space-x-3">
                          <Button size="sm" className="bg-white/20 backdrop-blur-md hover:bg-white/30">
                            <ExternalLink className="mr-2 h-4 w-4" />
                            Live Demo
                          </Button>
                          <Button
                            size="sm"
                            variant="outline"
                            className="bg-white/20 backdrop-blur-md border-white/30 hover:bg-white/30"
                          >
                            <Github className="mr-2 h-4 w-4" />
                          </Button>
                        </div>
                      </div>
                    </div>
                    <div className="p-8 lg:p-12 flex flex-col justify-center">
                      <div className="space-y-6">
                        <div>
                          <h3 className="text-3xl font-bold mb-4 group-hover:text-primary transition-colors">
                            {project.name}
                          </h3>
                          <p className="text-muted-foreground text-lg leading-relaxed">{project.description}</p>
                        </div>

                        <div className="grid grid-cols-3 gap-4">
                          {Object.entries(project.stats).map(([key, value]) => (
                            <div key={key} className="text-center">
                              <div className="text-2xl font-bold text-primary">{value}</div>
                              <div className="text-sm text-muted-foreground capitalize">{key}</div>
                            </div>
                          ))}
                        </div>

                        <div className="flex flex-wrap gap-2">
                          {project.techStack.map((tech) => (
                            <Badge key={tech} variant="secondary" className="text-sm">
                              {tech}
                            </Badge>
                          ))}
                        </div>
                      </div>
                    </div>
                  </div>
                </Card>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Experience Section */}
      <section id="experience" className="py-24">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-5xl mx-auto">
            <div className="text-center mb-16">
              <Badge variant="outline" className="mb-4">
                <Briefcase className="mr-2 h-4 w-4" />
                Career Journey
              </Badge>
              <h2 className="text-4xl sm:text-5xl font-bold mb-6">
                Work{" "}
                <span className="bg-gradient-to-r from-primary to-secondary bg-clip-text text-transparent">
                  Experience
                </span>
              </h2>
              <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
                My professional growth and the impact I've made in building scalable web applications.
              </p>
            </div>

            <div className="space-y-8">
              {experiences.map((exp, index) => (
                <Card key={index} className="hover:shadow-xl transition-all duration-300 border-border/50">
                  <CardHeader>
                    <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between space-y-4 lg:space-y-0">
                      <div className="space-y-2">
                        <CardTitle className="text-2xl text-primary">{exp.role}</CardTitle>
                        <div className="flex items-center space-x-2 text-lg font-medium">
                          <span>{exp.company}</span>
                          <Badge variant="outline">{exp.type}</Badge>
                        </div>
                        <div className="flex items-center space-x-4 text-muted-foreground">
                          <div className="flex items-center space-x-1">
                            <Calendar className="h-4 w-4" />
                            <span>{exp.period}</span>
                          </div>
                          <div className="flex items-center space-x-1">
                            <MapPin className="h-4 w-4" />
                            <span>{exp.location}</span>
                          </div>
                        </div>
                      </div>
                    </div>
                  </CardHeader>
                  <CardContent>
                    <div className="space-y-6">
                      <div>
                        <h4 className="font-semibold mb-3 text-foreground">Key Responsibilities</h4>
                        <ul className="space-y-2">
                          {exp.responsibilities.map((responsibility, idx) => (
                            <li key={idx} className="flex items-start space-x-3">
                              <div className="w-2 h-2 bg-primary rounded-full mt-2 flex-shrink-0" />
                              <span className="text-muted-foreground leading-relaxed">{responsibility}</span>
                            </li>
                          ))}
                        </ul>
                      </div>

                      <div>
                        <h4 className="font-semibold mb-3 text-foreground">Key Achievements</h4>
                        <div className="grid md:grid-cols-1 gap-4">
                          {exp.achievements.map((achievement, idx) => (
                            <div key={idx} className="flex items-start space-x-2">
                              <Award className="h-4 w-4 text-primary mt-1 flex-shrink-0" />
                              <span className="text-sm text-muted-foreground">{achievement}</span>
                            </div>
                          ))}
                        </div>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>

            {/* Education Section */}
            <div className="mt-16">
              <h3 className="text-2xl font-bold mb-8 text-center">Education</h3>
              <Card className="hover:shadow-xl transition-all duration-300 border-border/50">
                <CardHeader>
                  <div className="space-y-2">
                    <CardTitle className="text-xl text-primary">B.Tech in Electrical Engineering</CardTitle>
                    <div className="text-lg font-medium">Shantilal Shah Government Engineering College</div>
                    <div className="flex items-center space-x-4 text-muted-foreground">
                      <div className="flex items-center space-x-1">
                        <Calendar className="h-4 w-4" />
                        <span>2015-2019</span>
                      </div>
                      <div className="flex items-center space-x-1">
                        <MapPin className="h-4 w-4" />
                        <span>Bhavnagar, Gujarat</span>
                      </div>
                    </div>
                  </div>
                </CardHeader>
              </Card>
            </div>
          </div>
        </div>
      </section>

      {/* Contact Section */}
      <section id="contact" className="py-24 bg-muted/30">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-5xl mx-auto">
            <div className="text-center mb-16">
              <Badge variant="outline" className="mb-4">
                <Mail className="mr-2 h-4 w-4" />
                Get In Touch
              </Badge>
              <h2 className="text-4xl sm:text-5xl font-bold mb-6">
                Let's{" "}
                <span className="bg-gradient-to-r from-primary to-secondary bg-clip-text text-transparent">
                  Connect
                </span>
              </h2>
              <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
                Ready to bring your ideas to life? Let's discuss how we can work together to create something amazing.
              </p>
            </div>

            <div className="grid lg:grid-cols-2 gap-12">
              <div className="space-y-8">
                <div>
                  <h3 className="text-2xl font-semibold mb-6">Let's Work Together</h3>
                  <p className="text-muted-foreground mb-8 leading-relaxed">
                    I'm always interested in new opportunities and exciting projects. Whether you have a question, want
                    to discuss a potential collaboration, or just want to say hi, I'd love to hear from you!
                  </p>
                </div>

                <div className="space-y-6">
                  <div className="flex items-center space-x-4">
                    <div className="w-12 h-12 bg-primary/10 rounded-lg flex items-center justify-center">
                      <Mail className="h-6 w-6 text-primary" />
                    </div>
                    <div>
                      <p className="font-medium text-foreground">Email</p>
                      <p className="text-muted-foreground">{personalDetails.email}</p>
                    </div>
                  </div>
                  <div className="flex items-center space-x-4">
                    <div className="w-12 h-12 bg-primary/10 rounded-lg flex items-center justify-center">
                      <MapPin className="h-6 w-6 text-primary" />
                    </div>
                    <div>
                      <p className="font-medium text-foreground">Location</p>
                      <p className="text-muted-foreground">{personalDetails.location}</p>
                    </div>
                  </div>
                  <div className="flex items-center space-x-4">
                    <div className="w-12 h-12 bg-primary/10 rounded-lg flex items-center justify-center">
                      <Coffee className="h-6 w-6 text-primary" />
                    </div>
                    <div>
                      <p className="font-medium text-foreground">Phone</p>
                      <p className="text-muted-foreground">{personalDetails.phone}</p>
                    </div>
                  </div>
                </div>

                <div>
                  <h4 className="font-semibold mb-4 text-foreground">Follow Me</h4>
                  <div className="flex space-x-4">
                    <Button
                      variant="outline"
                      size="icon"
                      className="hover:bg-primary/10 hover:border-primary bg-transparent"
                      asChild
                    >
                      <a href={personalDetails.github} target="_blank" rel="noopener noreferrer">
                        <Github className="h-5 w-5" />
                      </a>
                    </Button>
                    <Button
                      variant="outline"
                      size="icon"
                      className="hover:bg-primary/10 hover:border-primary bg-transparent"
                      asChild
                    >
                      <a href={personalDetails.linkedin} target="_blank" rel="noopener noreferrer">
                        <Linkedin className="h-5 w-5" />
                      </a>
                    </Button>

                    <Button
                      variant="outline"
                      size="icon"
                      className="hover:bg-primary/10 hover:border-primary bg-transparent"
                    >
                      <a href={personalDetails.twitter} target="_blank" rel="noopener noreferrer">
                        <Twitter className="h-5 w-5" />
                      </a>
                    </Button>
                  </div>
                </div>
              </div>

              <Card className="border-border/50">
                <CardHeader>
                  <CardTitle className="text-2xl">Send a Message</CardTitle>
                  <CardDescription>I'll get back to you within 24 hours.</CardDescription>
                </CardHeader>
                <CardContent>
                  <ContactForm />
                </CardContent>
              </Card>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="py-12 border-t border-border/50">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-6xl mx-auto">
            <div className="grid md:grid-cols-3 gap-8 mb-8">
              <div>
                <div className="font-bold text-2xl bg-gradient-to-r from-primary to-secondary bg-clip-text text-transparent mb-4">
                  Shubham.dev
                </div>
                <p className="text-muted-foreground mb-4">
                  Full Stack Developer passionate about creating efficient and scalable web applications.
                </p>
                <div className="flex space-x-4">
                  <Button variant="ghost" size="icon" className="hover:text-primary" asChild>
                    <a href="https://github.com/Shub221098" target="_blank" rel="noopener noreferrer">
                      <Github className="h-4 w-4" />
                    </a>
                  </Button>
                  <Button variant="ghost" size="icon" className="hover:text-primary" asChild>
                    <a
                      href="https://www.linkedin.com/in/shubham-pareta-033b021b8"
                      target="_blank"
                      rel="noopener noreferrer"
                    >
                      <Linkedin className="h-4 w-4" />
                    </a>
                  </Button>
                  <Button variant="ghost" size="icon" className="hover:text-primary">
                    <a href={personalDetails.twitter} target="_blank" rel="noopener noreferrer">
                      <Twitter className="h-4 w-4" />
                    </a>
                  </Button>
                </div>
              </div>
              <div>
                <h4 className="font-semibold mb-4 text-foreground">Quick Links</h4>
                <div className="space-y-2">
                  {["About", "Skills", "Projects", "Experience", "Contact"].map((item) => (
                    <button
                      key={item}
                      onClick={() => scrollToSection(item.toLowerCase())}
                      className="block text-muted-foreground hover:text-primary transition-colors"
                    >
                      {item}
                    </button>
                  ))}
                </div>
              </div>
              <div>
                <h4 className="font-semibold mb-4 text-foreground">Services</h4>
                <div className="space-y-2 text-muted-foreground">
                  <p>Web Development</p>
                  <p>MEAN Stack Development</p>
                  <p>API Development</p>
                  <p>Cloud Integration</p>
                  <p>Technical Consulting</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </footer>
    </div>
  )
}
