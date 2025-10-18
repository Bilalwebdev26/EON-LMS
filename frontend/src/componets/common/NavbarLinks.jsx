// import { ChevronDown } from "lucide-react";
// import { Link, useNavigate } from "react-router";

// export default function NavbarLinks() {
//   const navigate = useNavigate()
//   return (
//     <div className="">
//     <div className="space-x-4 hidden sm:flex items-center  ">
//       {/* Therapy Dropdown */}
//       <div className="relative group inline-block">
//         <button className="flex items-center space-x-1 hover:text-blue-600 transition-colors">
//           <span><a href="/all">Therapy</a></span>
//           <ChevronDown size={18} className="transition-transform group-hover:rotate-180" />
//         </button>

//         {/* Dropdown Menu */}
//         <div className="absolute left-0 mt-2 w-40 bg-white border border-gray-200 rounded-lg shadow-md opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all duration-200">
//           <Link
//             to="/therapy/single"
//             className="block px-4 py-2 hover:bg-gray-100 text-gray-700"
//           >
//             Single Therapy
//           </Link>
//           <Link
//             to="/therapy/couple"
//             className="block px-4 py-2 hover:bg-gray-100 text-gray-700"
//           >
//             Couple Therapy
//           </Link>
//           <Link
//             to="/therapy/child"
//             className="block px-4 py-2 hover:bg-gray-100 text-gray-700"
//           >
//             Teen Therapy
//           </Link>
//         </div>
//       </div>

//       {/* Other Links */}
//       <Link to="/about" className="hover:text-blue-600 transition-colors">
//         About
//       </Link>
//       <Link to="/FAQs" className="hover:text-blue-600 transition-colors">
//         FAQ
//       </Link>
//       <Link to="/contact-us" className="hover:text-blue-600 transition-colors">
//         Contact
//       </Link>
//       <button onClick={()=>navigate("/login")} className="px-3 py-1 rounded-2xl font-semibold  text-white border border-white hover:border-green-600 hover:text-green-400  transition-all duration-150">
//         Login
//       </button>
//     </div>
//   <div className="flex sm:hidden">

//   </div>
//     </div>
//   );
// }

// import React, { useState } from "react";
// import { ChevronDown, Menu, X } from "lucide-react";
// import { Link, useNavigate } from "react-router";
// import { motion, AnimatePresence } from "framer-motion";

// export default function NavbarLinks() {
//   const [open, setOpen] = useState(false);
//   const navigate = useNavigate();

//   const menuVariants = {
//     hidden: { y: "-100%", opacity: 0 },
//     visible: { y: 0, opacity: 1, transition: { duration: 0.4, ease: "easeOut" } },
//     exit: { y: "-100%", opacity: 0, transition: { duration: 0.3, ease: "easeIn" } },
//   };

//   return (
//     <div className="relative">
//       {/* ===== Desktop Menu ===== */}
//       <div className="hidden sm:flex items-center space-x-6">
//         {/* Therapy Dropdown */}
//         <div className="relative group inline-block">
//           <button className="flex items-center space-x-1 hover:text-green-500 transition-colors">
//             <span><a href="/all">Therapy</a></span>
//             <ChevronDown size={18} className="transition-transform group-hover:rotate-180" />
//           </button>

//           {/* Dropdown Menu */}
//           <div className="absolute left-0 mt-2 w-44 bg-white border border-gray-200 rounded-lg shadow-md opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all duration-200">
//             <Link to="/therapy/single" className="block px-4 py-2 hover:bg-gray-100 text-gray-700">Single Therapy</Link>
//             <Link to="/therapy/couple" className="block px-4 py-2 hover:bg-gray-100 text-gray-700">Couple Therapy</Link>
//             <Link to="/therapy/child" className="block px-4 py-2 hover:bg-gray-100 text-gray-700">Teen Therapy</Link>
//           </div>
//         </div>

//         {/* Other Links */}
//         <Link to="/about" className="hover:text-green-500 transition-colors">About</Link>
//         <Link to="/FAQs" className="hover:text-green-500 transition-colors">FAQ</Link>
//         <Link to="/contact-us" className="hover:text-green-500 transition-colors">Contact</Link>
//         <button
//           onClick={() => navigate("/login")}
//           className="px-3 py-1 rounded-2xl font-semibold text-white border border-white hover:border-green-600 hover:text-green-400 transition-all duration-150"
//         >
//           Login
//         </button>
//       </div>

//       {/* ===== Mobile Menu Button ===== */}
//       <div className="sm:hidden flex items-center">
//         <button onClick={() => setOpen(!open)} className="text-white focus:outline-none">
//           {open ? <X size={26} /> : <Menu size={26} />}
//         </button>
//       </div>

//       {/* ===== Animated Mobile Menu ===== */}
//       <AnimatePresence>
//         {open && (
//           <motion.div
//             variants={menuVariants}
//             initial="hidden"
//             animate="visible"
//             exit="exit"
//             className="fixed top-0 left-0 w-full bg-[#325343] text-white z-50 shadow-lg rounded-b-3xl"
//           >
//             <div className="flex justify-between items-center p-4">
//               <h2 className="text-xl font-semibold">Menu</h2>
//               <button onClick={() => setOpen(false)}><X size={24} /></button>
//             </div>
//             <div className="flex flex-col space-y-4 px-6 pb-6">
//               <Link to="/therapy/single" onClick={() => setOpen(false)} className="hover:text-green-400 transition-colors">Single Therapy</Link>
//               <Link to="/therapy/couple" onClick={() => setOpen(false)} className="hover:text-green-400 transition-colors">Couple Therapy</Link>
//               <Link to="/therapy/child" onClick={() => setOpen(false)} className="hover:text-green-400 transition-colors">Teen Therapy</Link>
//               <Link to="/about" onClick={() => setOpen(false)} className="hover:text-green-400 transition-colors">About</Link>
//               <Link to="/FAQs" onClick={() => setOpen(false)} className="hover:text-green-400 transition-colors">FAQ</Link>
//               <Link to="/contact-us" onClick={() => setOpen(false)} className="hover:text-green-400 transition-colors">Contact</Link>
//               <button
//                 onClick={() => { setOpen(false); navigate("/login"); }}
//                 className="mt-2 px-4 py-2 rounded-xl bg-green-600 hover:bg-green-700 text-white transition-colors"
//               >
//                 Login
//               </button>
//             </div>
//           </motion.div>
//         )}
//       </AnimatePresence>
//     </div>
//   );
// }

import React, { useState } from "react";
import { ChevronDown, ChevronUp, Home, Menu, X } from "lucide-react";
import { Link, useNavigate } from "react-router";
import { motion, AnimatePresence } from "framer-motion";

export default function NavbarLinks() {
  const [open, setOpen] = useState(false);
  const [therapyOpen, setTherapyOpen] = useState(false);
  const navigate = useNavigate();

  const menuVariants = {
    hidden: { y: "-100%", opacity: 0 },
    visible: {
      y: 0,
      opacity: 1,
      transition: { duration: 0.4, ease: "easeOut" },
    },
    exit: {
      y: "-100%",
      opacity: 0,
      transition: { duration: 0.3, ease: "easeIn" },
    },
  };

  return (
    <div className="relative poppins-font">
      {/* ===== Desktop Menu ===== */}
      <div className="hidden sm:flex items-center space-x-6">
        {/* Therapy Dropdown */}

        <div className="relative group inline-block">
          {location.pathname !== "/login" &&
            location.pathname !== "/signup" && (
              <button className="flex items-center space-x-1 hover:text-green-500 transition-colors">
                <span>
                  <a href="/all">Therapy</a>
                </span>
                <ChevronDown
                  size={18}
                  className="transition-transform group-hover:rotate-180"
                />
              </button>
            )}

          {/* <button className="flex items-center space-x-1 hover:text-green-500 transition-colors">
            <span>
              <a href="/all">Therapy</a>
            </span>
            <ChevronDown
              size={18}
              className="transition-transform group-hover:rotate-180"
            />
          </button> */}

          {/* Dropdown Menu */}
          <div className="absolute left-0 mt-2 w-44 bg-white border border-gray-200 rounded-lg shadow-md opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all duration-200">
            <Link
              to="/therapy/single"
              className="block px-4 py-2 hover:bg-gray-100 text-gray-700"
            >
              Single Therapy
            </Link>
            <Link
              to="/therapy/couple"
              className="block px-4 py-2 hover:bg-gray-100 text-gray-700"
            >
              Couple Therapy
            </Link>
            <Link
              to="/therapy/child"
              className="block px-4 py-2 hover:bg-gray-100 text-gray-700"
            >
              Teen Therapy
            </Link>
          </div>
        </div>

        {location.pathname !== "/login" && location.pathname !== "/signup" && (
          <>
            {/* Other Links */}
            <Link
              to="/about"
              className="hover:text-green-500 transition-colors"
            >
              About
            </Link>
            <Link to="/FAQs" className="hover:text-green-500 transition-colors">
              FAQ
            </Link>
            <Link
              to="/contact-us"
              className="hover:text-green-500 transition-colors"
            >
              Contact
            </Link>
          </>
        )}

        {/* {location.pathname !== "/" && (
          <button
            onClick={() => {
              navigate("/");
            }}
            className="flex items-center justify-center cursor-pointer px-3 py-1 gap-2 border rounded-xl transition-all duration-150 hover:border-green-600 hover:text-green-400"
          >
            <Home className="size-4" />
            <span className="text-sm">Home</span>
          </button>
        )} */}
        <button
          onClick={() => navigate("/login")}
          className="px-3 py-1 rounded-2xl font-semibold text-white border border-white hover:border-green-600 hover:text-green-400 transition-all duration-150"
        >
          Login
        </button>
      </div>

      {/* ===== Mobile Menu Button ===== */}
      <div className="sm:hidden flex items-center">
        <button
          onClick={() => setOpen(!open)}
          className="text-white focus:outline-none"
        >
          {open ? <X size={26} /> : <Menu size={26} />}
        </button>
      </div>

      {/* ===== Animated Mobile Menu ===== */}
      <AnimatePresence>
        {open && (
          <motion.div
            variants={menuVariants}
            initial="hidden"
            animate="visible"
            exit="exit"
            className="fixed top-0 left-0 w-full bg-[#325343] text-white z-50 shadow-lg rounded-b-3xl"
          >
            <div className="flex justify-between items-center p-4">
              <h2 className="text-xl font-semibold">Menu</h2>
              <button onClick={() => setOpen(false)}>
                <X size={24} />
              </button>
            </div>

            <div className="flex flex-col space-y-3 px-6 pb-6">
              {/* Therapy Dropdown in Mobile */}
              <button
                onClick={() => setTherapyOpen(!therapyOpen)}
                className="flex justify-between items-center hover:text-green-400 transition-colors"
              >
                <span>Therapy</span>
                {therapyOpen ? (
                  <ChevronUp size={20} />
                ) : (
                  <ChevronDown size={20} />
                )}
              </button>

              <AnimatePresence>
                {therapyOpen && (
                  <motion.div
                    initial={{ height: 0, opacity: 0 }}
                    animate={{ height: "auto", opacity: 1 }}
                    exit={{ height: 0, opacity: 0 }}
                    transition={{ duration: 0.3 }}
                    className="pl-4 flex flex-col space-y-2 overflow-hidden"
                  >
                    <Link
                      to="/therapy/single"
                      onClick={() => setOpen(false)}
                      className="hover:text-green-400 transition-colors"
                    >
                      Single Therapy
                    </Link>
                    <Link
                      to="/therapy/couple"
                      onClick={() => setOpen(false)}
                      className="hover:text-green-400 transition-colors"
                    >
                      Couple Therapy
                    </Link>
                    <Link
                      to="/therapy/child"
                      onClick={() => setOpen(false)}
                      className="hover:text-green-400 transition-colors"
                    >
                      Teen Therapy
                    </Link>
                  </motion.div>
                )}
              </AnimatePresence>

              {/* Other Links */}
              <Link
                to="/about"
                onClick={() => setOpen(false)}
                className="hover:text-green-400 transition-colors"
              >
                About
              </Link>
              <Link
                to="/FAQs"
                onClick={() => setOpen(false)}
                className="hover:text-green-400 transition-colors"
              >
                FAQ
              </Link>
              <Link
                to="/contact-us"
                onClick={() => setOpen(false)}
                className="hover:text-green-400 transition-colors"
              >
                Contact
              </Link>

              <button
                onClick={() => {
                  setOpen(false);
                  navigate("/login");
                }}
                className="mt-2 px-4 py-2 rounded-xl bg-green-600 hover:bg-green-700 text-white transition-colors"
              >
                Login
              </button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
