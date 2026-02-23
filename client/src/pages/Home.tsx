import { motion } from "framer-motion";
import { Ticket } from "lucide-react";
import { Countdown } from "@/components/Countdown";
import { SignupForm } from "@/components/SignupForm";
import festivalPoster from "@assets/the-2022-lollapalooza-lineup-is-officially-out-v0-p9j87q339yo_1771870923821.webp";

export default function Home() {
  const TARGET_DATE = "2026-08-04T00:00:00";

  return (
    <div className="min-h-screen flex items-center justify-center p-4 md:p-8 lg:p-12 overflow-x-hidden relative">
      
      {/* Decorative background blobs */}
      <div className="absolute top-[-10%] left-[-10%] w-[40%] h-[40%] bg-primary/20 blur-[100px] rounded-full pointer-events-none" />
      <div className="absolute bottom-[-10%] right-[-10%] w-[40%] h-[40%] bg-secondary/30 blur-[100px] rounded-full pointer-events-none" />

      <div className="max-w-7xl w-full grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-16 items-center relative z-10">
        
        {/* Left Column: The Poster / Graphic */}
        <motion.div 
          initial={{ opacity: 0, x: -50, rotate: -5 }}
          animate={{ opacity: 1, x: 0, rotate: -2 }}
          transition={{ type: "spring", duration: 1.2, bounce: 0.4 }}
          className="lg:col-span-5 flex justify-center lg:justify-end order-2 lg:order-1"
        >
          <div className="relative group">
            {/* Colorful backdrop offset */}
            <div className="absolute inset-0 bg-primary translate-x-4 translate-y-4 rounded-3xl neo-shadow" />
            <div className="absolute inset-0 bg-secondary translate-x-2 translate-y-2 rounded-3xl neo-shadow" />
            
            {/* The Image */}
            <img 
              src={festivalPoster} 
              alt="Festival Lineup Teaser" 
              className="relative z-10 w-full max-w-md lg:max-w-full rounded-3xl neo-shadow object-cover aspect-[4/5] group-hover:-translate-y-2 group-hover:translate-x-2 transition-transform duration-500 ease-out"
            />

            {/* Floating Badge */}
            <motion.div 
              animate={{ y: [0, -10, 0] }}
              transition={{ repeat: Infinity, duration: 4, ease: "easeInOut" }}
              className="absolute -top-6 -right-6 z-20 bg-accent text-accent-foreground neo-shadow rounded-full p-4 rotate-12 flex flex-col items-center justify-center w-28 h-28"
            >
              <Ticket className="w-8 h-8 mb-1" />
              <span className="font-display font-black text-sm leading-tight text-center uppercase">Get<br/>Ready</span>
            </motion.div>
          </div>
        </motion.div>

        {/* Right Column: Content & Countdown */}
        <div className="lg:col-span-7 flex flex-col gap-10 order-1 lg:order-2">
          
          {/* Header Area */}
          <motion.div 
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="text-center lg:text-left space-y-4"
          >
            <div className="inline-block bg-white text-foreground font-bold px-6 py-2 rounded-full neo-shadow-sm uppercase tracking-widest text-sm mb-2 transform -rotate-1">
              Save The Date
            </div>
            <h1 className="font-display text-6xl md:text-8xl lg:text-9xl font-black uppercase leading-[0.85] text-foreground drop-shadow-lg">
              Return To <br/>
              <span className="text-primary bg-white px-2 neo-shadow inline-block mt-2 rotate-1">Madness</span>
            </h1>
            <p className="text-xl md:text-2xl font-medium text-foreground/80 max-w-2xl mx-auto lg:mx-0 mt-6">
              The ultimate music experience is coming back. Bigger stages, wilder lineups, unforgettable nights. 
            </p>
          </motion.div>

          {/* Countdown Area */}
          <motion.div 
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.6, delay: 0.4 }}
            className="py-4"
          >
            <Countdown targetDate={TARGET_DATE} />
          </motion.div>

          {/* Signup Form Area */}
          <motion.div 
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.6 }}
            className="bg-white/40 backdrop-blur-md p-6 md:p-8 rounded-3xl neo-shadow border-4 border-foreground w-full lg:max-w-xl"
          >
            <div className="mb-6 text-center sm:text-left">
              <h2 className="font-display text-3xl font-black uppercase mb-2">Be The First To Know</h2>
              <p className="font-medium text-foreground/70">Sign up for early access to tickets, VIP passes, and lineup announcements.</p>
            </div>
            
            <SignupForm />
          </motion.div>
        </div>

      </div>
    </div>
  );
}
