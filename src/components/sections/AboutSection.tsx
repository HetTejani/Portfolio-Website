/**
 * About section with bio, photo placeholder, and role highlights
 */

import { motion } from "framer-motion";
import { User, Code, Palette, Users } from "lucide-react";
import { ABOUT_BIO, HIGHLIGHT_ROLES, PERSONAL_INFO } from "@/lib/constants";
import profilePhoto from "@/components/assets/profile-photo.png";

const roleIcons = {
  "Full-Stack Developer": Code,
  "UI/UX Enthusiast": Palette,
  "Problem Solver": User,
  "Computer Engineering Student": Users,
};

export function AboutSection() {
  return (
    <section id="about" className="section-container">
      <div className="max-w-6xl mx-auto">
        {/* Section Header */}
        <motion.div
          className="text-center mb-16"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
        >
          <h2 className="section-title">About Me</h2>
          <p className="section-subtitle mx-auto">
            Get to know the person behind the code
          </p>
        </motion.div>

        <div className="grid lg:grid-cols-2 gap-12 items-center">
          {/* Photo placeholder */}
          <motion.div
            className="relative"
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <div className="aspect-square max-w-md mx-auto relative">
              {/* Background decoration */}
              <div className="absolute -inset-4 bg-accent/10 rounded-2xl -rotate-6" />
              <div className="absolute -inset-4 bg-accent/5 rounded-2xl rotate-3" />
              
              {/* Photo container */}
              <div className="relative w-full h-full rounded-2xl overflow-hidden border border-border bg-gradient-to-br from-muted to-secondary">
                <img
                  src={profilePhoto}
                  alt={`${PERSONAL_INFO.name} - Software Developer`}
                  className="w-full h-full object-cover"
                />
              </div>

              {/* Floating badge */}
              <motion.div
                className="absolute -bottom-4 -right-4 bg-card border border-border rounded-xl p-4 shadow-lg"
                initial={{ scale: 0 }}
                whileInView={{ scale: 1 }}
                viewport={{ once: true }}
                transition={{ delay: 0.3, type: "spring" }}
              >
                <div className="flex items-center gap-3">
                  <div className="w-12 h-12 rounded-lg bg-accent/10 flex items-center justify-center">
                    <Code className="w-6 h-6 text-accent" />
                  </div>
                  <div>
                    <p className="font-semibold text-foreground">3+ Projects</p>
                    <p className="text-sm text-muted-foreground">Completed</p>
                  </div>
                </div>
              </motion.div>
            </div>
          </motion.div>

          {/* Bio content */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <h3 className="text-2xl font-semibold mb-4 text-foreground">
              Hello, I'm {PERSONAL_INFO.name.split(" ")[0]}!
            </h3>
            
            <p className="text-muted-foreground leading-relaxed mb-8">
              {ABOUT_BIO}
            </p>

            {/* Role highlights */}
            <div className="grid grid-cols-2 gap-4">
              {HIGHLIGHT_ROLES.map((role, index) => {
                const Icon = roleIcons[role as keyof typeof roleIcons] || User;
                
                return (
                  <motion.div
                    key={role}
                    className="flex items-center gap-3 p-4 rounded-xl bg-secondary/50 border border-border"
                    initial={{ opacity: 0, y: 10 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: index * 0.1 }}
                  >
                    <div className="w-10 h-10 rounded-lg bg-accent/10 flex items-center justify-center flex-shrink-0">
                      <Icon className="w-5 h-5 text-accent" />
                    </div>
                    <span className="text-sm font-medium text-foreground">{role}</span>
                  </motion.div>
                );
              })}
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
