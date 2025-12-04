import { memo } from "react";
import {
  SiNodedotjs,
  SiExpress,
  SiLaravel,
  SiAndroid,
  SiFlutter,
  SiFigma,
} from "react-icons/si";
import { FaPhp } from "react-icons/fa";
import { MdAnimation } from "react-icons/md";
import { GiArtificialIntelligence } from "react-icons/gi";
import { RiNextjsLine } from "react-icons/ri";
import { IoMdCloudOutline } from "react-icons/io";
import { CiDatabase } from "react-icons/ci";
import { RiReactjsFill } from "react-icons/ri";
import { FaApple } from "react-icons/fa";

const TechStackSlider = () => {
  const technologies = [
    { icon: RiReactjsFill, name: "React.js" },
    { icon: RiNextjsLine, name: "Next.js" },
    { icon: SiNodedotjs, name: "Node.js" },
    { icon: SiExpress, name: "Express.js" },
    { icon: FaPhp, name: "PHP" },
    { icon: SiLaravel, name: "Laravel" },

    { icon: FaApple, name: "iOS" },
    { icon: SiAndroid, name: "Android" },
    { icon: RiReactjsFill, name: "React Native" },
    { icon: SiFlutter, name: "Flutter" },

    { icon: SiFigma, name: "UI/UX Design" },
    { icon: MdAnimation, name: "3D Animation" },

    { icon: GiArtificialIntelligence, name: "AI & ML" },
    { icon: IoMdCloudOutline, name: "Cloud" },
    { icon: CiDatabase, name: "Database" },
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
