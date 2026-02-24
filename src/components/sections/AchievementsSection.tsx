/**
 * Achievements/Certifications section
 */

import { motion } from "framer-motion";
import { Award, Trophy, Medal, Upload } from "lucide-react";
import { ACHIEVEMENTS } from "@/lib/constants";

const typeIcons = {
  academic: Medal,
  certification: Award,
  award: Trophy,
};

export function AchievementsSection() {
  return (
    <section id="achievements" className="section-container bg-secondary/30">
      <div className="max-w-6xl mx-auto">
        {/* Section Header */}
        <motion.div
          className="text-center mb-16"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
        >
          <h2 className="section-title">Achievements & Certifications</h2>
          <p className="section-subtitle mx-auto">
            Recognition and milestones along my journey
          </p>
        </motion.div>

        {/* Achievements Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {ACHIEVEMENTS.map((achievement, index) => {
            const Icon = typeIcons[achievement.type as keyof typeof typeIcons] || Award;

            return (
              <motion.div
                key={index}
                className="bg-card border border-border rounded-2xl p-6 card-hover text-center"
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
              >
                {/* Icon */}
                <div className="w-16 h-16 mx-auto rounded-2xl bg-accent/10 flex items-center justify-center mb-4">
                  <Icon className="w-8 h-8 text-accent" />
                </div>

                {/* Title */}
                <h3 className="text-lg font-semibold text-foreground mb-2">
                  {achievement.title}
                </h3>

                {/* Description */}
                <p className="text-sm text-muted-foreground">
                  {achievement.description}
                </p>
              </motion.div>
            );
          })}

          {/* Placeholder for upload */}
          <motion.div
            className="bg-card border-2 border-dashed border-border rounded-2xl p-6 flex flex-col items-center justify-center text-center min-h-[200px]"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: ACHIEVEMENTS.length * 0.1 }}
          >
            <div className="w-16 h-16 rounded-2xl bg-muted flex items-center justify-center mb-4">
              <Upload className="w-8 h-8 text-muted-foreground" />
            </div>
            <p className="text-sm text-muted-foreground">
              More certifications coming soon
            </p>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
