import { useState } from "react";

export default function Navigation() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const navItems = [
    { name: "Home", id: "hero" },
    { name: "About", id: "about" },
    { name: "Skills", id: "skills" },
    { name: "Projects", id: "projects" },
    { name: "Contact", id: "contact" },
  ];

  // Smooth scroll
  const scrollToSection = (id) => {
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: "smooth" });
    }
    setMobileMenuOpen(false);
  };

  return (
    <nav className="w-full h-20 py-4 px-6 flex justify-between items-center bg-black text-white fixed top-0 left-0 right-0 z-50">
      {/* Logo */}
      <div
        className="text-lg font-bold cursor-pointer"
        onClick={() => scrollToSection("hero")}
      >
        Portfolio
      </div>

      {/* Desktop Menu */}
      <div className="hidden md:flex space-x-6">
        {navItems.map((item) => (
          <span
            key={item.id}
            onClick={() => scrollToSection(item.id)}
            className="cursor-pointer relative after:block after:h-[3px] after:bg-white after:scale-x-0 hover:after:scale-x-100 after:transition-transform after:duration-300 after:origin-left"
          >
            {item.name}
          </span>
        ))}
      </div>

      {/* Mobile Menu Button */}
      <button
        className="md:hidden text-xl"
        onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
      >
        {mobileMenuOpen ? "X" : "☰"}
      </button>

      {/* Mobile Menu */}
      {mobileMenuOpen && (
        <div className="absolute top-12 left-0 right-0 flex flex-col items-center space-y-4 py-4 md:hidden bg-black text-white">
          {navItems.map((item) => (
            <span
              key={item.id}
              onClick={() => scrollToSection(item.id)}
              className="cursor-pointer relative after:block after:h-[3px] after:bg-white after:scale-x-0 hover:after:scale-x-100 after:transition-transform after:duration-300 after:origin-left"
            >
              {item.name}
            </span>
          ))}
        </div>
      )}
    </nav>
  );
}




// Navigation.jsx
// import { Link } from "react-router-dom";

// export default function Navigation() {
//   return (
//     <nav>
//       <ul>
//         <li><Link to="/">Home</Link></li>
//         <li><Link to="/about">About</Link></li>
//         <li><Link to="/skills">Skills</Link></li>
//         <li><Link to="/projects">Projects</Link></li>
//         <li><Link to="/contact">Contact</Link></li>
//       </ul>
//     </nav>
//   );
// }



// import { NavLink } from "react-router-dom";

// export default function Navigation() {
//   const linkClass =
//     "px-4 py-2 text-gray-700 hover:text-blue-600 transition duration-200";
//   const activeClass =
//     "text-blue-600 font-semibold border-b-2 border-blue-600";

//   return (
//     <nav className="bg-white shadow-md sticky top-0 z-50">
//       <div className="container mx-auto flex justify-between items-center px-6 py-4">
//         {/* Logo / Brand */}
//         <div className="text-2xl font-bold text-blue-600">
//           MyPortfolio
//         </div>

//         {/* Menu */}
//         <ul className="flex space-x-6">
//           <li>
//             <NavLink
//               to="/"
//               end
//               className={({ isActive }) =>
//                 isActive ? `${linkClass} ${activeClass}` : linkClass
//               }
//             >
//               Home
//             </NavLink>
//           </li>
//           <li>
//             <NavLink
//               to="/about"
//               className={({ isActive }) =>
//                 isActive ? `${linkClass} ${activeClass}` : linkClass
//               }
//             >
//               About
//             </NavLink>
//           </li>
//           <li>
//             <NavLink
//               to="/skills"
//               className={({ isActive }) =>
//                 isActive ? `${linkClass} ${activeClass}` : linkClass
//               }
//             >
//               Skills
//             </NavLink>
//           </li>
//           <li>
//             <NavLink
//               to="/projects"
//               className={({ isActive }) =>
//                 isActive ? `${linkClass} ${activeClass}` : linkClass
//               }
//             >
//               Projects
//             </NavLink>
//           </li>
//           <li>
//             <NavLink
//               to="/contact"
//               className={({ isActive }) =>
//                 isActive ? `${linkClass} ${activeClass}` : linkClass
//               }
//             >
//               Contact
//             </NavLink>
//           </li>
//         </ul>
//       </div>
//     </nav>
//   );
// }
