/**
 * Skills section with categorized badges
 */

import { motion } from "framer-motion";
import { Code, Server, Database, Wrench, Users } from "lucide-react";
import { SKILLS } from "@/lib/constants";

const categoryIcons = {
  frontend: Code,
  backend: Server,
  database: Database,
  tools: Wrench,
  soft: Users,
};

const categoryColors = {
  frontend: "bg-blue-500/10 text-blue-600 dark:text-blue-400 border-blue-500/20",
  backend: "bg-green-500/10 text-green-600 dark:text-green-400 border-green-500/20",
  database: "bg-cyan-500/10 text-cyan-600 dark:text-cyan-400 border-cyan-500/20",
  tools: "bg-purple-500/10 text-purple-600 dark:text-purple-400 border-purple-500/20",
  soft: "bg-orange-500/10 text-orange-600 dark:text-orange-400 border-orange-500/20",
};

export function SkillsSection() {
  const skillCategories = Object.entries(SKILLS) as [
    keyof typeof SKILLS,
    (typeof SKILLS)[keyof typeof SKILLS]
  ][];

  return (
    <section id="skills" className="section-container bg-secondary/30">
      <div className="max-w-6xl mx-auto">
        {/* Section Header */}
        <motion.div
          className="text-center mb-16"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
        >
          <h2 className="section-title">Skills & Expertise</h2>
          <p className="section-subtitle mx-auto">
            Technologies and tools I work with
          </p>
        </motion.div>

        {/* Skills Grid */}
        <div className="grid md:grid-cols-2 gap-8">
          {skillCategories.map(([key, category], categoryIndex) => {
            const Icon = categoryIcons[key];
            const colorClass = categoryColors[key];

            return (
              <motion.div
                key={key}
                className="bg-card border border-border rounded-2xl p-6 card-hover"
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: categoryIndex * 0.1 }}
              >
                {/* Category header */}
                <div className="flex items-center gap-3 mb-6">
                  <div className={`w-12 h-12 rounded-xl flex items-center justify-center ${colorClass.split(" ")[0]}`}>
                    <Icon className={`w-6 h-6 ${colorClass.split(" ")[1]} ${colorClass.split(" ")[2]}`} />
                  </div>
                  <h3 className="text-lg font-semibold text-foreground">
                    {category.label}
                  </h3>
                </div>

                {/* Skills list */}
                <div className="flex flex-wrap gap-2">
                  {category.items.map((skill, skillIndex) => (
                    <motion.span
                      key={skill}
                      className={`px-4 py-2 rounded-full text-sm font-medium border ${colorClass}`}
                      initial={{ opacity: 0, scale: 0.8 }}
                      whileInView={{ opacity: 1, scale: 1 }}
                      viewport={{ once: true }}
                      transition={{ delay: categoryIndex * 0.1 + skillIndex * 0.05 }}
                      whileHover={{ scale: 1.05 }}
                    >
                      {skill}
                    </motion.span>
                  ))}
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
