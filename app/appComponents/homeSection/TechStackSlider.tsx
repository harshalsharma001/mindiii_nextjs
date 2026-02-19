import { memo } from "react";
import { GiArtificialIntelligence } from "react-icons/gi";
import { SiDatabricks } from "react-icons/si";
import { MdEngineering } from "react-icons/md";
import { FaServer, FaMobileAlt } from "react-icons/fa";
import { GrDeploy } from "react-icons/gr";
import { GiMachineGun } from "react-icons/gi";
import { MdSupportAgent } from "react-icons/md";
import { BsDatabaseFillGear } from "react-icons/bs";
import { FaCircleNodes } from "react-icons/fa6";
import { BsDatabaseLock } from "react-icons/bs";
import { FaLaptopCode } from "react-icons/fa";
import { BsCloudHaze2Fill } from "react-icons/bs";

const TechStackSlider = () => {
  const technologies = [
    { icon: MdEngineering, name: "Digital Engineering" },
    { icon: BsDatabaseFillGear, name: "Data Engineering" },
    { icon: FaCircleNodes, name: "Data Science" },
    { icon: GiMachineGun, name: "Machine Learning" },
    { icon: GiArtificialIntelligence, name: "AI" },
    { icon: MdSupportAgent, name: "AI Agents" },
    { icon: SiDatabricks, name: "Databricks" },
    { icon: BsCloudHaze2Fill, name: "Cloud Solutions" },
    { icon: FaServer, name: "On-Premise" },
    { icon: GrDeploy, name: "DevOps" },
    { icon: BsDatabaseLock, name: "Database" },
    { icon: FaLaptopCode, name: "Full Stack Development" },
    { icon: FaMobileAlt, name: "Mobile App" },
  ];

  // Duplicate for seamless loop
  const duplicatedTech = [...technologies, ...technologies, ...technologies];

  return (
    <div className="fixed right-[-10px] sm:right-8 top-0 bottom-0 lg:flex items-center z-40 pointer-events-none">
      <div className="relative h-[100vh] w-20 overflow-hidden">
        {/* Gradient overlays */}
        <div className="absolute top-0 left-0 right-0 h-8 bg-gradient-to-b from-background to-transparent z-10" />
        <div className="absolute bottom-0 left-0 right-0 h-8 bg-gradient-to-t from-background to-transparent z-10" />

        {/* Slider container */}
        <div className="flex flex-col gap-12 animate-infinite-scroll">
          {duplicatedTech.map((tech, index) => (
            <div
              key={`${tech.name}-${index}`}
              className="flex flex-col items-center justify-center gap-2 opacity-100 hover:opacity-100 transition-opacity duration-300"
            >
              <tech.icon
                className="w-10 h-10 text-red-500 object-cover"
                // strokeWidth={1.5}
              />
              <span className="text-xs text-gray-600 font-medium text-center whitespace-nowrap [writing-mode:vertical-lr]">
                {tech.name}
              </span>
            </div>
          ))}
        </div>
      </div>

      <style>{`
        @keyframes infinite-scroll {
          0% {
            transform: translateY(0);
          }
          100% {
            transform: translateY(-33.333%);
          }
        }
        
        .animate-infinite-scroll {
          animation: infinite-scroll 40s linear infinite;
        }
        
        .animate-infinite-scroll:hover {
          animation-play-state: paused;
        }
      `}</style>
    </div>
  );
};

export default memo(TechStackSlider);
