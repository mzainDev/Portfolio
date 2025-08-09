"use client";
import { Button } from "@/components/ui/button";
import { Github } from "lucide-react";
import Image from "next/image";
import { motion } from "framer-motion";

export default function HeroSection() {
  return (
    <section className="bg-gradient-to-b from-[#0f0f0f] via-[#111] to-black min-h-screen text-white flex flex-col items-center justify-center px-4">
      {/* Navbar */}
      <nav className="absolute top-6 left-0 w-full flex justify-between px-8">
        <div className="bg-white rounded-full p-2">
          <Image src="/logo.svg" alt="Logo" width={28} height={28} />
        </div>
        <ul className="flex gap-6 items-center bg-[#2b2b2b] rounded-full px-6 py-2 text-sm font-medium">
          {["Home", "About", "Work", "Skills", "Projects", "Contact"].map(
            (item) => (
              <li
                key={item}
                className={`px-3 py-1 rounded-full hover:text-white ${
                  item === "Home" ? "bg-white text-black" : "text-gray-400"
                }`}
              >
                {item}
              </li>
            )
          )}
        </ul>
        <Button variant="outline" className="rounded-full gap-2">
          <Github className="w-4 h-4" /> GitHub
        </Button>
      </nav>

      {/* Profile Image */}
      <motion.div
        initial={{ scale: 0 }}
        animate={{ scale: 1 }}
        transition={{ duration: 0.5 }}
      >
        <Image
          src="/profile.jpg"
          alt="Profile"
          width={108}
          height={108}
          className="rounded-full border-4 border-white shadow-xl "
        />
      </motion.div>

      {/* Title */}
      <div className="text-center mt-6">
        <h1 className="text-4xl md:text-6xl font-bold">
          Full Stack Developer <br />
          <span className="bg-gradient-to-r from-blue-400 to-purple-400 bg-clip-text text-transparent">
            & Creative Designer
          </span>
        </h1>
        <p className="text-gray-300 mt-4 max-w-lg mx-auto">
          Transforming ideas into powerful digital experiences through
          innovative full-stack development and thoughtful design.
        </p>
      </div>

      {/* Buttons */}
      <div className="mt-6 flex gap-4">
        <Button className="rounded-full border border-green-400 px-6 py-3 text-sm bg-gradient-to-r from-slate-800 to-slate-900 hover:scale-105 transition">
          SEE MY WORK →
        </Button>
        <Button
          variant="outline"
          className="rounded-full px-6 py-3 text-sm hover:scale-105 transition"
        >
          DOWNLOAD CV ↓
        </Button>
        
      </div>
    </section>
  );
}
