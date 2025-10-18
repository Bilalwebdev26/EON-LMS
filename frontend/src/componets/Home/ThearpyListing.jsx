// import React from "react";
// import individualImg from "../../assets/women.png";
// import couplesImg from "../../assets/couple.png";
// import teenImg from "../../assets/child.png";
// const ThearpyListing = () => {
//   const therapyData = [
//     {
//       name: "Individual therapy",
//       subname: "For myself.",
//       url: "Self Growth",
//       image: individualImg,
//       color: "#39794a",
//     },
//     {
//       name: "Couples therapy",
//       subname: "For me and my partner.",
//       url: "Relationship",
//       image: couplesImg,
//       color: "#457777",
//     },
//     {
//       name: "Teen therapy",
//       subname: "For my child.",
//       url: "Parent Support",
//       image: teenImg,
//       color: "#a75d00",
//     },
//   ];

//   return (
//     <div className="flex items-center justify-between ">
//       {therapyData.map((therapy, index) => (
//         <div className={`w-lg border mb-10 `} style={{ backgroundColor: therapy.color }}>
//           <img src={therapy.image} alt={therapy.name} className="w-50 h-50 object-cover"/>
//         </div>
//       ))}
//       <div className="mb-10"></div>
//     </div>
//   );
// };

// export default ThearpyListing;

// import React from "react";
// import individualImg from "../../assets/women.png";
// import couplesImg from "../../assets/couple.png";
// import teenImg from "../../assets/child.png";

// const TherapyListing = () => {
//   const therapyData = [
//     {
//       name: "Individual",
//       subname: "For myself",
//       url: "//therapy/single",
//       image: individualImg,
//       color: "#39794a",
//     },
//     {
//       name: "Couples",
//       subname: "For me and my partner",
//       url: "//therapy/couple",
//       image: couplesImg,
//       color: "#457777",
//     },
//     {
//       name: "Teen",
//       subname: "For my child",
//       url: "/therapy/child",
//       image: teenImg,
//       color: "#a75d00",
//     },
//   ];

//   return (
//     <div className="flex flex-col md:flex-row items-stretch justify-between gap-6 px-4 md:px-10">
//       {therapyData.map((therapy, index) => (
//         <div
//           key={index}
//           className="flex-1 rounded-xl overflow-hidden shadow-md text-white transition-transform hover:scale-105"
//           style={{ backgroundColor: therapy.color }}
//         >
//           <div className="p-6 flex flex-col justify-between h-full">
//             <div>
//               <h2 className="text-2xl font-semibold mb-2">{therapy.name}</h2>
//               <p className="text-sm opacity-90 mb-4">{therapy.subname}</p>
//             </div>
//             <div className="flex justify-center">
//               <img
//                 src={therapy.image}
//                 alt={therapy.name}
//                 className="w-40 h-40 object-contain"
//               />
//             </div>
//           </div>
//         </div>
//       ))}
//     </div>
//   );
// };

// export default TherapyListing;
// import React from "react";
// import { Link } from "react-router";
// import { ArrowRight } from "lucide-react"; // for arrow icon
// import individualImg from "../../assets/women.png";
// import couplesImg from "../../assets/couple.png";
// import teenImg from "../../assets/child.png";

// const TherapyListing = () => {
//   const therapyData = [
//     {
//       name: "Individual",
//       subname: "For myself",
//       url: "/therapy/single",
//       image: individualImg,
//       color: "#39794a",
//     },
//     {
//       name: "Couples",
//       subname: "For me and my partner",
//       url: "/therapy/couple",
//       image: couplesImg,
//       color: "#457777",
//     },
//     {
//       name: "Teen",
//       subname: "For my child",
//       url: "/therapy/child",
//       image: teenImg,
//       color: "#a75d00",
//     },
//   ];

//   return (
//     <div className="flex flex-col md:flex-row items-stretch justify-between gap-6 px-4 md:px-10">
//       {therapyData.map((therapy, index) => (
//         <div
//           key={index}
//           className="flex-1 rounded-xl overflow-hidden shadow-md text-white transition-transform hover:scale-105"
//           style={{ backgroundColor: therapy.color }}
//         >
//           <div className="p-6 flex flex-row justify-between h-full">
//             <div>
//               <h2 className="text-2xl font-semibold mb-2">{therapy.name}</h2>
//               <p className="text-sm opacity-90 mb-6">{therapy.subname}</p>
//             </div>
//             <div className="">
//               {/* Button with arrow */}
//               <Link
//                 to={therapy.url}
//                 className="inline-flex items-center gap-2 border border-white px-4 py-2 rounded-full text-sm font-medium transition-all hover:bg-white hover:text-black"
//               >
//                 Explore
//                 <ArrowRight
//                   size={16}
//                   className="transition-transform duration-300 group-hover:translate-x-1"
//                 />
//               </Link>
//             </div>

//             <div className="flex justify-center mt-6">
//               <img
//                 src={therapy.image}
//                 alt={therapy.name}
//                 className="w-40 h-40 object-contain"
//               />
//             </div>
//           </div>
//         </div>
//       ))}
//     </div>
//   );
// };

// export default TherapyListing;

// import React from "react";
// import { Link } from "react-router";
// import { ArrowRight } from "lucide-react";
// import individualImg from "../../assets/women.png";
// import couplesImg from "../../assets/couple.png";
// import teenImg from "../../assets/child.png";

// const TherapyListing = () => {
//   const therapyData = [
//     {
//       name: "Individual",
//       subname: "For myself",
//       url: "/therapy/single",
//       image: individualImg,
//       color: "#39794a",
//     },
//     {
//       name: "Couples",
//       subname: "For me and my partner",
//       url: "/therapy/couple",
//       image: couplesImg,
//       color: "#457777",
//     },
//     {
//       name: "Teen",
//       subname: "For my child",
//       url: "/therapy/child",
//       image: teenImg,
//       color: "#a75d00",
//     },
//   ];

//   return (

//     <div className="flex  flex-row items-stretch justify-between gap-6 px-4 md:px-10">
//       {therapyData.map((therapy, index) => (
//         <div
//           key={index}
//           className="flex-1 rounded-xl overflow-hidden shadow-md text-white transition-transform hover:scale-105 mb-10"
//           style={{ backgroundColor: therapy.color }}
//         >
//           {/* inner layout */}
//           <div className="flex flex-col justify-between h-full md:flex-row">
//             {/* left content */}
//             <div className="p-6 flex flex-col justify-between md:w-1/2">
//               <div>
//                 <h2 className="text-2xl font-semibold mb-2">
//                   {therapy.name}
//                 </h2>
//                 <p className="text-sm opacity-90 mb-6">{therapy.subname}</p>
//               </div>
//               {/* button */}
//               <Link
//                 to={therapy.url}
//                 className="inline-flex items-center gap-2 border border-white px-4 py-2 rounded-full text-sm font-medium transition-all hover:bg-white hover:text-black w-fit"
//               >
//                 Explore
//                 <ArrowRight
//                   size={16}
//                   className="transition-transform duration-300 group-hover:translate-x-1"
//                 />
//               </Link>
//             </div>

//             {/* right image */}
//             <div className="flex justify-center items-end md:w-1/2 p-4">
//               <img
//                 src={therapy.image}
//                 alt={therapy.name}
//                 className="w-44 h-auto object-contain md:w-52"
//               />
//             </div>
//           </div>
//         </div>
//       ))}
//     </div>
//   );
// };

// export default TherapyListing;

import React from "react";
import { Link } from "react-router";
import { ArrowRight } from "lucide-react";
import individualImg from "../../assets/women.png";
import couplesImg from "../../assets/couple.png";
import teenImg from "../../assets/child.png";

const TherapyListing = () => {
  const therapyData = [
    {
      name: "Individual",
      subname: "For myself",
      url: "/therapy/single",
      image: individualImg,
      color: "#39794a",
    },
    {
      name: "Couples",
      subname: "For me and my partner",
      url: "/therapy/couple",
      image: couplesImg,
      color: "#457777",
    },
    {
      name: "Teen",
      subname: "For my child",
      url: "/therapy/child",
      image: teenImg,
      color: "#a75d00",
    },
  ];

  return (
    <div className="flex flex-col lg:flex-row  justify-between gap-4 px-4 md:px-10 bg-[#325343]">
      {therapyData.map((therapy, index) => (
        // <Link to={therapy.url}>
        <div
          key={index}
          className="w-full xl:flex-1 h-40 md:h-54 rounded-2xl  shadow-md text-white transition-transform hover:scale-105"
          style={{ backgroundColor: therapy.color }}
        >
          <div className="flex flex-row justify-between items-center h-full">
            {/* Left section */}
            <div className="p-2 sm:p-8 flex flex-col justify-center ">
              <h2 className="text-2xl font-semibold mb-2">{therapy.name}</h2>
              <p className="text-sm opacity-90 mb-4">{therapy.subname}</p>
              <Link className="px-1 py-1 border rounded-2xl flex items-center justify-center" to={therapy.url}>
                <span>For More</span>
                <ArrowRight size={16} />
              </Link>
            </div>

            {/* Right section (Image) */}
            <div className=" flex justify-center items-end  ">
              <img
                src={therapy.image}
                alt={therapy.name}
                className="w-36 sm:w-40 md:w-44  object-cover"
              />
            </div>
            
          </div>
        </div>
        // </Link>
      ))}
    </div>
  );
};

export default TherapyListing;

// import React from "react";
// import { Link } from "react-router-dom";
// import { ArrowRight } from "lucide-react";
// import individualImg from "../../assets/women.png";
// import couplesImg from "../../assets/couple.png";
// import teenImg from "../../assets/child.png";

// const TherapyListing = () => {
//   const therapyData = [
//     {
//       name: "Individual",
//       subname: "For myself",
//       url: "/therapy/single",
//       image: individualImg,
//       color: "#39794a",
//     },
//     {
//       name: "Couples",
//       subname: "For me and my partner",
//       url: "/therapy/couple",
//       image: couplesImg,
//       color: "#457777",
//     },
//     {
//       name: "Teen",
//       subname: "For my child",
//       url: "/therapy/child",
//       image: teenImg,
//       color: "#a75d00",
//     },
//   ];

//   return (
//     <div className="flex items-stretch justify-between gap-6 px-4 md:px-10 overflow-x-auto">
//       {therapyData.map((therapy, index) => (
//         <div
//           key={index}
//           className="min-w-[300px] flex-1 rounded-2xl overflow-hidden shadow-md text-white transition-transform hover:scale-105"
//           style={{ backgroundColor: therapy.color }}
//         >
//           <div className="flex flex-col sm:flex-row justify-between items-center h-full">
//             {/* Left section */}
//             <div className="p-6 sm:p-8 flex flex-col justify-center">
//               <h2 className="text-2xl font-semibold mb-2">{therapy.name}</h2>
//               <p className="text-sm opacity-90 mb-4">{therapy.subname}</p>

//               <Link
//                 to={therapy.url}
//                 className="inline-flex items-center gap-2 border border-white px-4 py-2 rounded-full text-sm font-medium transition-all hover:bg-white hover:text-black"
//               >
//                 For more
//                 <ArrowRight size={16} />
//               </Link>
//             </div>

//             {/* Right section (Image) */}
//             <div className="w-full sm:w-1/2 flex justify-center items-end p-4">
//               <img
//                 src={therapy.image}
//                 alt={therapy.name}
//                 className="w-40 sm:w-44 md:w-48 h-auto object-contain"
//               />
//             </div>
//           </div>
//         </div>
//       ))}
//     </div>
//   );
// };

// export default TherapyListing;
