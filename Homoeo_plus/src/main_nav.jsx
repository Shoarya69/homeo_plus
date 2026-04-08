import { useEffect, useState } from "react";
import Navbar from "./components/navbar";
export default function Navbar_abc({ro}) {
  const [show, setShow] = useState(true);
  const [lastScroll, setLastScroll] = useState(0);

  useEffect(() => {
    const handleScroll = () => {
      const currentScroll = window.scrollY;

      if (currentScroll > lastScroll) {
        // 🔻 scroll down → hide
        setShow(false);
      } else {
        // 🔺 scroll up → show
        setShow(true);
      }

      setLastScroll(currentScroll);
    };

    window.addEventListener("scroll", handleScroll);

    return () => window.removeEventListener("scroll", handleScroll);
  }, [lastScroll]);

  return (
    <div
    className={`fixed top-0 left-0 w-full z-50 transition-transform duration-300 ${
      show ? "translate-y-0" : "-translate-y-full"
    }`}
  >
    <Navbar ao={ro} />
  </div>
  );
}