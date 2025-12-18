"use client";

import { motion } from "framer-motion";

export function Footer() {

  return (
    <footer className="border-t border-purple-500/20 text-center py-6 px-4 bg-gradient-to-t from-purple-500/5 to-transparent">
      <div className="max-w-6xl mx-auto items-center justify-between">

        {/* Left text */}
        <motion.p
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          transition={{ duration: 0.6 }}
          className="text-gray-500 text-sm text-center"
        >
          © 2025 Ankita Keshari. All rights reserved.
        </motion.p>

        {/* Right icons */}
       
      </div>
    </footer>
  );
}
