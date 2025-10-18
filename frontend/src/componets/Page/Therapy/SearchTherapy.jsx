// // // import React, { useState } from "react";
// // // import { Search } from "lucide-react";
// // // import { motion } from "framer-motion";
// // // import individualImg from "../../../assets/women.png"
// // // import couplesImg from "../../../assets/couple.png"
// // // import teenImg from "../../../assets/child.png"

// // // // Therapy data (example)
// // // const therapyList = [
// // //   {
// // //     name: "Individual Therapy",
// // //     subname: "For personal growth and self-understanding",
// // //     tag: "Self Growth",
// // //     image: individualImg,
// // //      url: "/therapy/single",
// // //   },
// // //   {
// // //     name: "Couple Therapy",
// // //     subname: "For relationship healing and understanding",
// // //     tag: "Relationship",
// // //     image: couplesImg,
// // //      url: "/therapy/couple",
// // //   },
// // //   {
// // //     name: "Teen Therapy",
// // //     subname: "Support for young minds navigating challenges",
// // //     tag: "Youth Support",
// // //     image: teenImg,
// // //      url: "/therapy/child",
// // //   },
// // //   {
// // //     name: "Family Therapy",
// // //     subname: "Strengthening family communication and harmony",
// // //     tag: "Family Care",
// // //     image: couplesImg,
// // //      url: "/therapy/family",
// // //   },
// // // ];

// // // const AllTherapies = () => {
// // //   const [search, setSearch] = useState("");

// // //   const filtered = therapyList.filter(
// // //     (item) =>
// // //       item.name.toLowerCase().includes(search.toLowerCase()) ||
// // //       item.tag.toLowerCase().includes(search.toLowerCase())
// // //   );

// // //   return (
// // //     <div className="min-h-screen bg-[#325343] text-white px-4 py-10">
// // //       <div className="max-w-6xl mx-auto">
// // //         {/* Heading */}
// // //         <h1 className="text-3xl sm:text-4xl font-semibold text-center mb-6">
// // //           Explore Our Therapies
// // //         </h1>
// // //         <p className="text-center text-gray-200 mb-8">
// // //           Find the right therapy tailored to your needs and goals.
// // //         </p>

// // //         {/* Search Bar */}
// // //         <div className="flex items-center bg-white rounded-full px-4 py-2 w-full sm:w-1/2 mx-auto mb-10">
// // //           <Search className="text-gray-500 mr-2" size={20} />
// // //           <input
// // //             type="text"
// // //             placeholder="Search therapy by name or tag..."
// // //             className="flex-1 text-gray-700 focus:outline-none"
// // //             value={search}
// // //             onChange={(e) => setSearch(e.target.value)}
// // //           />
// // //         </div>

// // //         {/* Therapy Cards Grid */}
// // //         <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-8">
// // //           {filtered.length > 0 ? (
// // //             filtered.map((item, index) => (
// // //               <motion.div
// // //                 key={index}
// // //                 initial={{ opacity: 0, y: 20 }}
// // //                 animate={{ opacity: 1, y: 0 }}
// // //                 transition={{ duration: 0.4, delay: index * 0.1 }}
// // //                 className="bg-white text-gray-800 rounded-2xl overflow-hidden shadow-lg hover:shadow-xl transition-all duration-300"
// // //               >
// // //                 <img
// // //                   src={item.image}
// // //                   alt={item.name}
// // //                   className="w-full h-48 object-cover"
// // //                 />
// // //                 <div className="p-4 space-y-2">
// // //                   <h3 className="text-xl font-semibold">{item.name}</h3>
// // //                   <p className="text-gray-600 text-sm">{item.subname}</p>
// // //                   <span className="inline-block mt-2 text-sm font-medium bg-[#325343] text-white px-3 py-1 rounded-full">
// // //                     {item.tag}
// // //                   </span>
// // //                 </div>
// // //               </motion.div>
// // //             ))
// // //           ) : (
// // //             <p className="col-span-full text-center text-gray-200">
// // //               No therapies found for your search.
// // //             </p>
// // //           )}
// // //         </div>
// // //       </div>
// // //     </div>
// // //   );
// // // };

// // // export default AllTherapies;

// // import React, { useState } from "react";
// // import { Search } from "lucide-react";
// // import { motion } from "framer-motion";
// // import { useNavigate } from "react-router";
// // import individualImg from "../../../assets/women.png";
// // import couplesImg from "../../../assets/couple.png";
// // import teenImg from "../../../assets/child.png";

// // // Therapy data
// // const therapyList = [
// //   {
// //     name: "Individual Therapy",
// //     subname: "For personal growth and self-understanding",
// //     tag: "Self Growth",
// //     image: individualImg,
// //     url: "/therapy/single",
// //   },
// //   {
// //     name: "Couple Therapy",
// //     subname: "For relationship healing and understanding",
// //     tag: "Relationship",
// //     image: couplesImg,
// //     url: "/therapy/couple",
// //   },
// //   {
// //     name: "Teen Therapy",
// //     subname: "Support for young minds navigating challenges",
// //     tag: "Youth Support",
// //     image: teenImg,
// //     url: "/therapy/child",
// //   },
// //   {
// //     name: "Family Therapy",
// //     subname: "Strengthening family communication and harmony",
// //     tag: "Family Care",
// //     image: couplesImg,
// //     url: "/therapy/family",
// //   },
// // ];

// // const AllTherapies = () => {
// //   const [search, setSearch] = useState("");
// //   const navigate = useNavigate();

// //   const filtered = therapyList.filter(
// //     (item) =>
// //       item.name.toLowerCase().includes(search.toLowerCase()) ||
// //       item.tag.toLowerCase().includes(search.toLowerCase())
// //   );

// //   return (
// //     <div className="min-h-screen bg-[#325343] text-white px-4 py-12 font-poppins">
// //       <div className="max-w-6xl mx-auto">
// //         {/* Heading */}
// //         <div className="text-center mb-8">
// //           <h1 className="text-4xl sm:text-5xl font-semibold tracking-wide mb-3">
// //             Explore Our <span className="text-green-200">Therapies</span>
// //           </h1>
// //           <p className="text-gray-200 text-base">
// //             Find the right therapy tailored to your needs and goals.
// //           </p>
// //         </div>

// //         {/* Search Bar */}
// //         <div className="relative w-full sm:w-1/2 mx-auto mb-14">
// //           <Search
// //             className="absolute left-4 top-1/2 transform -translate-y-1/2 text-gray-500"
// //             size={20}
// //           />
// //           <input
// //             type="text"
// //             placeholder="Search therapy by name or tag..."
// //             className="w-full bg-white/90 text-gray-800 rounded-full pl-12 pr-4 py-3 shadow-md focus:ring-2 focus:ring-green-400 focus:outline-none placeholder-gray-500 transition-all duration-200"
// //             value={search}
// //             onChange={(e) => setSearch(e.target.value)}
// //           />
// //         </div>

// //         {/* Therapy Cards Grid */}
// //         <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-10">
// //           {filtered.length > 0 ? (
// //             filtered.map((item, index) => (
// //               <motion.div
// //                 key={index}
// //                 initial={{ opacity: 0, y: 20 }}
// //                 animate={{ opacity: 1, y: 0 }}
// //                 transition={{ duration: 0.4, delay: index * 0.1 }}
// //                 className="bg-white rounded-3xl overflow-hidden shadow-lg hover:shadow-2xl transition-all duration-300 group"
// //               >
// //                 {/* Image Section */}
// //                 <div
// //                   className="relative cursor-pointer"
// //                   onClick={() => navigate(item.url)}
// //                 >
// //                   <img
// //                     src={item.image}
// //                     alt={item.name}
// //                     className="w-full h-52 object-cover transition-transform duration-500"
// //                   />
// //                   <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent opacity-0 group-hover:opacity-100 transition-all duration-300 rounded-t-3xl" />
// //                 </div>

// //                 {/* Content Section */}
// //                 <div className="p-5 text-gray-800 flex flex-col justify-between h-[210px]">
// //                   <div>
// //                     <h3 className="text-xl font-semibold mb-1">{item.name}</h3>
// //                     <p className="text-gray-600 text-sm mb-3">{item.subname}</p>
// //                     <span className="inline-block text-xs font-medium bg-[#325343] text-white px-3 py-1 rounded-full">
// //                       {item.tag}
// //                     </span>
// //                   </div>

// //                   {/* Purchase Button */}
// //                   <button
// //                     onClick={() => navigate(item.url)}
// //                     className="w-full mt-4 bg-gradient-to-r from-green-600 to-green-700 text-white py-2 rounded-full font-medium hover:from-green-700 hover:to-green-800 transition-all duration-300"
// //                   >
// //                     Purchase this Course
// //                   </button>
// //                 </div>
// //               </motion.div>
// //             ))
// //           ) : (
// //             <p className="col-span-full text-center text-gray-200 text-lg">
// //               No therapies found for your search.
// //             </p>
// //           )}
// //         </div>
// //       </div>
// //     </div>
// //   );
// // };

// // export default AllTherapies;

// import React, { useState } from "react";
// import { Search, ArrowRight, CheckCircle } from "lucide-react";

// // Professional therapy images
// const therapyList = [
//   {
//     name: "Individual Therapy",
//     subname: "Evidence-based treatment for personal growth and mental wellness",
//     tag: "Self Growth",
//     image: "https://images.unsplash.com/photo-1573497019940-1c28c88b4f3e?w=800&h=600&fit=crop&q=80",
//     url: "/therapy/single",
//     sessions: "16 sessions",
//     duration: "8 weeks",
//     price: "$149",
//   },
//   {
//     name: "Couples Therapy",
//     subname: "Strengthen your relationship through guided professional support",
//     tag: "Relationship",
//     image: "https://images.unsplash.com/photo-1516589178581-6cd7833ae3b2?w=800&h=600&fit=crop&q=80",
//     url: "/therapy/couple",
//     sessions: "20 sessions",
//     duration: "10 weeks",
//     price: "$199",
//   },
//   {
//     name: "Teen Therapy",
//     subname: "Specialized support for adolescents navigating life's challenges",
//     tag: "Youth Support",
//     image: "https://images.unsplash.com/photo-1503454537195-1dcabb73ffb9?w=800&h=600&fit=crop&q=80",
//     url: "/therapy/child",
//     sessions: "12 sessions",
//     duration: "6 weeks",
//     price: "$129",
//   },
//   {
//     name: "Family Therapy",
//     subname: "Build stronger family bonds through effective communication",
//     tag: "Family Care",
//     image: "https://images.unsplash.com/photo-1511895426328-dc8714191300?w=800&h=600&fit=crop&q=80",
//     url: "/therapy/family",
//     sessions: "24 sessions",
//     duration: "12 weeks",
//     price: "$249",
//   },
// ];

// const AllTherapies = () => {
//   const [search, setSearch] = useState("");
//   const [hoveredCard, setHoveredCard] = useState(null);

//   const filtered = therapyList.filter(
//     (item) =>
//       item.name.toLowerCase().includes(search.toLowerCase()) ||
//       item.tag.toLowerCase().includes(search.toLowerCase())
//   );

//   const handleNavigate = (url) => {
//     window.location.href = url;
//   };

//   return (
//     <div className="min-h-screen bg-gradient-to-br from-slate-50 via-white to-emerald-50">
//       {/* Header Section */}
//       <div className="bg-gradient-to-r from-emerald-700 to-teal-600 text-white py-20 px-4">
//         <div className="max-w-6xl mx-auto text-center">
//           <h1 className="text-5xl sm:text-6xl font-bold mb-4 tracking-tight">
//             Professional Therapy Services
//           </h1>
//           <p className="text-xl text-emerald-50 max-w-2xl mx-auto mb-8">
//             Connect with licensed therapists and begin your journey toward mental wellness
//           </p>
          
//           {/* Search Bar */}
//           <div className="relative w-full max-w-2xl mx-auto">
//             <Search
//               className="absolute left-6 top-1/2 transform -translate-y-1/2 text-gray-400"
//               size={22}
//             />
//             <input
//               type="text"
//               placeholder="Search by therapy type or focus area..."
//               className="w-full bg-white text-gray-800 rounded-2xl pl-16 pr-6 py-5 shadow-xl focus:ring-4 focus:ring-emerald-300 focus:outline-none placeholder-gray-400 transition-all duration-200 text-lg"
//               value={search}
//               onChange={(e) => setSearch(e.target.value)}
//             />
//           </div>
//         </div>
//       </div>

//       {/* Main Content */}
//       <div className="max-w-7xl mx-auto px-4 py-16">
//         {/* Benefits Banner */}
//         <div className="grid sm:grid-cols-3 gap-6 mb-16">
//           <div className="bg-white rounded-2xl p-6 shadow-lg border border-gray-100 text-center">
//             <div className="w-14 h-14 bg-emerald-100 rounded-full flex items-center justify-center mx-auto mb-4">
//               <CheckCircle className="text-emerald-600" size={28} />
//             </div>
//             <h3 className="font-bold text-gray-900 mb-2">Licensed Professionals</h3>
//             <p className="text-gray-600 text-sm">All therapists are certified and highly experienced</p>
//           </div>
//           <div className="bg-white rounded-2xl p-6 shadow-lg border border-gray-100 text-center">
//             <div className="w-14 h-14 bg-emerald-100 rounded-full flex items-center justify-center mx-auto mb-4">
//               <CheckCircle className="text-emerald-600" size={28} />
//             </div>
//             <h3 className="font-bold text-gray-900 mb-2">Flexible Scheduling</h3>
//             <p className="text-gray-600 text-sm">Sessions available 7 days a week at your convenience</p>
//           </div>
//           <div className="bg-white rounded-2xl p-6 shadow-lg border border-gray-100 text-center">
//             <div className="w-14 h-14 bg-emerald-100 rounded-full flex items-center justify-center mx-auto mb-4">
//               <CheckCircle className="text-emerald-600" size={28} />
//             </div>
//             <h3 className="font-bold text-gray-900 mb-2">100% Confidential</h3>
//             <p className="text-gray-600 text-sm">HIPAA-compliant secure platform for your privacy</p>
//           </div>
//         </div>

//         {/* Therapy Cards Grid */}
//         <div className="grid sm:grid-cols-2 lg:grid-cols-2 gap-8">
//           {filtered.length > 0 ? (
//             filtered.map((item, index) => (
//               <div
//                 key={index}
//                 onMouseEnter={() => setHoveredCard(index)}
//                 onMouseLeave={() => setHoveredCard(null)}
//                 className="bg-white rounded-3xl overflow-hidden shadow-lg hover:shadow-2xl transition-all duration-500 border border-gray-100 group"
//               >
//                 {/* Image Section */}
//                 <div className="relative h-72 overflow-hidden">
//                   <img
//                     src={item.image}
//                     alt={item.name}
//                     className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
//                   />
//                   <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/30 to-transparent" />
                  
//                   {/* Tag Overlay */}
//                   <div className="absolute top-6 left-6">
//                     <span className="inline-block text-sm font-semibold bg-white/95 text-emerald-700 px-4 py-2 rounded-full shadow-lg">
//                       {item.tag}
//                     </span>
//                   </div>

//                   {/* Price Badge */}
//                   <div className="absolute top-6 right-6">
//                     <div className="bg-emerald-600 text-white px-5 py-2 rounded-full font-bold text-lg shadow-xl">
//                       {item.price}
//                     </div>
//                   </div>

//                   {/* Bottom Info */}
//                   <div className="absolute bottom-6 left-6 right-6">
//                     <h3 className="text-3xl font-bold text-white mb-2">{item.name}</h3>
//                     <div className="flex gap-4 text-sm text-white/90">
//                       <span className="flex items-center gap-1">
//                         <span className="w-1.5 h-1.5 bg-white rounded-full"></span>
//                         {item.duration}
//                       </span>
//                       <span className="flex items-center gap-1">
//                         <span className="w-1.5 h-1.5 bg-white rounded-full"></span>
//                         {item.sessions}
//                       </span>
//                     </div>
//                   </div>
//                 </div>

//                 {/* Content Section */}
//                 <div className="p-8">
//                   <p className="text-gray-700 text-base mb-6 leading-relaxed">
//                     {item.subname}
//                   </p>

//                   <div className="flex flex-col gap-3">
//                     {/* View Details Button */}
//                     <button
//                       onClick={() => handleNavigate(item.url)}
//                       className="w-full bg-gradient-to-r from-emerald-600 to-teal-600 text-white py-4 rounded-xl font-bold text-lg hover:from-emerald-700 hover:to-teal-700 transition-all duration-300 shadow-lg hover:shadow-xl transform hover:scale-[1.02] flex items-center justify-center gap-2"
//                     >
//                       View Program Details
//                       <ArrowRight size={20} />
//                     </button>

//                     {/* Quick Info */}
//                     <div className="text-center text-sm text-gray-500 pt-2">
//                       30-day money-back guarantee • Cancel anytime
//                     </div>
//                   </div>
//                 </div>
//               </div>
//             ))
//           ) : (
//             <div className="col-span-full text-center py-20">
//               <div className="text-gray-400 mb-4">
//                 <Search size={64} className="mx-auto" />
//               </div>
//               <p className="text-gray-600 text-lg font-medium">
//                 No therapies found matching "{search}"
//               </p>
//               <p className="text-gray-500 mt-2">
//                 Try adjusting your search or browse all our therapy options
//               </p>
//             </div>
//           )}
//         </div>

//         {/* Bottom CTA Section */}
//         <div className="mt-20 bg-gradient-to-r from-emerald-700 to-teal-600 rounded-3xl p-12 text-center text-white shadow-2xl">
//           <h2 className="text-4xl font-bold mb-4">Not sure which therapy is right for you?</h2>
//           <p className="text-xl text-emerald-50 mb-8 max-w-2xl mx-auto">
//             Schedule a free 15-minute consultation with one of our specialists to find the perfect fit
//           </p>
//           <button className="bg-white text-emerald-700 px-10 py-4 rounded-xl font-bold text-lg hover:bg-emerald-50 transition-all duration-300 shadow-xl transform hover:scale-105">
//             Book Free Consultation
//           </button>
//         </div>
//       </div>
//     </div>
//   );
// };

// export default AllTherapies;
import React, { useState } from "react";
import { Search, ArrowRight, Shield, Clock, Award, CheckCircle2, Star, Calendar } from "lucide-react";

const therapyList = [
  {
    name: "Individual Therapy",
    subname: "One-on-one sessions with board-certified therapists specializing in evidence-based treatment modalities",
    tag: "Personal Development",
    image: "https://images.unsplash.com/photo-1573497019940-1c28c88b4f3e?w=800&h=600&fit=crop&q=80",
    url: "/therapy/single",
    sessions: "16 Sessions",
    duration: "8 Weeks",
    price: 149,
    rating: 4.9,
    reviews: 324,
    features: ["CBT & DBT Approaches", "24/7 Support Access", "Progress Tracking"],
  },
  {
    name: "Couples Therapy",
    subname: "Relationship counseling with Gottman Method certified therapists to strengthen your partnership",
    tag: "Relationship Counseling",
    image: "https://images.unsplash.com/photo-1516589178581-6cd7833ae3b2?w=800&h=600&fit=crop&q=80",
    url: "/therapy/couple",
    sessions: "20 Sessions",
    duration: "10 Weeks",
    price: 199,
    rating: 4.8,
    reviews: 256,
    features: ["Joint & Individual Sessions", "Communication Tools", "Conflict Resolution"],
  },
  {
    name: "Teen Therapy",
    subname: "Adolescent-focused therapy with specialists trained in youth mental health and development",
    tag: "Adolescent Care",
    image: "https://images.unsplash.com/photo-1503454537195-1dcabb73ffb9?w=800&h=600&fit=crop&q=80",
    url: "/therapy/child",
    sessions: "12 Sessions",
    duration: "6 Weeks",
    price: 129,
    rating: 4.9,
    reviews: 189,
    features: ["Parent Consultations", "School Coordination", "Age-Appropriate Methods"],
  },
  {
    name: "Family Therapy",
    subname: "Systemic family therapy to improve communication and resolve conflicts across all generations",
    tag: "Family Systems",
    image: "https://images.unsplash.com/photo-1511895426328-dc8714191300?w=800&h=600&fit=crop&q=80",
    url: "/therapy/family",
    sessions: "24 Sessions",
    duration: "12 Weeks",
    price: 249,
    rating: 4.7,
    reviews: 142,
    features: ["Multi-Generational Approach", "Family Workbooks", "Flexible Scheduling"],
  },
];

const AllTherapies = () => {
  const [search, setSearch] = useState("");
  const [selectedCategory, setSelectedCategory] = useState("All");

  const categories = ["All", "Personal Development", "Relationship Counseling", "Adolescent Care", "Family Systems"];

  const filtered = therapyList.filter((item) => {
    const matchesSearch = 
      item.name.toLowerCase().includes(search.toLowerCase()) ||
      item.tag.toLowerCase().includes(search.toLowerCase()) ||
      item.subname.toLowerCase().includes(search.toLowerCase());
    
    const matchesCategory = selectedCategory === "All" || item.tag === selectedCategory;
    
    return matchesSearch && matchesCategory;
  });

  const handleNavigate = (url) => {
    window.location.href = url;
  };

  return (
    <div className="min-h-screen bg-slate-50">
      {/* Premium Header */}
      <div className="bg-gradient-to-br from-slate-900 via-slate-800 to-emerald-900 text-white">
        <div className="max-w-7xl mx-auto px-6 py-5">
          {/* Top Bar */}
          <div className="flex items-center justify-between mb-12">
            <div className="flex items-center gap-3">
              <div className="w-12 h-12 bg-emerald-500 rounded-lg flex items-center justify-center">
                <Shield className="text-white" size={24} />
              </div>
              <div>
                <p className="text-sm text-emerald-200">HIPAA Compliant</p>
                <p className="text-xs text-slate-300">Your privacy guaranteed</p>
              </div>
            </div>
            <div className="hidden md:flex items-center gap-8 text-sm">
              <div className="flex items-center gap-2">
                <Award className="text-emerald-400" size={18} />
                <span className="text-slate-200">Licensed Therapists</span>
              </div>
              <div className="flex items-center gap-2">
                <Clock className="text-emerald-400" size={18} />
                <span className="text-slate-200">Flexible Hours</span>
              </div>
            </div>
          </div>

          {/* Main Header */}
          <div className="text-center max-w-4xl mx-auto">
            <h1 className="text-5xl md:text-6xl font-bold mb-6 leading-tight">
              Professional Mental Health
              <span className="block text-emerald-400 mt-2">Therapy Services</span>
            </h1>
            <p className="text-xl text-slate-300 mb-10 leading-relaxed">
              Connect with board-certified therapists and begin your personalized journey toward lasting mental wellness and emotional growth
            </p>

            {/* Enhanced Search */}
            <div className="relative max-w-3xl mx-auto mb-8">
              <Search className="absolute left-6 top-1/2 transform -translate-y-1/2 text-slate-400" size={22} />
              <input
                type="text"
                placeholder="Search by therapy type, specialization, or concern..."
                className="w-full bg-white text-slate-800 rounded-2xl pl-16 pr-6 py-5 shadow-2xl focus:ring-4 focus:ring-emerald-400 focus:outline-none placeholder-slate-400 text-lg border-2 border-transparent focus:border-emerald-400 transition-all duration-300"
                value={search}
                onChange={(e) => setSearch(e.target.value)}
              />
            </div>

            {/* Category Filters */}
            <div className="flex flex-wrap justify-center gap-3">
              {categories.map((cat) => (
                <button
                  key={cat}
                  onClick={() => setSelectedCategory(cat)}
                  className={`px-6 py-2.5 rounded-full text-sm font-semibold transition-all duration-300 ${
                    selectedCategory === cat
                      ? "bg-emerald-500 text-white shadow-lg"
                      : "bg-white/10 text-white hover:bg-white/20 backdrop-blur-sm"
                  }`}
                >
                  {cat}
                </button>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* Trust Indicators */}
      <div className="bg-white border-y border-slate-200">
        <div className="max-w-7xl mx-auto px-6 py-8">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8 text-center">
            <div>
              <div className="text-3xl font-bold text-emerald-600 mb-1">10,000+</div>
              <div className="text-sm text-slate-600">Sessions Completed</div>
            </div>
            <div>
              <div className="text-3xl font-bold text-emerald-600 mb-1">98%</div>
              <div className="text-sm text-slate-600">Client Satisfaction</div>
            </div>
            <div>
              <div className="text-3xl font-bold text-emerald-600 mb-1">50+</div>
              <div className="text-sm text-slate-600">Licensed Therapists</div>
            </div>
            <div>
              <div className="text-3xl font-bold text-emerald-600 mb-1">24/7</div>
              <div className="text-sm text-slate-600">Support Available</div>
            </div>
          </div>
        </div>
      </div>

      {/* Main Content */}
      <div className="max-w-7xl mx-auto px-6 py-16">
        {/* Results Header */}
        <div className="flex items-center justify-between mb-10">
          <div>
            <h2 className="text-3xl font-bold text-slate-900 mb-2">
              {selectedCategory === "All" ? "All Programs" : selectedCategory}
            </h2>
            <p className="text-slate-600">
              {filtered.length} {filtered.length === 1 ? "program" : "programs"} available
            </p>
          </div>
        </div>

        {/* Therapy Cards */}
        <div className="grid lg:grid-cols-2 gap-8">
          {filtered.length > 0 ? (
            filtered.map((item, index) => (
              <div
                key={index}
                className="bg-white rounded-3xl overflow-hidden shadow-xl hover:shadow-2xl transition-all duration-500 border border-slate-200 group"
              >
                <div className="flex flex-col md:flex-row">
                  {/* Image Section */}
                  <div className="relative md:w-2/5 h-64 md:h-auto overflow-hidden">
                    <img
                      src={item.image}
                      alt={item.name}
                      className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                    />
                    <div className="absolute inset-0 bg-gradient-to-br from-slate-900/60 to-emerald-900/60" />
                    
                    {/* Rating Badge */}
                    <div className="absolute top-4 right-4 bg-white rounded-full px-3 py-1.5 flex items-center gap-1 shadow-lg">
                      <Star className="text-amber-400 fill-amber-400" size={16} />
                      <span className="font-bold text-slate-900 text-sm">{item.rating}</span>
                      <span className="text-slate-500 text-xs">({item.reviews})</span>
                    </div>

                    {/* Price Badge */}
                    <div className="absolute bottom-4 left-4">
                      <div className="bg-emerald-500 text-white px-5 py-2 rounded-full shadow-xl">
                        <div className="flex items-baseline gap-1">
                          <span className="text-2xl font-bold">${item.price}</span>
                          <span className="text-sm opacity-90">total</span>
                        </div>
                      </div>
                    </div>
                  </div>

                  {/* Content Section */}
                  <div className="md:w-3/5 p-8 flex flex-col justify-between">
                    <div>
                      {/* Tag */}
                      <div className="inline-block bg-emerald-50 text-emerald-700 px-4 py-1.5 rounded-full text-xs font-semibold mb-4 border border-emerald-200">
                        {item.tag}
                      </div>

                      {/* Title & Description */}
                      <h3 className="text-2xl font-bold text-slate-900 mb-3">{item.name}</h3>
                      <p className="text-slate-600 mb-6 leading-relaxed">
                        {item.subname}
                      </p>

                      {/* Program Details */}
                      <div className="flex flex-wrap gap-4 mb-6">
                        <div className="flex items-center gap-2 text-sm text-slate-700">
                          <Calendar className="text-emerald-600" size={18} />
                          <span className="font-medium">{item.duration}</span>
                        </div>
                        <div className="flex items-center gap-2 text-sm text-slate-700">
                          <Clock className="text-emerald-600" size={18} />
                          <span className="font-medium">{item.sessions}</span>
                        </div>
                      </div>

                      {/* Features */}
                      <div className="space-y-2 mb-6">
                        {item.features.map((feature, idx) => (
                          <div key={idx} className="flex items-center gap-2">
                            <CheckCircle2 className="text-emerald-600 flex-shrink-0" size={18} />
                            <span className="text-sm text-slate-700">{feature}</span>
                          </div>
                        ))}
                      </div>
                    </div>

                    {/* CTA Button */}
                    <button
                      onClick={() => handleNavigate(item.url)}
                      className="w-full bg-gradient-to-r from-emerald-600 to-teal-600 text-white py-4 rounded-xl font-bold text-base hover:from-emerald-700 hover:to-teal-700 transition-all duration-300 shadow-lg hover:shadow-xl flex items-center justify-center gap-2 group"
                    >
                      View Program Details
                      <ArrowRight size={20} className="group-hover:translate-x-1 transition-transform" />
                    </button>
                  </div>
                </div>
              </div>
            ))
          ) : (
            <div className="col-span-full text-center py-20 bg-white rounded-3xl shadow-lg">
              <div className="text-slate-300 mb-4">
                <Search size={64} className="mx-auto" />
              </div>
              <h3 className="text-2xl font-bold text-slate-900 mb-2">No programs found</h3>
              <p className="text-slate-600 mb-6">
                We couldn't find any programs matching "{search}"
              </p>
              <button
                onClick={() => {
                  setSearch("");
                  setSelectedCategory("All");
                }}
                className="bg-emerald-600 text-white px-8 py-3 rounded-xl font-semibold hover:bg-emerald-700 transition-all"
              >
                Clear Filters
              </button>
            </div>
          )}
        </div>

        {/* Bottom CTA Section */}
        <div className="mt-20 bg-gradient-to-br from-slate-900 to-emerald-900 rounded-3xl p-12 text-white shadow-2xl relative overflow-hidden">
          <div className="absolute inset-0 bg-[url('data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iNjAiIGhlaWdodD0iNjAiIHhtbG5zPSJodHRwOi8vd3d3LnczLm9yZy8yMDAwL3N2ZyI+PGRlZnM+PHBhdHRlcm4gaWQ9ImdyaWQiIHdpZHRoPSI2MCIgaGVpZ2h0PSI2MCIgcGF0dGVyblVuaXRzPSJ1c2VyU3BhY2VPblVzZSI+PHBhdGggZD0iTSAxMCAwIEwgMCAwIDAgMTAiIGZpbGw9Im5vbmUiIHN0cm9rZT0id2hpdGUiIHN0cm9rZS1vcGFjaXR5PSIwLjA1IiBzdHJva2Utd2lkdGg9IjEiLz48L3BhdHRlcm4+PC9kZWZzPjxyZWN0IHdpZHRoPSIxMDAlIiBoZWlnaHQ9IjEwMCUiIGZpbGw9InVybCgjZ3JpZCkiLz48L3N2Zz4=')] opacity-30"></div>
          
          <div className="relative z-10 text-center max-w-3xl mx-auto">
            <h2 className="text-4xl font-bold mb-4">Still Deciding Which Program is Right for You?</h2>
            <p className="text-xl text-emerald-100 mb-8 leading-relaxed">
              Schedule a complimentary 15-minute consultation with one of our licensed mental health specialists to discuss your unique needs and goals
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <button className="bg-white text-slate-900 px-10 py-4 rounded-xl font-bold text-lg hover:bg-emerald-50 transition-all duration-300 shadow-xl hover:shadow-2xl transform hover:scale-105">
                Book Free Consultation
              </button>
              <button className="border-2 border-white text-white px-10 py-4 rounded-xl font-bold text-lg hover:bg-white/10 transition-all duration-300">
                Download Brochure
              </button>
            </div>
            <p className="text-sm text-emerald-200 mt-6">
              ✓ No commitment required  •  ✓ 100% confidential  •  ✓ Available 7 days a week
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default AllTherapies;