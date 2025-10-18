import React, { useEffect, useState } from "react";
import {
  ChevronLeft,
  ChevronRight,
  Check,
  Clock,
  Users,
  Award,
  Star,
  Shield,
  Video,
  FileText,
  Calendar,
  Home,
} from "lucide-react";
import Header from "../../common/Header";
import { useNavigate } from "react-router";

const therapyData = {
  single: {
    name: "Individual Therapy",
    subtitle: "Transform Your Life Through Personalized Support",
    price: 149,
    duration: "8 weeks",
    sessions: "16 sessions",
    rating: 4.9,
    reviews: 324,
    images: [
      "https://images.unsplash.com/photo-1573497019940-1c28c88b4f3e?w=1200&h=600&fit=crop&q=80",
      "https://images.unsplash.com/photo-1551836022-d5d88e9218df?w=1200&h=600&fit=crop&q=80",
      "https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?w=1200&h=600&fit=crop&q=80",
      "https://images.unsplash.com/photo-1573497491208-6b1acb260507?w=1200&h=600&fit=crop&q=80",
    ],
    description:
      "Our individual therapy program is designed to help you navigate life's challenges, understand yourself better, and develop strategies for personal growth. Work one-on-one with licensed, experienced therapists who specialize in various areas of mental health and wellbeing. This comprehensive program combines evidence-based therapeutic approaches with personalized care to support your journey toward emotional wellness and self-discovery.",
    overview: {
      format: "One-on-one virtual sessions",
      availability: "Flexible scheduling 7 days/week",
      materials: "Comprehensive workbooks & resources",
      support: "24/7 messaging support between sessions",
    },
    modules: [
      {
        title: "Self-Discovery & Awareness",
        description:
          "Build a foundation of self-understanding and emotional intelligence",
        topics: [
          "Understanding your emotions and triggers",
          "Identifying core values and beliefs",
          "Building authentic self-esteem",
          "Mindfulness and meditation practices",
        ],
      },
      {
        title: "Emotional Regulation",
        description:
          "Develop skills to manage stress, anxiety, and emotional responses",
        topics: [
          "Managing anxiety and stress effectively",
          "Healthy coping mechanisms",
          "Emotional intelligence development",
          "Setting and maintaining healthy boundaries",
        ],
      },
      {
        title: "Personal Growth & Resilience",
        description: "Create sustainable strategies for long-term wellbeing",
        topics: [
          "SMART goal setting and achievement",
          "Overcoming obstacles and setbacks",
          "Building psychological resilience",
          "Creating and maintaining positive habits",
        ],
      },
      {
        title: "Relationship & Communication Skills",
        description: "Enhance your interpersonal effectiveness and connections",
        topics: [
          "Assertive communication techniques",
          "Conflict resolution strategies",
          "Building meaningful connections",
          "Self-advocacy and personal empowerment",
        ],
      },
    ],
    benefits: [
      "Licensed therapist with 10+ years experience",
      "Evidence-based CBT, DBT, and ACT approaches",
      "Flexible scheduling with 48-hour cancellation",
      "Progress tracking and regular assessments",
      "24/7 access to resources and materials",
      "HIPAA-compliant secure platform",
      "Personalized treatment plans",
      "Ongoing support between sessions",
    ],
    features: [
      { icon: Video, text: "HD Video Sessions" },
      { icon: FileText, text: "Digital Workbooks" },
      { icon: Calendar, text: "Easy Scheduling" },
      { icon: Shield, text: "100% Confidential" },
    ],
  },
  couple: {
    name: "Couple Therapy",
    subtitle: "Strengthen Your Bond & Build a Lasting Connection",
    price: 199,
    duration: "10 weeks",
    sessions: "20 sessions",
    rating: 4.8,
    reviews: 256,
    images: [
      "https://images.unsplash.com/photo-1516589178581-6cd7833ae3b2?w=1200&h=600&fit=crop&q=80",
      "https://images.unsplash.com/photo-1522621032211-ac0031dfbddc?w=1200&h=600&fit=crop&q=80",
      "https://images.unsplash.com/photo-1516589091380-5d8e87df6999?w=1200&h=600&fit=crop&q=80",
      "https://images.unsplash.com/photo-1530268729831-4b0b9e170218?w=1200&h=600&fit=crop&q=80",
    ],
    description:
      "Rebuild trust, improve communication, and rediscover the connection that brought you together. Our couple therapy program provides a safe, supportive space for both partners to grow together and develop a healthier, more fulfilling relationship. Led by certified relationship counselors, this program addresses the unique challenges couples face while fostering deeper understanding and lasting intimacy.",
    overview: {
      format: "Joint & individual sessions",
      availability: "Evening & weekend slots available",
      materials: "Couples workbook & exercises",
      support: "Email support & homework assignments",
    },
    modules: [
      {
        title: "Communication Foundation",
        description:
          "Master the fundamentals of effective couple communication",
        topics: [
          "Active listening and validation skills",
          "Expressing needs without blame",
          "Non-violent communication principles",
          "Understanding and speaking love languages",
        ],
      },
      {
        title: "Conflict Resolution & Healing",
        description: "Transform disagreements into opportunities for growth",
        topics: [
          "Managing disagreements constructively",
          "Finding win-win compromises",
          "Healing past wounds and resentments",
          "Breaking negative interaction patterns",
        ],
      },
      {
        title: "Intimacy & Emotional Connection",
        description: "Deepen your emotional and physical bond",
        topics: [
          "Building emotional intimacy and vulnerability",
          "Enhancing physical connection",
          "Trust building and restoration",
          "Quality time and presence strategies",
        ],
      },
      {
        title: "Future Planning & Growth",
        description: "Create a shared vision for your relationship",
        topics: [
          "Aligning on shared goals and values",
          "Financial harmony and teamwork",
          "Family planning discussions",
          "Long-term relationship vision",
        ],
      },
    ],
    benefits: [
      "Certified relationship counselors",
      "Joint and individual session options",
      "Gottman Method certified approach",
      "Weekly homework and practice exercises",
      "Communication tools and frameworks",
      "Conflict resolution worksheets",
      "Email support between sessions",
      "Progress tracking and milestones",
    ],
    features: [
      { icon: Video, text: "Joint & Private Sessions" },
      { icon: FileText, text: "Couples Workbook" },
      { icon: Calendar, text: "Flexible Times" },
      { icon: Shield, text: "Safe Space Guaranteed" },
    ],
  },
  child: {
    name: "Teen Therapy",
    subtitle: "Supporting Young Minds Through Growth & Change",
    price: 129,
    duration: "6 weeks",
    sessions: "12 sessions",
    rating: 4.9,
    reviews: 189,
    images: [
      "https://images.unsplash.com/photo-1503454537195-1dcabb73ffb9?w=1200&h=600&fit=crop&q=80",
      "https://images.unsplash.com/photo-1519340241574-2cec6aef0c01?w=1200&h=600&fit=crop&q=80",
      "https://images.unsplash.com/photo-1488521787991-ed7bbaae773c?w=1200&h=600&fit=crop&q=80",
      "https://images.unsplash.com/photo-1544717305-2782549b5136?w=1200&h=600&fit=crop&q=80",
    ],
    description:
      "Help your teen navigate the challenging years of adolescence with professional support. Our teen therapy program addresses the unique mental health needs of young people aged 13-19, providing them with tools to manage stress, build confidence, and develop healthy coping mechanisms. Our therapists specialize in adolescent psychology and create a safe, judgment-free environment where teens can express themselves freely.",
    overview: {
      format: "Teen sessions + parent consultations",
      availability: "After-school & weekend times",
      materials: "Teen-focused resources & apps",
      support: "Parent guidance included",
    },
    modules: [
      {
        title: "Identity & Self-Esteem",
        description:
          "Navigate the journey of self-discovery and confidence building",
        topics: [
          "Exploring identity and self-concept",
          "Building genuine self-confidence",
          "Managing peer pressure effectively",
          "Body image and self-acceptance",
        ],
      },
      {
        title: "Emotional Wellness",
        description: "Develop emotional awareness and mental health skills",
        topics: [
          "Understanding and naming emotions",
          "Anxiety management techniques",
          "Depression awareness and support",
          "Stress reduction and relaxation",
        ],
      },
      {
        title: "Social Skills & Relationships",
        description: "Build healthy relationships and social confidence",
        topics: [
          "Developing healthy friendships",
          "Digital wellness and social media balance",
          "Managing social anxiety",
          "Communicating with adults and authority",
        ],
      },
      {
        title: "Academic & Life Skills",
        description: "Prepare for academic success and future planning",
        topics: [
          "Effective study strategies",
          "Time management and organization",
          "Goal setting for the future",
          "College and career exploration",
        ],
      },
    ],
    benefits: [
      "Teen-specialized licensed therapists",
      "Age-appropriate therapy techniques",
      "Parent consultation sessions included",
      "School coordination support available",
      "Crisis intervention protocols",
      "Safe, confidential environment",
      "Digital resources and apps",
      "Flexible scheduling options",
    ],
    features: [
      { icon: Video, text: "Teen-Friendly Sessions" },
      { icon: FileText, text: "Interactive Resources" },
      { icon: Calendar, text: "After-School Times" },
      { icon: Shield, text: "Complete Privacy" },
    ],
  },
  family: {
    name: "Family Therapy",
    subtitle: "Bringing Families Together Through Understanding",
    price: 249,
    duration: "12 weeks",
    sessions: "24 sessions",
    rating: 4.7,
    reviews: 142,
    images: [
      "https://images.unsplash.com/photo-1511895426328-dc8714191300?w=1200&h=600&fit=crop&q=80",
      "https://images.unsplash.com/photo-1609220136736-443140cffec6?w=1200&h=600&fit=crop&q=80",
      "https://images.unsplash.com/photo-1475503572774-15a45e5d60b9?w=1200&h=600&fit=crop&q=80",
      "https://images.unsplash.com/photo-1606923829579-0cb981a83e2e?w=1200&h=600&fit=crop&q=80",
    ],
    description:
      "Strengthen family bonds and improve communication across all generations. Our family therapy program helps families work through challenges together, building a foundation of mutual understanding, respect, and love that lasts a lifetime. Using systemic family therapy approaches, we address relationship dynamics, communication patterns, and family roles to create lasting positive change.",
    overview: {
      format: "Whole family + individual check-ins",
      availability: "Weekend & evening sessions",
      materials: "Family activity guides",
      support: "Between-session family exercises",
    },
    modules: [
      {
        title: "Family Dynamics & Systems",
        description: "Understand and improve your family's unique patterns",
        topics: [
          "Understanding family systems theory",
          "Role clarification and balance",
          "Identifying generational patterns",
          "Establishing healthy family boundaries",
        ],
      },
      {
        title: "Communication & Connection",
        description: "Build effective communication across all ages",
        topics: [
          "Structured family meetings",
          "Active listening across generations",
          "Expressing feelings safely and respectfully",
          "Practicing respectful disagreement",
        ],
      },
      {
        title: "Conflict Resolution",
        description:
          "Navigate family conflicts with compassion and effectiveness",
        topics: [
          "Managing family disputes constructively",
          "Addressing sibling rivalry",
          "Navigating parenting challenges",
          "Blended family integration",
        ],
      },
      {
        title: "Strengthening Family Bonds",
        description: "Create lasting connections and shared experiences",
        topics: [
          "Quality family time strategies",
          "Identifying and honoring shared values",
          "Building family support systems",
          "Celebrating and respecting differences",
        ],
      },
    ],
    benefits: [
      "Family systems therapy specialists",
      "Whole family sessions included",
      "Individual check-ins available",
      "Multi-generational approach",
      "Parenting guidance and coaching",
      "Sibling relationship mediation",
      "Extended family consultation",
      "Customized family action plans",
    ],
    features: [
      { icon: Video, text: "Family Group Sessions" },
      { icon: FileText, text: "Family Worksheets" },
      { icon: Calendar, text: "Convenient Times" },
      { icon: Shield, text: "Safe Environment" },
    ],
  },
};

const TherapyDetailPage = () => {
  const [currentImageIndex, setCurrentImageIndex] = useState(0);
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    preferredDate: "",
    message: "",
  });
  const [isProcessing, setIsProcessing] = useState(false);

  const getTherapyType = () => {
    const path = window.location.pathname;
    if (path.includes("single")) return "single";
    if (path.includes("couple")) return "couple";
    if (path.includes("child")) return "child";
    if (path.includes("family")) return "family";
    return "single";
  };

  const therapyType = getTherapyType();
  const therapy = therapyData[therapyType];

  const nextImage = () => {
    setCurrentImageIndex((prev) => (prev + 1) % therapy.images.length);
  };

  const prevImage = () => {
    setCurrentImageIndex(
      (prev) => (prev - 1 + therapy.images.length) % therapy.images.length
    );
  };
const [isHovered, setIsHovered] = useState(false);

useEffect(() => {
  if (!isHovered) {
    const autoScroll = setInterval(() => {
      setCurrentImageIndex((prev) => (prev + 1) % therapy.images.length);
    }, 2000);
    return () => clearInterval(autoScroll);
  }
}, [isHovered, therapy.images.length]);

// Add to your carousel container div:
// onMouseEnter={() => setIsHovered(true)}
// onMouseLeave={() => setIsHovered(false)}
  const handleInputChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const handleStripeCheckout = () => {
    if (
      !formData.name ||
      !formData.email ||
      !formData.phone ||
      !formData.preferredDate
    ) {
      alert("Please fill in all required fields");
      return;
    }

    setIsProcessing(true);
    setTimeout(() => {
      alert(
        `Processing payment for ${therapy.name}\nAmount: $${therapy.price}\n\nIn production, this would redirect to Stripe Checkout.\n\nYour booking details:\nName: ${formData.name}\nEmail: ${formData.email}\nStart Date: ${formData.preferredDate}`
      );
      setIsProcessing(false);
    }, 1500);
  };
 const navigate =  useNavigate()
  return (
    <div className="">
      <div className="min-h-screen bg-gradient-to-br from-slate-50 via-white to-emerald-50">
        {/* Hero Section with Image Carousel */}
        <div className="relative h-[600px] overflow-hidden bg-slate-900">
          <div className="absolute inset-0">
            {therapy.images.map((img, idx) => (
              <div
                key={idx}
                className={`absolute inset-0 transition-opacity duration-1000 ${
                  idx === currentImageIndex ? "opacity-100" : "opacity-0"
                }`}
              >
                <img
                  src={img}
                  alt={`${therapy.name} ${idx + 1}`}
                  className="w-full h-full object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-slate-900/90 via-slate-900/50 to-slate-900/30" />
              </div>
            ))}
          </div>

          {/* Navigation Arrows */}
          <button
            onClick={prevImage}
            className="absolute left-6 top-1/2 -translate-y-1/2 bg-white/10 hover:bg-white/20 backdrop-blur-md p-3 rounded-full transition-all duration-300 z-10 border border-white/20"
            aria-label="Previous image"
          >
            <ChevronLeft className="text-white" size={28} />
          </button>
          <button
            onClick={nextImage}
            className="absolute right-6 top-1/2 -translate-y-1/2 bg-white/10 hover:bg-white/20 backdrop-blur-md p-3 rounded-full transition-all duration-300 z-10 border border-white/20"
            aria-label="Next image"
          >
            <ChevronRight className="text-white" size={28} />
          </button>

          {/* Image Indicators */}
          <div className="absolute bottom-8 left-1/2 -translate-x-1/2 flex gap-2 z-10">
            {therapy.images.map((_, idx) => (
              <button
                key={idx}
                onClick={() => setCurrentImageIndex(idx)}
                className={`h-1.5 rounded-full transition-all duration-300 ${
                  idx === currentImageIndex
                    ? "bg-white w-12"
                    : "bg-white/50 w-8 hover:bg-white/70"
                }`}
                aria-label={`Go to image ${idx + 1}`}
              />
            ))}
          </div>

          {/* Hero Content */}
          <div className="absolute inset-0 flex items-end z-10">
            <div className="max-w-7xl mx-auto w-full px-6 pb-16">
              <div className="max-w-3xl">
                <div className="flex items-center justify-between w-full">
                  <h1 className="relative -top-75 cursor-pointer text-white text-base md:text-2xl font-black bbh-sans-bartle-regular">
                    Therapist
                  </h1>
                  <button
                    onClick={() => {
                      navigate("/");
                    }}
                    className="relative -top-75 -right-100  flex items-center justify-center cursor-pointer px-3 py-1 gap-2 border rounded-xl transition-all duration-150 bg-white "
                  >
                    <Home className="size-4" />
                    <span className="text-sm font-semibold">Home</span>
                  </button>
                </div>
                <h1 className="text-5xl md:text-6xl font-bold text-white mb-4 leading-tight">
                  {therapy.name}
                </h1>
                <p className="text-2xl text-emerald-100 mb-6">
                  {therapy.subtitle}
                </p>
                <div className="flex flex-wrap items-center gap-6 text-white">
                  <div className="flex items-center gap-2 bg-white/10 backdrop-blur-sm px-4 py-2 rounded-full border border-white/20">
                    <Star className="fill-amber-400 text-amber-400" size={20} />
                    <span className="font-semibold">{therapy.rating}</span>
                    <span className="text-gray-200">
                      ({therapy.reviews} reviews)
                    </span>
                  </div>
                  <div className="flex items-center gap-2 bg-white/10 backdrop-blur-sm px-4 py-2 rounded-full border border-white/20">
                    <Clock size={20} />
                    <span>{therapy.duration}</span>
                  </div>
                  <div className="flex items-center gap-2 bg-white/10 backdrop-blur-sm px-4 py-2 rounded-full border border-white/20">
                    <Users size={20} />
                    <span>{therapy.sessions}</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Main Content */}
        <div className="max-w-7xl mx-auto px-6 py-16">
          <div className="grid lg:grid-cols-3 gap-12">
            {/* Left Column - Course Details */}
            <div className="lg:col-span-2 space-y-10">
              {/* Program Overview */}
              <div className="bg-white rounded-3xl p-8 shadow-lg border border-gray-100">
                <h2 className="text-3xl font-bold text-gray-900 mb-6">
                  Program Overview
                </h2>
                <p className="text-gray-700 leading-relaxed text-lg mb-8">
                  {therapy.description}
                </p>

                <div className="grid md:grid-cols-2 gap-6">
                  {Object.entries(therapy.overview).map(([key, value], idx) => (
                    <div key={idx} className="flex items-start gap-3">
                      <div className="w-2 h-2 bg-emerald-500 rounded-full mt-2 flex-shrink-0"></div>
                      <div>
                        <p className="font-semibold text-gray-900 capitalize">
                          {key.replace(/([A-Z])/g, " $1").trim()}
                        </p>
                        <p className="text-gray-600">{value}</p>
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              {/* Key Features */}
              <div className="bg-gradient-to-br from-emerald-50 to-teal-50 rounded-3xl p-8 border border-emerald-100">
                <h2 className="text-3xl font-bold text-gray-900 mb-6">
                  What's Included
                </h2>
                <div className="grid md:grid-cols-2 gap-4">
                  {therapy.features.map((feature, idx) => {
                    const Icon = feature.icon;
                    return (
                      <div
                        key={idx}
                        className="flex items-center gap-3 bg-white p-4 rounded-xl shadow-sm"
                      >
                        <div className="bg-emerald-100 p-3 rounded-lg">
                          <Icon className="text-emerald-700" size={24} />
                        </div>
                        <span className="font-medium text-gray-800">
                          {feature.text}
                        </span>
                      </div>
                    );
                  })}
                </div>
              </div>

              {/* Curriculum Modules */}
              <div className="bg-white rounded-3xl p-8 shadow-lg border border-gray-100">
                <h2 className="text-3xl font-bold text-gray-900 mb-8">
                  Comprehensive Curriculum
                </h2>
                <div className="space-y-8">
                  {therapy.modules.map((module, idx) => (
                    <div
                      key={idx}
                      className="relative pl-8 pb-8 border-l-2 border-emerald-200 last:pb-0"
                    >
                      <div className="absolute -left-3 top-0 w-6 h-6 bg-emerald-500 rounded-full flex items-center justify-center text-white text-sm font-bold">
                        {idx + 1}
                      </div>
                      <h3 className="text-2xl font-bold text-gray-900 mb-2">
                        {module.title}
                      </h3>
                      <p className="text-gray-600 mb-4 italic">
                        {module.description}
                      </p>
                      <ul className="space-y-3">
                        {module.topics.map((topic, topicIdx) => (
                          <li
                            key={topicIdx}
                            className="flex items-start gap-3 text-gray-700"
                          >
                            <Check
                              className="text-emerald-600 flex-shrink-0 mt-0.5"
                              size={20}
                            />
                            <span>{topic}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  ))}
                </div>
              </div>

              {/* Program Benefits */}
              <div className="bg-white rounded-3xl p-8 shadow-lg border border-gray-100">
                <h2 className="text-3xl font-bold text-gray-900 mb-8">
                  Program Benefits
                </h2>
                <div className="grid md:grid-cols-2 gap-4">
                  {therapy.benefits.map((benefit, idx) => (
                    <div
                      key={idx}
                      className="flex items-start gap-3 p-5 bg-emerald-50 rounded-xl border border-emerald-100 hover:border-emerald-300 transition-all"
                    >
                      <Award
                        className="text-emerald-600 flex-shrink-0 mt-0.5"
                        size={22}
                      />
                      <span className="text-gray-800">{benefit}</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            {/* Right Column - Booking Card */}
            <div className="lg:col-span-1">
              <div className="bg-white rounded-3xl p-8 shadow-2xl sticky top-6 border-2 border-emerald-100">
                <div className="text-center mb-8 pb-6 border-b border-gray-200">
                  <div className="text-5xl font-bold text-emerald-600 mb-2">
                    ${therapy.price}
                  </div>
                  <p className="text-gray-600 text-lg">
                    Complete {therapy.duration} program
                  </p>
                  <p className="text-sm text-gray-500 mt-1">
                    {therapy.sessions} total
                  </p>
                </div>

                <div className="space-y-5">
                  <div>
                    <label className="block text-sm font-semibold text-gray-700 mb-2">
                      Full Name <span className="text-red-500">*</span>
                    </label>
                    <input
                      type="text"
                      name="name"
                      required
                      value={formData.name}
                      onChange={handleInputChange}
                      className="w-full px-4 py-3 border-2 border-gray-200 rounded-xl focus:ring-2 focus:ring-emerald-500 focus:border-emerald-500 outline-none transition-all"
                      placeholder="Your Name"
                    />
                  </div>

                  <div>
                    <label className="block text-sm font-semibold text-gray-700 mb-2">
                      Email Address <span className="text-red-500">*</span>
                    </label>
                    <input
                      type="email"
                      name="email"
                      required
                      value={formData.email}
                      onChange={handleInputChange}
                      className="w-full px-4 py-3 border-2 border-gray-200 rounded-xl focus:ring-2 focus:ring-emerald-500 focus:border-emerald-500 outline-none transition-all"
                      placeholder="random@gmail.com"
                    />
                  </div>

                  <div>
                    <label className="block text-sm font-semibold text-gray-700 mb-2">
                      Phone Number <span className="text-red-500">*</span>
                    </label>
                    <input
                      type="tel"
                      name="phone"
                      required
                      value={formData.phone}
                      onChange={handleInputChange}
                      className="w-full px-4 py-3 border-2 border-gray-200 rounded-xl focus:ring-2 focus:ring-emerald-500 focus:border-emerald-500 outline-none transition-all"
                      placeholder="+1 (555) 000-0000"
                    />
                  </div>

                  <div>
                    <label className="block text-sm font-semibold text-gray-700 mb-2">
                      Preferred Start Date{" "}
                      <span className="text-red-500">*</span>
                    </label>
                    <input
                      type="date"
                      name="preferredDate"
                      required
                      value={formData.preferredDate}
                      onChange={handleInputChange}
                      className="w-full px-4 py-3 border-2 border-gray-200 rounded-xl focus:ring-2 focus:ring-emerald-500 focus:border-emerald-500 outline-none transition-all"
                    />
                  </div>

                  <div>
                    <label className="block text-sm font-semibold text-gray-700 mb-2">
                      Tell Us About Your Goals
                    </label>
                    <textarea
                      name="message"
                      value={formData.message}
                      onChange={handleInputChange}
                      rows="4"
                      className="w-full px-4 py-3 border-2 border-gray-200 rounded-xl focus:ring-2 focus:ring-emerald-500 focus:border-emerald-500 outline-none transition-all resize-none"
                      placeholder="Share what you hope to achieve through therapy..."
                    />
                  </div>

                  <button
                    onClick={handleStripeCheckout}
                    disabled={isProcessing}
                    className="w-full bg-gradient-to-r from-emerald-600 to-teal-600 text-white py-4 rounded-xl font-bold text-lg hover:from-emerald-700 hover:to-teal-700 transition-all duration-300 shadow-lg hover:shadow-xl disabled:opacity-50 disabled:cursor-not-allowed transform hover:scale-105"
                  >
                    {isProcessing ? (
                      <span className="flex items-center justify-center gap-3">
                        <svg
                          className="animate-spin h-6 w-6"
                          viewBox="0 0 24 24"
                        >
                          <circle
                            className="opacity-25"
                            cx="12"
                            cy="12"
                            r="10"
                            stroke="currentColor"
                            strokeWidth="4"
                            fill="none"
                          />
                          <path
                            className="opacity-75"
                            fill="currentColor"
                            d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"
                          />
                        </svg>
                        Processing...
                      </span>
                    ) : (
                      "Secure Checkout with Stripe"
                    )}
                  </button>

                  <p className="text-xs text-gray-500 text-center leading-relaxed">
                    🔒 Secure payment powered by Stripe. Your information is
                    encrypted and protected with industry-standard security.
                  </p>
                </div>

                <div className="mt-6 pt-6 border-t border-gray-200 space-y-3">
                  <div className="flex items-center gap-3 text-sm text-gray-700">
                    <div className="w-6 h-6 bg-emerald-100 rounded-full flex items-center justify-center flex-shrink-0">
                      <Check className="text-emerald-600" size={16} />
                    </div>
                    <span>30-day money-back guarantee</span>
                  </div>
                  <div className="flex items-center gap-3 text-sm text-gray-700">
                    <div className="w-6 h-6 bg-emerald-100 rounded-full flex items-center justify-center flex-shrink-0">
                      <Check className="text-emerald-600" size={16} />
                    </div>
                    <span>Cancel anytime, no questions asked</span>
                  </div>
                  <div className="flex items-center gap-3 text-sm text-gray-700">
                    <div className="w-6 h-6 bg-emerald-100 rounded-full flex items-center justify-center flex-shrink-0">
                      <Check className="text-emerald-600" size={16} />
                    </div>
                    <span>Licensed & certified therapists only</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default TherapyDetailPage;
