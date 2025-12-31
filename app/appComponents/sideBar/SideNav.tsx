import { useState, useEffect, useRef } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { NavLink } from "./NavLink";
import {
  Home,
  Briefcase,
  Layers,
  FolderKanban,
  Info,
  Newspaper,
  User2,
  BriefcaseBusiness,
  MessageCircle,
} from "lucide-react";
import { ROUTES } from "@/utils/constants";
import Image from "next/image";

const links = [
  { to: ROUTES.HOME, label: "Home", icon: Home },
  { to: ROUTES.SERVICES, label: "Services", icon: Briefcase },
  { to: ROUTES.INDUSTRIES, label: "Industries", icon: Layers },
  { to: ROUTES.PORTFOLIO, label: "Solutions", icon: FolderKanban },
  { to: ROUTES.CAREER, label: "Join The Team", icon: User2 },
  { to: ROUTES.ABOUT_US, label: "About Us", icon: Info },
  { to: ROUTES.BLOG, label: "Blog", icon: Newspaper },
  // { to: ROUTES.STAFFING, label: "Staffing", icon: Briefcase },
  // { to: ROUTES.DATA_ENGINEERING, label: "Data Engineering", icon: Newspaper },
];

const SideNav = () => {
  const [open, setOpen] = useState(false);
  const sidebarRef = useRef<HTMLDivElement>(null);
  const triggerRef = useRef<HTMLButtonElement>(null);

  // Close sidebar when clicking outside
  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (
        open &&
        sidebarRef.current &&
        triggerRef.current &&
        !sidebarRef.current.contains(event.target as Node) &&
        !triggerRef.current.contains(event.target as Node)
      ) {
        setOpen(false);
      }
    };

    // Close sidebar on escape key
    const handleEscape = (event: KeyboardEvent) => {
      if (event.key === "Escape" && open) {
        setOpen(false);
      }
    };

    if (open) {
      document.addEventListener("mousedown", handleClickOutside);
      document.addEventListener("keydown", handleEscape);
      // Prevent body scroll when sidebar is open
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "";
    }

    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
      document.removeEventListener("keydown", handleEscape);
      document.body.style.overflow = "";
    };
  }, [open]);

  return (
    <>
      {/* Backdrop - appears when sidebar is open */}
      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
            className="fixed inset-0 bg-black/20 backdrop-blur-sm z-[48]"
            onClick={() => setOpen(false)}
          />
        )}
      </AnimatePresence>

      {/* Left-side trigger */}
      <div className="fixed top-[40%] -translate-y-1/2 left-4 z-50">
        {!open && (
          <button
            ref={triggerRef}
            aria-label={open ? "Close menu" : "Open menu"}
            onClick={() => setOpen((v) => !v)}
            className="w-12 h-12 rounded-xl bg-white dark:bg-black/20 backdrop-blur-md border border-border shadow-lg grid place-items-center hover:scale-[1.03] transition hover:text-primary text-black"
          >
            <motion.div
              key={open ? "close" : "open"}
              initial={{ rotate: -90, scale: 0.8, opacity: 0 }}
              animate={{ rotate: 0, scale: 1, opacity: 1 }}
              exit={{ rotate: 90, scale: 0.8, opacity: 0 }}
              transition={{ type: "spring", stiffness: 260, damping: 20 }}
            >
              <BriefcaseBusiness size={20} />
            </motion.div>
          </button>
        )}
      </div>

      {/* Slide-in panel */}
      <AnimatePresence>
        {open && (
          <motion.aside
            ref={sidebarRef}
            key="sidenav"
            initial={{ x: -320, opacity: 0 }}
            animate={{ x: 0, opacity: 1 }}
            exit={{ x: -320, opacity: 0 }}
            transition={{
              duration: 0.3,
              ease: [0.4, 0, 0.2, 1],
            }}
            className="fixed top-4 bottom-4 left-4 z-[49]"
          >
            <div className="overflow-y-auto h-full w-[250px] rounded-2xl border border-border bg-background/90 dark:bg-background/80 backdrop-blur-xl shadow-2xl p-4 flex flex-col text-foreground">
              <div className="px-2 py-1">
                <div className="flex items-center gap-2">
                  {/* <div className="w-10 h-10 rounded-full bg-gradient-to-br from-primary to-accent grid place-items-center text-white font-bold">
                    M
                  </div> */}
                  <Image
                    src="/icons/Mindiii_icon.png"
                    width={100}
                    height={100}
                    alt="MINDIII Logo"
                    className="w-10 h-10 rounded-full"
                  />
                  <div className="text-lg font-semibold">MINDIII</div>
                </div>
              </div>
              <div className="mt-4 space-y-1">
                {links.map((l, i) => (
                  <motion.div
                    key={l.to}
                    initial={{ opacity: 0, y: 10, scale: 0.98 }}
                    animate={{ opacity: 1, y: 0, scale: 1 }}
                    transition={{ delay: i * 0.04 }}
                  >
                    <NavLink
                      href={l.to}
                      className="flex items-center gap-3 px-3 py-3 rounded-lg hover:bg-foreground/10 transition text-sm"
                      onClick={() => setOpen(false)}
                      activeClassName="bg-foreground/10 text-primary font-semibold"
                    >
                      <l.icon className="w-5 h-5" />
                      <span>{l.label}</span>
                    </NavLink>
                  </motion.div>
                ))}
              </div>
              <div className="mt-auto pt-3">
                <NavLink
                  href={ROUTES.CONTACT_US}
                  className="w-full inline-flex items-center justify-center gap-2 px-3 py-3 rounded-lg bg-gradient-to-r from-primary to-accent text-white hover:opacity-95 transition"
                  onClick={() => setOpen(false)}
                >
                  <MessageCircle className="w-4 h-4" />
                  <span>Contact Us</span>
                </NavLink>
              </div>
            </div>
          </motion.aside>
        )}
      </AnimatePresence>
    </>
  );
};

export default SideNav;
