/**
 * Footer component with social links and copyright
 */

import { motion } from "framer-motion";
import { Linkedin, Github, Instagram, Heart } from "lucide-react";
import { PERSONAL_INFO, SOCIAL_LINKS } from "@/lib/constants";

export function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-secondary/50 border-t border-border">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="flex flex-col md:flex-row items-center justify-between gap-6">
          {/* Logo & Name */}
          <motion.div
            className="flex items-center gap-3"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
          >
            <span className="w-10 h-10 rounded-lg bg-accent text-accent-foreground flex items-center justify-center font-bold text-sm">
              {PERSONAL_INFO.initials}
            </span>
            <div>
              <p className="font-semibold text-foreground">{PERSONAL_INFO.name}</p>
              <p className="text-sm text-muted-foreground">{PERSONAL_INFO.title}</p>
            </div>
          </motion.div>

          {/* Social Links */}
          <motion.div
            className="flex items-center gap-4"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
          >
            <a
              href={SOCIAL_LINKS.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              className="p-3 rounded-lg bg-background border border-border text-muted-foreground hover:text-accent hover:border-accent transition-all"
              aria-label="LinkedIn"
            >
              <Linkedin size={20} />
            </a>
            <a
              href={SOCIAL_LINKS.github}
              target="_blank"
              rel="noopener noreferrer"
              className="p-3 rounded-lg bg-background border border-border text-muted-foreground hover:text-accent hover:border-accent transition-all"
              aria-label="GitHub"
            >
              <Github size={20} />
            </a>
            <a
              href={SOCIAL_LINKS.instagram}
              target="_blank"
              rel="noopener noreferrer"
              className="p-3 rounded-lg bg-background border border-border text-muted-foreground hover:text-accent hover:border-accent transition-all"
              aria-label="Instagram"
            >
              <Instagram size={20} />
            </a>
          </motion.div>
        </div>

        {/* Copyright */}
        <motion.div
          className="mt-8 pt-8 border-t border-border text-center"
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ delay: 0.2 }}
        >
          <p className="text-sm text-muted-foreground flex items-center justify-center gap-1">
            © {currentYear} {PERSONAL_INFO.name}. Built with
            <Heart size={14} className="text-accent inline" />
            All rights reserved.
          </p>
        </motion.div>
      </div>
    </footer>
  );
}
