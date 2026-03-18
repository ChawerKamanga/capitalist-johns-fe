import React from 'react';
import Link from 'next/link';
import { ArrowUpRight } from 'lucide-react';

interface CallToActionProps {
  user?: {
    name?: string | null;
    email?: string | null;
  };
}

const CallToAction = ({ user }: CallToActionProps) => {
  return (
    <div className="py-16 px-4 flex items-center justify-center font-sans">
      
      {/* Main Card Container */}
      <div className="relative w-full max-w-[900px] min-h-[400px] rounded-[40px] overflow-hidden flex flex-col items-center justify-center text-center p-8 md:p-16 isolate shadow-2xl">
        
        {/* Background Gradient Layer */}
        <div className="absolute inset-0 z-[-1] bg-black">
           {/* Deep Blue/Indigo */}
           <div className="absolute bottom-[-20%] left-[-10%] w-[70%] h-[80%] rounded-full bg-[#1a1aff] blur-[80px] opacity-90 mix-blend-screen"></div>
           {/* Purple/Pink */}
           <div className="absolute top-[20%] left-[10%] w-[60%] h-[60%] rounded-full bg-[#9d4edd] blur-[90px] opacity-80 mix-blend-screen"></div>
           {/* Bright Green */}
           <div className="absolute top-[-20%] right-[-10%] w-[60%] h-[80%] rounded-full bg-[#36b618] blur-[80px] opacity-90 mix-blend-screen"></div>
           {/* Soft Yellow/Green highlight */}
           <div className="absolute top-[10%] right-[10%] w-[40%] h-[40%] rounded-full bg-[#dbf525] blur-[70px] opacity-40 mix-blend-screen"></div>
           {/* Overlay */}
           <div className="absolute inset-0 bg-white/5 backdrop-blur-[1px]"></div>
        </div>

        {/* Content Container */}
        <div className="relative z-10 flex flex-col items-center max-w-2xl mx-auto space-y-8">

          {/* Headline */}
          <h2 className="font-besley text-white text-[40px] font-semibold leading-[110%] tracking-normal">
            Ready to Turn Your Idea into Impact?
          </h2>

          {/* Paragraph Text */}
          <p className="font-dm-sans text-white max-w-lg text-[15px] font-normal leading-[110%] tracking-normal">
            Whether you&apos;re raising your first round, scaling operations, or designing a program that changes lives—we&apos;re here to help you succeed.
          </p>

          {/* Button Logic */}
          <Link 
            href={user ? "/dashboard" : "/login"}
            className="group cursor-pointer flex items-center gap-2 bg-white text-black px-6 py-3 rounded-xl transition-all duration-200 hover:scale-105 active:scale-95 shadow-lg font-dm-sans font-semibold text-[18px] leading-[110%]"
          >
            {user ? "Biz Wizard Dashboard" : "Log in to Biz Wizard"}
            <ArrowUpRight
              size={20}
              strokeWidth={2.5}
              className="transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
            />
          </Link>
        </div>
      </div>
    </div>
  );
};

export default CallToAction;