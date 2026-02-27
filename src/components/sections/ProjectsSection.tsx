/**
 * Projects section with filterable cards
 */

import { useState, useMemo } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ExternalLink, Github, Search, X, FolderOpen } from "lucide-react";
import { PROJECTS } from "@/lib/constants";

// Project screenshots
import inventoryManagementImg from "@/components/assets/inventory-management.png";
import expenseTrackerImg from "@/components/assets/expense-tracker.png";
import ratriNukkadImg from "@/components/assets/ratri-nukkad.png";
import scmsImg from "@/components/assets/SCMS_thumbnail.png";
import portfolioImg from "@/components/assets/Portfolio_thumbnail.png";

const projectImages: Record<string, string> = {
  "scms": scmsImg,
  "portfolio-website": portfolioImg,
  "inventory-management": inventoryManagementImg,
  "expense-tracker": expenseTrackerImg,
  "ratri-nukkad": ratriNukkadImg,
};

export function ProjectsSection() {
  const [searchQuery, setSearchQuery] = useState("");

  // Filter projects by search only
  const filteredProjects = useMemo(() => {
    return PROJECTS.filter((project) => {
      return (
        searchQuery === "" ||
        project.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
        project.description.toLowerCase().includes(searchQuery.toLowerCase())
      );
    });
  }, [searchQuery]);

  return (
    <section id="projects" className="section-container">
      <div className="max-w-6xl mx-auto">
        {/* Section Header */}
        <motion.div
          className="text-center mb-12"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
        >
          <h2 className="section-title">Featured Projects</h2>
          <p className="section-subtitle mx-auto">
            A selection of my recent work and personal projects
          </p>
        </motion.div>

        {/* Search */}
        <motion.div
          className="mb-10"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
        >
          <div className="relative max-w-md mx-auto">
            <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-muted-foreground" />
            <input
              type="text"
              placeholder="Search projects..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="input-field pl-12 pr-12"
            />
            {searchQuery && (
              <button
                onClick={() => setSearchQuery("")}
                className="absolute right-4 top-1/2 -translate-y-1/2 text-muted-foreground hover:text-foreground"
                aria-label="Clear search"
              >
                <X size={18} />
              </button>
            )}
          </div>
        </motion.div>

        {/* Projects Grid */}
        <AnimatePresence mode="wait">
          {filteredProjects.length === 0 ? (
            <motion.div
              key="empty"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="text-center py-16"
            >
              <FolderOpen className="w-16 h-16 mx-auto text-muted-foreground/50 mb-4" />
              <p className="text-muted-foreground">No projects match your filters</p>
            </motion.div>
          ) : (
            <motion.div
              key="grid"
              className="grid md:grid-cols-2 lg:grid-cols-3 gap-6"
              layout
            >
              {filteredProjects.map((project, index) => (
                <motion.article
                  key={project.id}
                  className="group bg-card border border-border rounded-2xl overflow-hidden card-hover"
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: index * 0.1 }}
                  layout
                >
                  {/* Project image */}
                  <div className="aspect-video bg-gradient-to-br from-muted to-secondary flex items-center justify-center border-b border-border overflow-hidden">
                    {projectImages[project.id] ? (
                      <img
                        src={projectImages[project.id]}
                        alt={`${project.title} screenshot`}
                        className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                      />
                    ) : (
                      <div className="text-center">
                        <FolderOpen className="w-12 h-12 mx-auto text-muted-foreground/30 mb-2" />
                        <span className="text-xs text-muted-foreground">Screenshot</span>
                      </div>
                    )}
                  </div>

                  {/* Content */}
                  <div className="p-6">
                    <div className="mb-4">
                      <h3 className="text-xl font-semibold text-foreground mb-1 group-hover:text-accent transition-colors">
                        {project.title}
                      </h3>
                      <p className="text-sm text-accent">{project.subtitle}</p>
                    </div>

                    <p className="text-muted-foreground text-sm mb-4 line-clamp-3">
                      {project.description}
                    </p>

                    {/* Tech stack */}
                    <div className="flex flex-wrap gap-2 mb-4">
                      {project.techStack.map((tech) => (
                        <span
                          key={tech}
                          className="px-2 py-1 rounded-md text-xs font-medium bg-secondary text-secondary-foreground"
                        >
                          {tech}
                        </span>
                      ))}
                    </div>

                    {/* Features */}
                    <details className="mb-4 group/details">
                      <summary className="text-sm text-muted-foreground cursor-pointer hover:text-foreground transition-colors">
                        Key features
                      </summary>
                      <ul className="mt-2 space-y-1 pl-4">
                        {project.features.slice(0, 3).map((feature) => (
                          <li
                            key={feature}
                            className="text-xs text-muted-foreground list-disc"
                          >
                            {feature}
                          </li>
                        ))}
                      </ul>
                    </details>

                    {/* Links */}
                    <div className="flex items-center gap-3 pt-4 border-t border-border">
                      <a
                        href={project.liveUrl}
                        className="flex items-center gap-2 text-sm font-medium text-foreground hover:text-accent transition-colors"
                        target="_blank"
                        rel="noopener noreferrer"
                      >
                        <ExternalLink size={16} />
                        Live Demo
                      </a>
                      <a
                        href={project.githubUrl}
                        className="flex items-center gap-2 text-sm font-medium text-foreground hover:text-accent transition-colors"
                        target="_blank"
                        rel="noopener noreferrer"
                      >
                        <Github size={16} />
                        View Code
                      </a>
                    </div>
                  </div>
                </motion.article>
              ))}
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </section>
  );
}
