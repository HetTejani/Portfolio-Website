/**
 * Positions of Responsibility section
 */

import { motion } from "framer-motion";
import { Users, Calendar } from "lucide-react";
import { POSITIONS_OF_RESPONSIBILITY } from "@/lib/constants";

export function PositionsSection() {
  return (
    <section id="positions" className="section-container">
      <div className="max-w-4xl mx-auto">
        {/* Section Header */}
        <motion.div
          className="text-center mb-16"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
        >
          <h2 className="section-title">Positions of Responsibility</h2>
          <p className="section-subtitle mx-auto">
            Leadership roles and contributions
          </p>
        </motion.div>

        {/* Positions Grid */}
        <div className="grid md:grid-cols-2 gap-6">
          {POSITIONS_OF_RESPONSIBILITY.map((position, index) => (
            <motion.div
              key={index}
              className="bg-card border border-border rounded-2xl p-6 card-hover"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
            >
              <div className="flex items-start gap-4">
                <div className="w-12 h-12 rounded-xl bg-accent/10 flex items-center justify-center flex-shrink-0">
                  <Users className="w-6 h-6 text-accent" />
                </div>
                <div className="flex-1">
                  <h3 className="text-lg font-semibold text-foreground mb-1">
                    {position.title}
                  </h3>
                  <p className="text-accent font-medium text-sm mb-2">
                    {position.organization}
                  </p>
                  <div className="flex items-center gap-2 text-sm text-muted-foreground">
                    <Calendar size={14} />
                    <span>{position.period}</span>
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
