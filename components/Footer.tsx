import Image from 'next/image';

export default function Footer() {
  return (
    <footer className="mt-15 pt-10 border-t-2 border-[#333] pb-10">
      <div className="grid grid-cols-1 md:grid-cols-[1fr_auto] gap-6 md:gap-10 items-start">
        <div className="flex flex-col md:flex-row gap-6 items-start">
          <div className="w-20 h-20 rounded-full bg-[#333] flex-shrink-0 overflow-hidden">
            <Image src="/image.png" alt="Profile picture" width={80} height={80} className="w-full h-full object-cover" />
          </div>
          <div className="flex-1">
            <div className="text-base font-semibold mb-2">Oaseru Johnson</div>
            <div className="text-[0.95rem] text-white leading-[1.7] mb-3">
              Engineering leader. Software Engineer.{' '}
              <a href="https://adplist.org/mentors/precious-osaro" className="text-[#ff6b6b] font-semibold hover:text-[#ff8787] hover:underline" target="_blank" rel="noopener">
                Mentorship
              </a>
            </div>
            <div className="text-sm text-[#999]">&copy; {new Date().getFullYear()} &middot; All rights reserved</div>
          </div>
        </div>
        <div className="flex gap-3">
          <a href="https://adplist.org/mentors/precious-osaro" target="_blank" rel="noopener" className="w-10 h-10 border border-white flex items-center justify-center hover:bg-white/10 transition-colors" aria-label="ADPList">
            <img src="https://adplist.org/favicon.ico" alt="ADPList" className="w-5 h-5" />
          </a>
          <a href="https://www.linkedin.com/in/oaseru/" target="_blank" rel="noopener" className="w-10 h-10 border border-white flex items-center justify-center hover:bg-white/10 transition-colors" aria-label="LinkedIn">
            <svg viewBox="0 0 24 24" fill="currentColor" className="w-5 h-5">
              <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433c-1.144 0-2.063-.926-2.063-2.065 0-1.138.92-2.063 2.063-2.063 1.14 0 2.064.925 2.064 2.063 0 1.139-.925 2.065-2.064 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z"/>
            </svg>
          </a>
        </div>
      </div>
    </footer>
  );
}
