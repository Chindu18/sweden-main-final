// import { useState } from "react";
// import { Link, useLocation, useNavigate } from "react-router-dom";
// import { Film, Menu, X, LogOut, Mail } from "lucide-react";
// import { Button } from "@/components/ui/button";

// const Navbar = () => {
//   const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
//   const location = useLocation();
//   const navigate = useNavigate();

//   const navLinks = [
//     { name: "Movies", scrollTo: "now-showing" },
//     { name: "About Us", path: "/about" },
//     { name: "Contact", path: "/contact" },
//   ];

//   const isActive = (path: string) => location.pathname === path;

//   // 👇 Smooth scroll function
//   const scrollToSection = (id: string) => {
//     const section = document.getElementById(id);
//     if (section) {
//       section.scrollIntoView({ behavior: "smooth" });
//     }
//   };

//   // 👇 Handle Movies click
//   const handleMoviesClick = () => {
//     if (location.pathname === "/") {
//       // Already on home — just scroll
//       scrollToSection("now-showing");
//     } else {
//       // Navigate to home and then scroll after short delay
//       navigate("/");
//       setTimeout(() => scrollToSection("now-showing"), 600);
//     }
//   };

//   return (
//     <nav className="sticky top-0 z-50 bg-background border-b border-border">
//       <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
//         <div className="flex items-center justify-between h-16">
//           {/* Logo */}
//           <div className="flex items-center gap-3">
//             <div className="w-10 h-10 rounded-lg bg-gradient-to-r from-[#0072ff] to-[#00c6a7] flex items-center justify-center">
//               <Film className="w-6 h-6 text-primary-foreground" />
//             </div>
//             <span className="text-lg font-bold text-foreground">
//               Tamil Film Sweden
//             </span>
//           </div>

//           {/* Desktop Navigation */}
//           <div className="hidden md:flex items-center gap-8">
//             {navLinks.map((link) =>
//               link.scrollTo ? (
//                 <button
//                   key={link.name}
//                   onClick={handleMoviesClick}
//                   className={`text-foreground hover:text-blue-500 transition-colors duration-200 font-medium`}
//                 >
//                   {link.name}
//                 </button>
//               ) : (
//                 <Link
//                   key={link.name}
//                   to={link.path!}
//                   className={`text-foreground hover:text-blue-500 transition-colors duration-200 font-medium ${
//                     isActive(link.path!) ? "text-accent font-bold" : ""
//                   }`}
//                 >
//                   {link.name}
//                 </Link>
//               )
//             )}
//           </div>

//           {/* Desktop Right Section */}
//           {/* <div className="hidden md:flex items-center gap-4">
//             <div className="flex items-center gap-2 text-sm text-muted-foreground">
//               <Mail className="w-4 h-4" />
//               <span>demo@example.com</span>
//             </div>
//             <Button variant="ghost" size="sm" className="gap-2">
//               <LogOut className="w-4 h-4" />
//               Logout
//             </Button>
//           </div> */}

//           {/* Mobile Menu Button */}
//           <button
//             className="md:hidden p-2 rounded-lg hover:bg-muted transition-colors"
//             onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
//             aria-label="Toggle menu"
//           >
//             {mobileMenuOpen ? (
//               <X className="w-6 h-6 text-foreground" />
//             ) : (
//               <Menu className="w-6 h-6 text-foreground" />
//             )}
//           </button>
//         </div>

//         {/* Mobile Menu */}
//         {mobileMenuOpen && (
//           <div className="md:hidden py-4 border-t border-border animate-fade-in">
//             <div className="flex flex-col gap-4">
//               {navLinks.map((link) =>
//                 link.scrollTo ? (
//                   <button
//                     key={link.name}
//                     onClick={() => {
//                       handleMoviesClick();
//                       setMobileMenuOpen(false);
//                     }}
//                     className="px-4 py-2 text-foreground hover:text-blue-500 hover:bg-muted rounded-lg transition-all"
//                   >
//                     {link.name}
//                   </button>
//                 ) : (
//                   <Link
//                     key={link.name}
//                     to={link.path!}
//                     className={`px-4 py-2 text-foreground hover:text-blue-500 hover:bg-muted rounded-lg transition-all ${
//                       isActive(link.path!) ? "text-accent font-bold" : ""
//                     }`}
//                     onClick={() => setMobileMenuOpen(false)}
//                   >
//                     {link.name}
//                   </Link>
//                 )
//               )}

//               {/* <div className="flex items-center gap-2 px-4 py-2 text-sm text-muted-foreground">
//                 <Mail className="w-4 h-4" />
//                 <span>demo@example.com</span>
//               </div>
//               <Button
//                 variant="ghost"
//                 size="sm"
//                 className="gap-2 justify-start mx-4"
//               >
//                 <LogOut className="w-4 h-4" />
//                 Logout
//               </Button> */}
//             </div>
//           </div>
//         )}
//       </div>
//     </nav>
//   );
// };

// export default Navbar;


import { useEffect, useMemo, useRef, useState } from "react";
import { Link, useLocation, useNavigate } from "react-router-dom";
import { Film, Menu, X, LogOut, Mail } from "lucide-react";
import { Button } from "@/components/ui/button";

const Navbar = () => {
  const [isMobileOpen, setIsMobileOpen] = useState(false);
  const location = useLocation();
  const navigate = useNavigate();

  // keep the array stable for React keys
  const navLinks = useMemo(
    () => [
      { name: "Movies", scrollTo: "now-showing" as const },
      { name: "About Us", path: "/about" },
      { name: "Contact", path: "/contact" },
    ],
    []
  );

  const isActive = (path?: string) => !!path && location.pathname === path;

  // Smooth scroll to a section by id
  const scrollToSection = (id: string) => {
    const section = document.getElementById(id);
    if (section) section.scrollIntoView({ behavior: "smooth", block: "start" });
  };

  // “Movies” works both on / and other routes
  const handleMoviesClick = () => {
    if (location.pathname === "/") {
      scrollToSection("now-showing");
      return;
    }
    navigate("/");
    // let the home route render before scrolling
    requestAnimationFrame(() => {
      setTimeout(() => scrollToSection("now-showing"), 120);
    });
  };

  // Close the mobile menu on route change (prevents stale open state)
  useEffect(() => {
    setIsMobileOpen(false);
  }, [location.pathname]);

  // Refs for better a11y (optional but handy if you expand later)
  const toggleBtnRef = useRef<HTMLButtonElement | null>(null);

  return (
    <nav className="sticky top-0 z-50 bg-background/80 backdrop-blur border-b border-border">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex h-16 items-center justify-between">
          {/* Logo */}
          <Link to="/" className="flex items-center gap-3">
            <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-gradient-to-r from-[#0072ff] to-[#00c6a7]">
              <Film className="h-6 w-6 text-primary-foreground" />
            </div>
            <span className="text-lg font-bold text-foreground">
              Tamil Film Sweden
            </span>
          </Link>

          {/* Desktop Navigation */}
          <div className="hidden md:flex items-center gap-8">
            {navLinks.map((link) =>
              "scrollTo" in link ? (
                <button
                  key={link.name}
                  onClick={handleMoviesClick}
                  className="font-medium text-foreground transition-colors duration-200 hover:text-blue-500"
                >
                  {link.name}
                </button>
              ) : (
                <Link
                  key={link.name}
                  to={link.path!}
                  className={`font-medium transition-colors duration-200 hover:text-blue-500 ${
                    isActive(link.path) ? "text-accent font-bold" : "text-foreground"
                  }`}
                >
                  {link.name}
                </Link>
              )
            )}
          </div>

          {/* Desktop Right Section (kept commented as in your code) */}
          {/* <div className="hidden md:flex items-center gap-4">
            <div className="flex items-center gap-2 text-sm text-muted-foreground">
              <Mail className="w-4 h-4" />
              <span>demo@example.com</span>
            </div>
            <Button variant="ghost" size="sm" className="gap-2">
              <LogOut className="w-4 h-4" />
              Logout
            </Button>
          </div> */}

          {/* Mobile Menu Button */}
          <button
            ref={toggleBtnRef}
            className="md:hidden p-2 rounded-lg hover:bg-muted transition-colors"
            onClick={() => setIsMobileOpen((v) => !v)}
            aria-label="Toggle menu"
            aria-expanded={isMobileOpen}
            aria-controls="mobile-menu"
          >
            {isMobileOpen ? (
              <X className="h-6 w-6 text-foreground" />
            ) : (
              <Menu className="h-6 w-6 text-foreground" />
            )}
          </button>
        </div>

        {/* Mobile Menu */}
        {isMobileOpen && (
          <div
            id="mobile-menu"
            role="dialog"
            aria-modal="true"
            className="md:hidden fixed left-0 right-0 top-16 z-50 w-full border-t border-border bg-background shadow-xl animate-fade-in"
          >
            <div className="flex flex-col gap-2 p-2">
              {navLinks.map((link) =>
                "scrollTo" in link ? (
                  <button
                    key={link.name}
                    onClick={() => {
                      handleMoviesClick();
                      setIsMobileOpen(false);
                    }}
                    className="w-full rounded-lg px-4 py-3 text-left text-foreground transition-all hover:bg-muted hover:text-blue-500"
                  >
                    {link.name}
                  </button>
                ) : (
                  <Link
                    key={link.name}
                    to={link.path!}
                    className={`w-full rounded-lg px-4 py-3 text-foreground transition-all hover:bg-muted hover:text-blue-500 ${
                      isActive(link.path) ? "text-accent font-bold" : ""
                    }`}
                    onClick={() => setIsMobileOpen(false)}
                  >
                    {link.name}
                  </Link>
                )
              )}

              {/* kept as-is */}
              {/* <div className="flex items-center gap-2 px-4 py-2 text-sm text-muted-foreground">
                <Mail className="w-4 h-4" />
                <span>demo@example.com</span>
              </div>
              <Button
                variant="ghost"
                size="sm"
                className="gap-2 justify-start mx-4"
              >
                <LogOut className="w-4 h-4" />
                Logout
              </Button> */}
            </div>
          </div>
        )}
      </div>
    </nav>
  );
};

export default Navbar;
