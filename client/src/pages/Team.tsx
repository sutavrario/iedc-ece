import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { User, Crown, Building, Users, ChevronRight } from "lucide-react";
import { FaLinkedin } from "react-icons/fa";
import { motion } from "framer-motion";
import drSatyajitImg from "@assets/faculty_images/satyajit_chakrabarti.jpg";
import drMalayImg from "@assets/faculty_images/malay_gangopadhyay.jpg";
import drSubhabrataImg from "@assets/faculty_images/subhabrata_banerjee.jpg";
import drIndranilImg from "@assets/faculty_images/indranil_maity.jpg";

// Student images
import sagnikChakrabortyImg from "@assets/student_images/sagnik_chakraborty.jpg";
import sutavraMitraImg from "@assets/student_images/sutavra_mitra.jpg";
import srudyutiDeyImg from "@assets/student_images/srudyuti_dey.jpg";
import shrayasMitraImg from "@assets/student_images/shrayas_mitra.jpeg";
import sagnikAdhikaryImg from "@assets/student_images/sagnik_adhikary.jpg";
import snehangshuDeImg from "@assets/student_images/snehangshu_de.jpg";
import aditiRaiImg from "@assets/student_images/aditi_rai.jpg";
import deepBatabyalImg from "@assets/student_images/deep_batabyal.jpeg";
import sayanChatterjeeImg from "@assets/student_images/sayan_chatterjee.jpg";
import prasunitaDeImg from "@assets/student_images/prasunita_de.jpg";
import ritabhasaChowdhuryImg from "@assets/student_images/ritabhasa_chowdhury.jpg";
import sulagnRoyImg from "@assets/student_images/sulagna_roy.jpg";
import sreshthaHiraImg from "@assets/student_images/sreshtha_hira.jpeg";
import rupshaGhosalImg from "@assets/student_images/rupsha_ghosal.jpg";
import nirmalyaKusumGhoshImg from "@assets/student_images/nirmalya_kusum_ghosh.jpg";
import imanDasImg from "@assets/student_images/iman_das.jpeg";
import anweshaGhoshImg from "@assets/student_images/anwesha_ghosh.jpg";
import swastikaTalukdarImg from "@assets/student_images/swastika_talukdar.jpg";
import adrikaLahiriImg from "@assets/student_images/adrika_lahiri.jpg";
import sumedhaGhoshImg from "@assets/student_images/sumedha_ghosh.jpeg";
import sangaBhattacharyaImg from "@assets/student_images/sanga_bhattacharya.png";
import rumaniSadhukhanImg from "@assets/student_images/rumani_sadhukhan.png";
import souptikBiswasImg from "@assets/student_images/souptik_biswas.jpeg";
import tanishaChakrabartiImg from "@assets/student_images/tanisha_chakrabarti.png";
import pratyushKumarDeyImg from "@assets/student_images/pratyush_kumar_dey.jpg";
import prayasRoyImg from "@assets/student_images/prayas_roy.jpeg";

const facultyMembers = [
  {
    name: "Dr. Satyajit Chakrabarti",
    designation: "Director-IEM , Vice Chancellor- UEM",
    bio: "Provides strategic leadership and vision for the IEM-UEM Group, overseeing academic and entrepreneurial initiatives.",
    image: drSatyajitImg,
    icon: Crown,
    bgColor: "bg-purple-600",
  },
  {
    name: "Dr. Malay Gangopadhyay",
    designation: "Vice Principal, Institute of Engineering and Management",
    bio: "Leads the Electronics and Communications Engineering department, fostering research and innovation in engineering technologies.",
    image: drMalayImg,
    icon: Building,
    bgColor: "bg-iedc-blue",
  },
  {
    name: "Dr. Subhabrata Banerjee",
    designation: "Professor and Coordinator IEDC ECE",
    bio: "Oversees the Innovation and Entrepreneurship Development Cell (IEDC) within the Electronics and Communications Engineering department, driving student-driven projects, patents, and product development.",
    image: drSubhabrataImg,
    icon: Users,
    bgColor: "bg-green-600",
  },
  {
    name: "Dr. Indranil Maity",
    designation: "Associate Professor and Co-Coordinator IEDC ECE",
    bio: "Collaborates with Dr. Subhabrata Banerjee to manage IEDC activities, focusing on Sponsored Research, industry partnerships, and entrepreneurial training.",
    image: drIndranilImg,
    icon: Users,
    bgColor: "bg-iedc-light-blue",
  },
];


interface StudentMember {
  name: string;
  committees: string[];
  image: string;
  linkedin?: string;
  imagePosition?: string;
}

interface StudentCommittee {
  name: string;
  bgColor: string;
  members: StudentMember[];
}

// Student members organized by sub-committee hierarchy - students appear in ALL their committees
const studentCommittees: StudentCommittee[] = [
  {
    name: "Operation",
    bgColor: "bg-red-700",
    members: [
      {
        name: "Sagnik Chakraborty",
        committees: ["Operation"],
        image: sagnikChakrabortyImg
      }
    ]
  },
  {
    name: "Software",
    bgColor: "bg-green-700",
    members: [
      {
        name: "Sutavra Mitra",
        committees: ["Software"],
        image: sutavraMitraImg,
        linkedin: "https://www.linkedin.com/in/sutavrariomitra6/",
        imagePosition: "center 35%",
      },
      {
        name: "Srudyuti Dey",
        committees: ["Software"],
        image: srudyutiDeyImg,
        linkedin: "https://www.linkedin.com/in/srudyuti-dey-021620322/",
        imagePosition: "center 48%",
      }
    ]
  },
  {
    name: "Hardware",
    bgColor: "bg-orange-700",
    members: [
      {
        name: "Shrayas Mitra",
        committees: ["Management", "Hardware"],
        image: shrayasMitraImg
      },
      {
        name: "Sagnik Adhikary",
        committees: ["Hardware"],
        image: sagnikAdhikaryImg
      }
    ]
  },
  {
    name: "Management",
    bgColor: "bg-blue-700",
    members: [
      {
        name: "Aditi Rai",
        committees: ["Management"],
        image: aditiRaiImg
      },
      {
        name: "Deep Batabyal",
        committees: ["Management"],
        image: deepBatabyalImg
      },
      {
        name: "Shrayas Mitra",
        committees: ["Management", "Hardware"],
        image: shrayasMitraImg
      }
    ]
  },
  {
    name: "Inventory & Documentation",
    bgColor: "bg-amber-700",
    members: [
      {
        name: "Prasunita De",
        committees: ["Inventory & Documentation"],
        image: prasunitaDeImg
      },
      {
        name: "Ritabhasa Chowdhury",
        committees: ["Inventory & Documentation"],
        image: ritabhasaChowdhuryImg
      }
    ]
  },
  {
    name: "Social Media / Collaboration",
    bgColor: "bg-pink-700",
    members: [
      {
        name: "Snehangshu De",
        committees: ["Events", "Social Media / Collaboration"],
        image: snehangshuDeImg
      },
      {
        name: "Sulagna Roy",
        committees: ["Social Media / Collaboration"],
        image: sulagnRoyImg
      },
      {
        name: "Sreshtha Hira",
        committees: ["Social Media / Collaboration", "Events Reports"],
        image: sreshthaHiraImg
      }
    ]
  },
  {
    name: "Graphics",
    bgColor: "bg-purple-700",
    members: [
      {
        name: "Rupsha Ghosal",
        committees: ["Graphics"],
        image: rupshaGhosalImg
      },
      {
        name: "Nirmalya Kusum Ghosh",
        committees: ["Graphics"],
        image: nirmalyaKusumGhoshImg
      },
      {
        name: "Iman Das",
        committees: ["Graphics"],
        image: imanDasImg
      },
      {
        name: "Anwesha Ghosh",
        committees: ["Graphics"],
        image: anweshaGhoshImg
      }
    ]
  },
  {
    name: "Entrepreneurship",
    bgColor: "bg-indigo-700",
    members: [
      {
        name: "Swastika Talukdar",
        committees: ["Entrepreneurship", "Events Reports"],
        image: swastikaTalukdarImg
      },
      {
        name: "Adrika Lahiri",
        committees: ["Entrepreneurship"],
        image: adrikaLahiriImg
      },
      {
        name: "Sumedha Ghosh",
        committees: ["Entrepreneurship"],
        image: sumedhaGhoshImg
      }
    ]
  },
  {
    name: "Grant in Aid & Publications",
    bgColor: "bg-teal-700",
    members: [
      {
        name: "Sanga Bhattacharya",
        committees: ["Grant in Aid & Publications"],
        image: sangaBhattacharyaImg
      },
      {
        name: "Rumani Sadhukhan",
        committees: ["Grant in Aid & Publications"],
        image: rumaniSadhukhanImg
      },
      {
        name: "Souptik Biswas",
        committees: ["Grant in Aid & Publications"],
        image: souptikBiswasImg
      },
      {
        name: "Tanisha Chakrabarti",
        committees: ["Grant in Aid & Publications"],
        image: tanishaChakrabartiImg
      }
    ]
  },
  {
    name: "Events",
    bgColor: "bg-cyan-700",
    members: [
      {
        name: "Pratyush Kumar Dey",
        committees: ["Events"],
        image: pratyushKumarDeyImg
      },
      {
        name: "Snehangshu De",
        committees: ["Events", "Social Media / Collaboration"],
        image: snehangshuDeImg
      },
      {
        name: "Prayas Roy",
        committees: ["Events"],
        image: prayasRoyImg
      }
    ]
  },
  {
    name: "Events Reports",
    bgColor: "bg-slate-700",
    members: [
      {
        name: "Swastika Talukdar",
        committees: ["Entrepreneurship", "Events Reports"],
        image: swastikaTalukdarImg
      },
      {
        name: "Sreshtha Hira",
        committees: ["Social Media / Collaboration", "Events Reports"],
        image: sreshthaHiraImg
      },
      {
        name: "Sayan Chatterjee",
        committees: ["Events Reports"],
        image: sayanChatterjeeImg
      }
    ]
  }
];

const facultyVariants = {
  hidden: (index: number) => {
    const colIndex = index % 4;
    let xOffset = 0;
    if (colIndex === 0) xOffset = 100; // Far left
    if (colIndex === 1) xOffset = 50;  // Center left
    if (colIndex === 2) xOffset = -50; // Center right
    if (colIndex === 3) xOffset = -100; // Far right
    
    return {
      opacity: 0,
      x: xOffset,
      scale: 0.8,
    };
  },
  visible: (index: number) => ({
    opacity: 1,
    x: 0,
    scale: 1,
    transition: {
      type: "spring",
      stiffness: 80,
      damping: 15,
      delay: (index % 4) * 0.1,
    }
  })
};

const studentVariants = {
  hidden: (custom: { index: number; total: number }) => {
    const centerIndex = (custom.total - 1) / 2;
    const diff = centerIndex - custom.index; // Positive if left, negative if right
    return {
      opacity: 0,
      x: diff * 80, // Start pulled towards the center
      scale: 0.8,
    };
  },
  visible: (custom: { index: number; total: number }) => ({
    opacity: 1,
    x: 0,
    scale: 1,
    transition: {
      type: "spring",
      stiffness: 80,
      damping: 15,
      delay: custom.index * 0.1,
    }
  })
};

export default function People() {
  return (
    <div>
      <section className="pt-10 pb-6 bg-white relative">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center relative z-10">
          <h1 className="text-4xl md:text-5xl font-extrabold mb-4 text-slate-900 tracking-tight">Our People</h1>
          <p className="text-base sm:text-lg md:text-xl text-slate-600 font-medium">Meet the faculty and student contributors driving innovation and excellence at IEDC</p>
          <div className="w-24 h-1.5 bg-blue-900 mx-auto mt-6 rounded-full"></div>
        </div>
      </section>

      <section className="pt-8 pb-16 bg-white relative">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <h2 className="text-3xl sm:text-4xl font-extrabold text-center mb-10 sm:mb-12 text-slate-900 tracking-tight">
            Faculty Members
          </h2>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 xl:gap-8">
            {facultyMembers.map((member, index) => (
              <motion.div
                key={index}
                custom={index}
                variants={facultyVariants}
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true, margin: "-50px" }}
                className="h-full"
              >
                <Card className="shadow-lg hover:shadow-2xl transition-all duration-300 hover:-translate-y-2 border-t-4 border-iedc-blue overflow-hidden flex flex-col h-full group bg-white/50 backdrop-blur-sm">
                {/* Faculty Photo (Large) */}
                <div className="w-full h-64 md:h-72 relative overflow-hidden bg-gray-100">
                  <img
                    src={member.image}
                    alt={member.name}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700 ease-in-out"
                  />
                </div>

                <CardContent className="p-6 flex-1 flex flex-col relative z-10 bg-white">
                  <div className="flex items-start justify-between mb-4 gap-4">
                    <div>
                      <h3 className="text-xl font-bold iedc-gray mb-1 group-hover:text-blue-700 transition-colors">{member.name}</h3>
                      <p className="font-semibold text-blue-600 text-sm leading-tight">{member.designation}</p>
                    </div>
                    <div className={`flex-shrink-0 w-10 h-10 ${member.bgColor} rounded-full flex items-center justify-center shadow-md`}>
                      <member.icon className="text-white h-5 w-5" />
                    </div>
                  </div>

                  <div className="mt-auto pt-4 border-t border-gray-100">
                    <p className="text-gray-600 text-sm leading-relaxed">{member.bio}</p>
                  </div>
                </CardContent>
              </Card>
              </motion.div>
            ))}
          </div>

          {/* Student Members Section */}
          <div className="mt-16">
            <h2 className="text-3xl font-bold text-center mb-12 iedc-gray">
              Student Members
            </h2>

            {/* Committee Sections */}
            {studentCommittees.map((committee, committeeIndex) => (
              <div key={committeeIndex} className="mb-12">
                <div className="flex items-center justify-center mb-6">
                  <div className={`w-4 h-4 ${committee.bgColor} rounded-full mr-3`}></div>
                  <h3 className="text-2xl font-bold iedc-gray">{committee.name}</h3>
                  <Badge className={`ml-4 ${committee.bgColor} text-white text-xs`}>
                    {committee.members.length} member{committee.members.length !== 1 ? 's' : ''}
                  </Badge>
                </div>

                <div className="flex flex-wrap justify-center gap-5 sm:gap-6">
                  {committee.members.map((member, memberIndex) => {
                    // Define border color based on committee background color
                    let borderColor = 'border-gray-600';
                    if (committee.bgColor === 'bg-red-700') borderColor = 'border-red-700';
                    else if (committee.bgColor === 'bg-orange-700') borderColor = 'border-orange-700';
                    else if (committee.bgColor === 'bg-blue-700') borderColor = 'border-blue-700';
                    else if (committee.bgColor === 'bg-green-700') borderColor = 'border-green-700';
                    else if (committee.bgColor === 'bg-amber-700') borderColor = 'border-amber-700';
                    else if (committee.bgColor === 'bg-pink-700') borderColor = 'border-pink-700';
                    else if (committee.bgColor === 'bg-purple-700') borderColor = 'border-purple-700';
                    else if (committee.bgColor === 'bg-indigo-700') borderColor = 'border-indigo-700';
                    else if (committee.bgColor === 'bg-teal-700') borderColor = 'border-teal-700';
                    else if (committee.bgColor === 'bg-cyan-700') borderColor = 'border-cyan-700';
                    else if (committee.bgColor === 'bg-slate-700') borderColor = 'border-slate-700';

                    return (
                      <motion.div 
                        key={memberIndex} 
                        custom={{ index: memberIndex, total: committee.members.length }}
                        variants={studentVariants}
                        initial="hidden"
                        whileInView="visible"
                        viewport={{ once: true, margin: "-50px" }}
                        className="flex flex-col items-center w-36 sm:w-44 md:w-52 flex-shrink-0 group cursor-pointer"
                      >
                        {/* Full Circle Student Photo */}
                        <div className={`w-32 h-32 sm:w-40 sm:h-40 md:w-48 md:h-48 rounded-full overflow-hidden mb-3 sm:mb-4 shadow-lg group-hover:shadow-2xl transition-all duration-300 border-4 ${borderColor} bg-gray-100 relative group-hover:-translate-y-2`}>
                          <img
                            src={member.image}
                            alt={member.name}
                            style={{ objectPosition: member.imagePosition || 'center 10%' }}
                            className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                          />
                        </div>

                        {/* Details Outside Below */}
                        <div className="flex flex-col items-center justify-center text-center px-2">
                          <div className="flex items-center justify-center gap-1.5 mb-1">
                            <h4 className="text-base md:text-lg font-bold iedc-gray line-clamp-2 group-hover:text-blue-600 transition-colors">
                              {member.name}
                            </h4>
                            {member.linkedin && (
                              <a
                                href={member.linkedin}
                                target="_blank"
                                rel="noopener noreferrer"
                                aria-label={`${member.name}'s LinkedIn Profile`}
                                className="text-[#0a66c2] hover:text-blue-700 transition-transform hover:scale-110 p-0.5 inline-flex items-center justify-center"
                                title={`${member.name}'s LinkedIn Profile`}
                                onClick={(e) => e.stopPropagation()}
                              >
                                <FaLinkedin className="w-4 h-4" />
                              </a>
                            )}
                          </div>
                          
                          <div className="flex flex-wrap justify-center gap-1.5 mt-1">
                            {member.committees.slice(0, 2).map((comm, commIndex) => (
                              <Badge
                                key={commIndex}
                                className={`text-[10px] md:text-xs px-2 py-0.5 ${commIndex === 0 ? committee.bgColor + ' text-white' : 'bg-gray-200 text-gray-700'} shadow-sm`}
                                title={comm}
                              >
                                {comm}
                              </Badge>
                            ))}
                          </div>
                        </div>
                      </motion.div>
                    );
                  })}
                </div>
              </div>
            ))}
          </div>

          {/* Call to Action */}
          <div className="mt-16 text-center">
            <Card className="bg-white border-2 border-iedc-blue max-w-3xl mx-auto">
              <CardContent className="p-8">
                <h3 className="text-2xl font-bold mb-4 text-black">Mentorship Program</h3>
                <p className="text-lg leading-relaxed mb-6 text-black">
                  Our distinguished faculty members provide dedicated mentorship to students, guiding them through
                  cutting-edge research, innovation projects, and entrepreneurial ventures across multiple technology domains.
                </p>
                <div className="flex items-center justify-center">
                  <ChevronRight className="w-5 h-5 mr-2 text-iedc-blue" />
                  <span className="font-semibold text-black">Fostering the next generation of innovators and entrepreneurs</span>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>
    </div>
  );
}
