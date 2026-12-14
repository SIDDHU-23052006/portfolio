import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import { ExternalLink, Github, Cpu, Sparkles, Receipt, ShieldAlert, Eye, Car, Play } from "lucide-react";

const projects = [
  {
    title: "AI Content Creation (Info Creator)",
    role: "Full-Stack Developer",
    description: "A React writing workspace for generating, editing, and exporting AI-assisted drafts. It includes tone controls, a rich-text editor, and readability metrics.",
    tags: ["React", "Vite", "Flask", "LLM APIs", "Rich-Text Editor"],
    highlights: [],
    icon: Sparkles,
    color: "from-violet-500 to-fuchsia-500",
    github: "https://github.com/SIDDHU-23052006/content-creation",
    live: "https://content-creation-lac.vercel.app/",
    walkthrough: true
  },
  {
    title: "Invoice Generator",
    role: "Software Dev Intern",
    description: "A billing app that lets users enter invoice line items, calculate taxes and totals, preview the result, and export a PDF.",
    tags: ["React", "TypeScript", "Express", "PostgreSQL", "PDF Export"],
    highlights: [],
    icon: Receipt,
    color: "from-emerald-400 to-teal-500",
    github: "https://github.com/SIDDHU-23052006/iNVOICE_gENERATOR",
    live: "https://i-nvoice-g-enerator-api-server.vercel.app/"
  },
  {
    title: "Smart Train Ticket Verification System",
    role: "Team Leader",
    description: "Our prototype demonstrated coach-entry ticket checks using an ESP32, an RFID reader, and a motion sensor. I worked on the entry hardware and scan feedback; a teammate built the backend and database.",
    tags: ["ESP32", "Arduino", "RFID", "PIR Sensor", "OLED", "Firebase"],
    highlights: ["1st Place - Innovators Day Hackathon", "Top 10 - National Project Expo"],
    icon: Cpu,
    color: "from-blue-500 to-cyan-400",
    github: "https://github.com/SIDDHU-23052006/Smart_Train_Ticket_Verification_System",
    live: "" // same as github -> show only github button
  },
  {
    title: "FactoryGuard - Predictive Maintenance",
    role: "Data Engineer",
    description: "A predictive maintenance prototype trained and evaluated on simulated machine telemetry. I built lag and rolling-window features and handled class imbalance. Its results have not been validated on production equipment.",
    tags: ["Python", "Flask", "XGBoost", "Machine Learning", "IoT", "Data Engineering", "Stream Simulation"],
    highlights: [],
    icon: ShieldAlert,
    color: "from-rose-500 to-amber-500",
    github: "https://github.com/SIDDHU-23052006/Factory-Gaurd-AI-Predictive-Maintanence",
    live: "" // same as github -> show only github button
  },
  {
    title: "VisionSpec QC",
    role: "AI Engineer",
    description: "Automated Visual Quality Control for high-speed manufacturing lines using Computer Vision and Deep Learning. VisionSpec QC uses a highly optimized MobileNetV2 architecture (via Transfer Learning) to inspect Printed Circuit Boards (PCBs) in real-time, instantly classifying them as 'Pass' or 'Defect'. It also features Grad-CAM (Gradient-weighted Class Activation Mapping) localization to visually highlight the exact area of the defect, ensuring full interpretability for quality assurance operators.",
    tags: ["Python", "MobileNetV2", "Transfer Learning", "Computer Vision", "Deep Learning", "Grad-CAM"],
    highlights: [],
    icon: Eye,
    color: "from-indigo-500 to-purple-500",
    github: "https://github.com/SIDDHU-23052006/VisionSpec_QC",
    live: "" // same as github -> show only github button
  },
  {
    title: "MECHCABS (Mechanic + Cabs)",
    role: "Team Leader",
    description: "GPS-based mobile app connecting stranded users in rural or remote areas with nearby registered mechanics and emergency cab services. Employs OTP-based validation to ensure service authenticity and security, providing alternative mobility options seamlessly.",
    tags: ["Mobile App", "GPS", "Cloud Services", "Java", "Android"],
    highlights: ["2nd Prize - Paper Presentation (SCIENSEA'24)"],
    icon: Car,
    color: "from-orange-500 to-rose-500",
    github: "", // no link
    live: "" // no link
  }
];

function InfoCreatorWalkthrough() {
  const [isOpen, setIsOpen] = useState(false);

  useEffect(() => {
    if (window.location.hash !== "#info-creator-demo") return;
    // A direct link can arrive before the React project card exists.
    const frame = window.requestAnimationFrame(() => {
      document.getElementById("info-creator-demo")?.scrollIntoView({
        block: "center",
        behavior: "instant",
      });
    });
    return () => window.cancelAnimationFrame(frame);
  }, []);

  return (
    <div id="info-creator-demo" className="mb-6 scroll-mt-24">
      <p id="info-creator-demo-description" className="sr-only">
        Silent walkthrough showing a generated draft, Advanced Mode and A/B testing,
        the document editor, usage dashboard, and profile.
      </p>
      {isOpen ? (
        <video
          ref={(node) => { node?.focus(); }}
          controls
          autoPlay
          muted
          playsInline
          tabIndex={0}
          aria-label="Info Creator 20-second walkthrough"
          aria-describedby="info-creator-demo-description"
          className="block w-full aspect-[341/234] rounded-xl border border-white/10 bg-black object-contain focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary"
          src="/assets/info-creator-walkthrough.mp4"
        >
          <a href="/assets/info-creator-walkthrough.mp4">Open the Info Creator walkthrough</a>
        </video>
      ) : (
        <button
          type="button"
          onClick={() => setIsOpen(true)}
          aria-describedby="info-creator-demo-description"
          className="relative block w-full overflow-hidden rounded-xl border border-white/10 bg-black focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary"
        >
          <img
            src="/assets/info-creator-demo-preview.webp"
            alt=""
            width={960}
            height={658}
            loading="lazy"
            decoding="async"
            className="block w-full aspect-[341/234] object-contain"
          />
          <span className="absolute inset-x-0 bottom-0 flex items-center justify-center gap-2 bg-black/80 px-3 py-3 text-sm font-semibold text-white">
            <Play size={16} aria-hidden="true" />
            Watch 20-sec demo
          </span>
        </button>
      )}
    </div>
  );
}

export function Projects() {
  return (
    <section id="projects" className="py-32 relative">
      <div className="max-w-7xl mx-auto px-6 md:px-12">
        <div className="mb-20">
          <motion.h2 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-4xl md:text-5xl font-display font-bold mb-4"
          >
            Featured <span className="text-gradient">Projects</span>
          </motion.h2>
          <motion.p 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="text-lg text-muted-foreground max-w-2xl"
          >
            A showcase of my technical leadership, problem-solving skills, and ability to build full-stack, AI, & IoT solutions.
          </motion.p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {projects.map((project, idx) => (
            <motion.div
              key={idx}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.12 }}
              transition={{ delay: (idx % 2) * 0.075, duration: 0.45 }}
              className="portfolio-project group relative rounded-[2rem] p-[1px] bg-gradient-to-br from-white/10 to-transparent hover:from-primary/30 hover:to-secondary/30 transition-all duration-500"
            >
              <div className="absolute inset-0 bg-gradient-to-br opacity-0 group-hover:opacity-10 transition-opacity duration-500 rounded-[2rem] blur-xl z-0" />
              
              <div className="relative z-10 h-full bg-card rounded-[2rem] p-8 flex flex-col glass-card border-none">
                
                <div className="flex justify-between items-start mb-6">
                  <div className={`portfolio-project-icon w-14 h-14 rounded-2xl bg-gradient-to-br ${project.color} p-[1px]`}>
                    <div className="w-full h-full bg-card rounded-[15px] flex items-center justify-center">
                      <project.icon className="w-6 h-6 text-white" />
                    </div>
                  </div>
                  <div className="flex flex-wrap justify-end gap-2 ml-3">
                    {project.github && (
                      <a 
                        href={project.github}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex min-h-10 items-center gap-1.5 rounded-full bg-white/5 px-3 text-xs font-medium border border-white/10 text-muted-foreground hover:text-white hover:bg-white/10 transition-colors"
                        title="GitHub Repository"
                      >
                        <Github size={15} aria-hidden="true" /> Source Code
                      </a>
                    )}
                    {project.live && (
                      <a 
                        href={project.live}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex min-h-10 items-center gap-1.5 rounded-full bg-white/5 px-3 text-xs font-medium border border-white/10 text-muted-foreground hover:text-white hover:bg-white/10 transition-colors"
                        title="Live Site"
                      >
                        <ExternalLink size={15} aria-hidden="true" /> Live Demo
                      </a>
                    )}
                  </div>
                </div>

                <div className="mb-2 inline-block">
                  <span className="text-xs font-bold uppercase tracking-wider text-primary px-3 py-1 rounded-full bg-primary/10 border border-primary/20">
                    {project.role}
                  </span>
                </div>

                <h3 className="text-2xl font-display font-bold text-white mb-3 group-hover:text-transparent group-hover:bg-clip-text group-hover:bg-gradient-to-r group-hover:from-white group-hover:to-white/60 transition-all">
                  {project.title}
                </h3>
                
                <p className="text-muted-foreground mb-6 flex-grow leading-relaxed">
                  {project.description}
                </p>

                {project.walkthrough && <InfoCreatorWalkthrough />}

                {project.highlights.length > 0 && (
                  <div className="mb-6 space-y-2">
                    {project.highlights.map((highlight, i) => (
                      <div key={i} className="flex items-center gap-2 text-sm text-amber-400 font-medium">
                        <div className="w-1.5 h-1.5 rounded-full bg-amber-400" />
                        {highlight}
                      </div>
                    ))}
                  </div>
                )}

                <div className="flex flex-wrap gap-2 mt-auto">
                  {project.tags.map((tag, i) => (
                    <span key={i} className="text-xs font-medium text-white/70 bg-white/5 border border-white/10 px-3 py-1.5 rounded-lg">
                      {tag}
                    </span>
                  ))}
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
