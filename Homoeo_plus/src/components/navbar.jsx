import { useState } from "react";
import { HiMenu, HiX } from "react-icons/hi";

export default function Navbar({ao}) {
  const [open, setOpen] = useState(false);

 const menuItems = [
  { name: "About", id: "about", duration: 12 },
  { name: "Services", id: "services", duration: 14 },
  { name: "Benefits", id: "benefits", duration: 16 },
  { name: "Meet the Team", id: "team", duration: 18 },
  { name: "Testimonials", id: "testimonials", duration: 20 },
];

const smoothScroll = (target, duration = 1200) => {
  const element = document.getElementById(target);
  if (!element) return;

  const targetPosition = element.offsetTop;
  const startPosition = window.pageYOffset;

  const startTime = performance.now(); // 🔥 no delay start

  const easeInOutCubic = (t) => {
    return t < 0.5
      ? 4 * t * t * t
      : 1 - Math.pow(-2 * t + 2, 3) / 2;
  };

  const animate = (currentTime) => {
    const timeElapsed = currentTime - startTime;
    const progress = Math.min(timeElapsed / duration, 1);

    const ease = easeInOutCubic(progress);

    const position =
      startPosition + (targetPosition - startPosition) * ease;

    window.scrollTo(0, position);

    if (progress < 1) {
      requestAnimationFrame(animate);
    }
  };

  requestAnimationFrame(animate);
};
  return (
    <nav ref={ao} className="bg-[#6f6a58] text-white px-6 py-4">
      <div className="flex justify-between items-center">
        
        {/* Logo */}
        <h1 className="text-lg font-semibold">
          Dr. Mally Dental
        </h1>

        {/* Desktop Menu */}
        <ul className="hidden md:flex gap-8 text-sm">
          {menuItems.map((item, i) => (
            <li key={i} className="cursor-pointer hover:opacity-80" onClick={() => smoothScroll(item.id, item.duration)}>
              {item.name}
            </li>
           
          ))}
        </ul>

        {/* Mobile Menu Button */}
        <div className="md:hidden">
          {open ? (
            <HiX size={26} onClick={() => setOpen(false)} />
          ) : (
            <HiMenu size={26} onClick={() => setOpen(true)} />
          )}
        </div>
      </div>

      {/* Mobile Dropdown */}
      {open && (
        <ul className="md:hidden mt-4 flex flex-col gap-4 text-sm">
          {menuItems.map((item, i) => (
            <li key={i} className="cursor-pointer border-b pb-2" onClick={() => smoothScroll(item.id, item.duration)}>
              {item.name}
            </li>
            
          ))}
        </ul>
      )}
    </nav>
  );
}