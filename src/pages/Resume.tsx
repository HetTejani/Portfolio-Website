/**
 * Resume page with print-friendly layout
 * Accessible via /resume route
 */

import { motion } from "framer-motion";
import { ArrowLeft, Download, Printer, Mail, Phone, MapPin, Linkedin, Github } from "lucide-react";
import { Link } from "react-router-dom";
import { PERSONAL_INFO, SOCIAL_LINKS, ABOUT_BIO, SKILLS, EDUCATION, PROJECTS, EXPERIENCE } from "@/lib/constants";

const Resume = () => {
  const handlePrint = () => {
    window.print();
  };

  return (
    <div className="min-h-screen bg-background">
      {/* Header - Hidden on print */}
      <header className="no-print sticky top-0 z-50 glass border-b border-border">
        <div className="container mx-auto px-4 py-4 flex items-center justify-between">
          <Link
            to="/"
            className="flex items-center gap-2 text-muted-foreground hover:text-foreground transition-colors"
          >
            <ArrowLeft size={20} />
            Back to Portfolio
          </Link>

          <div className="flex items-center gap-3">
            <button
              onClick={handlePrint}
              className="btn-secondary text-sm"
            >
              <Printer size={16} className="mr-2" />
              Print
            </button>
            <button className="btn-primary text-sm">
              <Download size={16} className="mr-2" />
              Download PDF
            </button>
          </div>
        </div>
      </header>

      {/* Resume Content */}
      <main className="container mx-auto px-4 py-8 max-w-4xl">
        <motion.div
          className="bg-card border border-border rounded-2xl p-8 md:p-12 shadow-lg print:shadow-none print:border-none print:rounded-none"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
        >
          {/* Header Section */}
          <header className="text-center border-b border-border pb-8 mb-8">
            <h1 className="text-3xl md:text-4xl font-bold text-foreground mb-2">
              {PERSONAL_INFO.name}
            </h1>
            <p className="text-xl text-accent font-medium mb-4">
              {PERSONAL_INFO.title}
            </p>

            {/* Contact Info Row */}
            <div className="flex flex-wrap items-center justify-center gap-4 text-sm text-muted-foreground">
              <a
                href={`mailto:${PERSONAL_INFO.email}`}
                className="flex items-center gap-1 hover:text-accent transition-colors"
              >
                <Mail size={14} />
                {PERSONAL_INFO.email}
              </a>
              <a
                href={`tel:${PERSONAL_INFO.phone}`}
                className="flex items-center gap-1 hover:text-accent transition-colors"
              >
                <Phone size={14} />
                {PERSONAL_INFO.phone}
              </a>
              <span className="flex items-center gap-1">
                <MapPin size={14} />
                {PERSONAL_INFO.location}
              </span>
              <a
                href={SOCIAL_LINKS.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-1 hover:text-accent transition-colors"
              >
                <Linkedin size={14} />
                LinkedIn
              </a>
              <a
                href={SOCIAL_LINKS.github}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-1 hover:text-accent transition-colors"
              >
                <Github size={14} />
                GitHub
              </a>
            </div>
          </header>

          {/* Summary */}
          <section className="mb-8">
            <h2 className="text-lg font-semibold text-foreground border-b border-border pb-2 mb-4">
              Professional Summary
            </h2>
            <p className="text-muted-foreground leading-relaxed">
              {ABOUT_BIO}
            </p>
          </section>

          {/* Skills */}
          <section className="mb-8">
            <h2 className="text-lg font-semibold text-foreground border-b border-border pb-2 mb-4">
              Technical Skills
            </h2>
            <div className="grid md:grid-cols-2 gap-4">
              {Object.entries(SKILLS).map(([key, category]) => (
                <div key={key}>
                  <h3 className="text-sm font-medium text-foreground mb-2">
                    {category.label}
                  </h3>
                  <p className="text-sm text-muted-foreground">
                    {category.items.join(", ")}
                  </p>
                </div>
              ))}
            </div>
          </section>

          {/* Education */}
          <section className="mb-8">
            <h2 className="text-lg font-semibold text-foreground border-b border-border pb-2 mb-4">
              Education
            </h2>
            <div className="space-y-4">
              {EDUCATION.map((edu, index) => (
                <div key={index} className="flex flex-col md:flex-row md:justify-between">
                  <div>
                    <h3 className="font-medium text-foreground">{edu.degree}</h3>
                    <p className="text-sm text-accent">{edu.institution}</p>
                  </div>
                  <div className="text-sm text-muted-foreground md:text-right">
                    <p>{edu.period}</p>
                    {edu.grade && <p className="font-medium">{edu.grade}</p>}
                  </div>
                </div>
              ))}
            </div>
          </section>

          {/* Projects */}
          <section className="mb-8">
            <h2 className="text-lg font-semibold text-foreground border-b border-border pb-2 mb-4">
              Projects
            </h2>
            <div className="space-y-4">
              {PROJECTS.map((project, index) => (
                <div key={index}>
                  <div className="flex flex-col md:flex-row md:justify-between mb-1">
                    <h3 className="font-medium text-foreground">
                      {project.title}
                    </h3>
                    <p className="text-sm text-muted-foreground">
                      {project.techStack.join(" • ")}
                    </p>
                  </div>
                  <p className="text-sm text-muted-foreground">
                    {project.description}
                  </p>
                </div>
              ))}
            </div>
          </section>

          {/* Experience */}
          {EXPERIENCE.length > 0 && (
            <section>
              <h2 className="text-lg font-semibold text-foreground border-b border-border pb-2 mb-4">
                Experience
              </h2>
              <div className="space-y-4">
                {EXPERIENCE.map((exp, index) => (
                  <div key={index}>
                    <div className="flex flex-col md:flex-row md:justify-between mb-1">
                      <div>
                        <h3 className="font-medium text-foreground">{exp.role}</h3>
                        <p className="text-sm text-accent">{exp.company}</p>
                      </div>
                      <p className="text-sm text-muted-foreground">{exp.period}</p>
                    </div>
                    {exp.highlights && (
                      <ul className="list-disc list-inside text-sm text-muted-foreground mt-2">
                        {exp.highlights.map((highlight, hIndex) => (
                          <li key={hIndex}>{highlight}</li>
                        ))}
                      </ul>
                    )}
                  </div>
                ))}
              </div>
            </section>
          )}
        </motion.div>
      </main>
    </div>
  );
};

export default Resume;
