"use client";

import React from "react";
import { motion } from "framer-motion";
import { Cpu, Palette, LineChart, Code2, Link as LinkIcon, ExternalLink } from "lucide-react";

const team = [
  {
    name: "Abhishek Anand",
    role: "Lead Systems Architect",
    specialty: "OSDev, Low-level & C++",
    pfp: "/assets/ace.jpg",
    icon: <Cpu className="w-5 h-5" />,
    bio: "A polymath systems engineer building zero-latency architectures and custom operating systems for next-gen performance.",
    links: {
      github: "https://github.com/acedmicabhishek",
      linkedin: "https://www.linkedin.com/in/abhishek-anand-089709362/"
    }
  },
  {
    name: "RK Prabhat",
    role: "Backend & Game Dev",
    specialty: ".NET & Infrastructure",
    pfp: "/assets/rkp.jpeg",
    icon: <Palette className="w-5 h-5" />,
    bio: "Mastering the intersection of robust backend systems and high-fidelity game development with .NET and modern engines.",
    links: {
      github: "https://github.com/KunwarPrabhat",
      linkedin: "https://www.linkedin.com/in/rajkunwarprabhat/"
    }
  },
  {
    name: "Mayank Kumar",
    role: "Data Scientist",
    specialty: "AI & Data Strategy",
    pfp: "/assets/mayan.jpeg",
    icon: <LineChart className="w-5 h-5" />,
    bio: "Transforming raw data into strategic intelligence. Architecting the future through advanced data science and AI models.",
    links: {
      linkedin: "https://www.linkedin.com/in/mayankumar01/"
    }
  }
];

export const Team = () => {
  return (
    <section id="team" className="py-24 px-6 bg-secondary/30">
      <div className="max-w-7xl mx-auto">
        <div className="text-center space-y-4 mb-20">
          <h2 className="text-4xl md:text-5xl font-bold text-white tracking-tight">
            The Three <span className="momentum-gradient bg-clip-text text-transparent">Architects</span>
          </h2>
          <p className="text-muted-foreground max-w-2xl mx-auto">
            A specialized trio combining design, systems architecture, and data science to build apps that last.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 md:gap-12">
          {team.map((member, index) => (
            <motion.div
              key={member.name}
              initial={{ opacity: 0, scale: 0.95 }}
              whileInView={{ opacity: 1, scale: 1 }}
              transition={{ delay: index * 0.15 }}
              viewport={{ once: true }}
              className="group relative flex flex-col items-center text-center space-y-6 p-8 glass rounded-[3rem] hover:momentum-glow transition-all duration-500 overflow-hidden"
            >
              <div className="relative">
                <div className="w-32 h-32 rounded-full glass overflow-hidden border-2 border-primary/20 group-hover:border-primary/50 transition-colors duration-500">
                  <img 
                    src={member.pfp} 
                    alt={member.name}
                    className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                  />
                </div>
                <div className="absolute -bottom-2 -right-2 p-3 bg-primary rounded-full text-white shadow-xl">
                  {member.icon}
                </div>
              </div>

              <div className="space-y-2">
                <h3 className="text-2xl font-bold text-white">{member.name}</h3>
                <p className="text-primary text-sm font-semibold tracking-widest uppercase">
                  {member.role}
                </p>
                <p className="text-xs text-muted-foreground font-medium italic">
                  Specializing in {member.specialty}
                </p>
              </div>

              <p className="text-muted-foreground text-sm leading-relaxed px-2">
                {member.bio}
              </p>

              <div className="flex gap-6 pt-4">
                {member.links.github && (
                  <a 
                    href={member.links.github} 
                    target="_blank" 
                    rel="noopener noreferrer"
                    className="text-muted-foreground hover:text-white transition-all transform hover:scale-125"
                  >
                    <Code2 className="w-5 h-5" />
                  </a>
                )}
                {member.links.linkedin && (
                  <a 
                    href={member.links.linkedin} 
                    target="_blank" 
                    rel="noopener noreferrer"
                    className="text-muted-foreground hover:text-white transition-all transform hover:scale-125"
                  >
                    <LinkIcon className="w-5 h-5" />
                  </a>
                )}
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};
