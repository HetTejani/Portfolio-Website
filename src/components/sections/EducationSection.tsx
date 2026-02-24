/**
 * Education section with timeline layout
 */

import { motion } from "framer-motion";
import { GraduationCap, Calendar, Award } from "lucide-react";
import { EDUCATION } from "@/lib/constants";

export function EducationSection() {
  return (
    <section id="education" className="section-container">
      <div className="max-w-4xl mx-auto">
        {/* Section Header */}
        <motion.div
          className="text-center mb-16"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
        >
          <h2 className="section-title">Education</h2>
          <p className="section-subtitle mx-auto">
            My academic journey and qualifications
          </p>
        </motion.div>

        {/* Timeline */}
        <div className="relative">
          {/* Timeline line */}
          <div className="absolute left-4 md:left-8 top-0 bottom-0 w-0.5 bg-border" />

          {EDUCATION.map((edu, index) => (
            <motion.div
              key={`${edu.institution}-${index}`}
              className="relative flex items-start gap-6 md:gap-8 mb-8 last:mb-0"
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
            >
              {/* Timeline dot */}
              <div className="absolute left-4 md:left-8 w-4 h-4 bg-accent rounded-full border-4 border-background -translate-x-1/2 z-10" />

              {/* Content card */}
              <div className="ml-10 md:ml-16 flex-1">
                <div className="bg-card border border-border rounded-2xl p-6 card-hover">
                  <div className="flex flex-col sm:flex-row sm:items-start gap-4">
                    {/* Icon */}
                    <div className="w-14 h-14 rounded-xl bg-accent/10 flex items-center justify-center flex-shrink-0">
                      <GraduationCap className="w-7 h-7 text-accent" />
                    </div>

                    {/* Content */}
                    <div className="flex-1">
                      <h3 className="text-lg font-semibold text-foreground mb-1">
                        {edu.degree}
                      </h3>
                      <p className="text-accent font-medium mb-2">
                        {edu.institution}
                      </p>

                      {/* Meta info */}
                      <div className="flex flex-wrap items-center gap-4 text-sm text-muted-foreground mb-3">
                        <span className="flex items-center gap-1">
                          <Calendar size={14} />
                          {edu.period}
                        </span>
                        {edu.grade && (
                          <span className="flex items-center gap-1">
                            <Award size={14} />
                            {edu.grade}
                          </span>
                        )}
                      </div>

                      {/* Description */}
                      {edu.description && (
                        <p className="text-sm text-muted-foreground">
                          {edu.description}
                        </p>
                      )}
                    </div>
                  </div>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
