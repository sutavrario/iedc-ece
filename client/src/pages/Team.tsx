import { Card, CardContent } from "@/components/ui/card";
import { User, Crown, Building, Users, ChevronRight, Award } from "lucide-react";
import { FaLinkedin } from "react-icons/fa";
import { motion } from "framer-motion";
import drSatyajitImg from "@assets/faculty_images/satyajit_chakrabarti.jpg";
import drMalayImg from "@assets/faculty_images/malay_gangopadhyay.jpg";
import drSubhabrataImg from "@assets/faculty_images/subhabrata_banerjee.jpg";
import drIndranilImg from "@assets/faculty_images/indranil_maity.jpg";
import profSamiranImg from "@assets/faculty_images/samiran_chattopadhyay.jpg";

// Student images
import punarbosuPanjaImg from "@assets/student_images/punarbosu_panja.jpeg";
import srudyutiDeyImg from "@assets/student_images/srudyuti_dey.jpg";
import sutavraMitraImg from "@assets/student_images/sutavra_mitra.jpg";
import rishinMukherjeeImg from "@assets/student_images/rishin_mukherjee.jpeg";
import sarvaniJhantuSahaImg from "@assets/student_images/sarvani_jhantu_saha.jpeg";
import swarnavoDeImg from "@assets/student_images/swarnavo_de.jpeg";
import paridhiKhandelwalImg from "@assets/student_images/paridhi_khandelwal.jpeg";
import imanDasImg from "@assets/student_images/iman_das.jpeg";
import arkadeepRoyImg from "@assets/student_images/arkadeep_roy.jpeg";
import vineetSarkarImg from "@assets/student_images/vineet_sarkar.jpeg";
import satyamKumarImg from "@assets/student_images/satyam_kumar.jpeg";
import richiPaulImg from "@assets/student_images/richi_paul.jpeg";
import archismanNebuImg from "@assets/student_images/archisman_nebu.jpeg";
import tapasDuttaImg from "@assets/student_images/tapas_dutta.jpeg";
import krishnaKantImg from "@assets/student_images/krishnakant.jpeg";
import ahanaHalderImg from "@assets/student_images/ahana_halder.jpeg";
import shreyasiSamuiImg from "@assets/student_images/shreyasi_samui.jpeg";
import ashmitBhadraImg from "@assets/student_images/ashmit_bhadra.jpeg";
import shubhranilGhoshImg from "@assets/student_images/subhranil_ghosh.jpeg";
import deborpitaDhangImg from "@assets/student_images/deborpita_dhang.jpeg";
import sangitaKantaImg from "@assets/student_images/sangita_kanta.jpeg";
import nayonikaSarkarImg from "@assets/student_images/nayonika_sarkar.jpeg";
import ruparnaDeyImg from "@assets/student_images/ruparna_dey.jpeg";
import trinayaneeSahaImg from "@assets/student_images/trinayanee_saha.jpeg";
import koyelBandyopadhyayImg from "@assets/student_images/koyel_bandyopadhay.jpeg";

const facultyMembers = [
  {
    name: "Dr. Satyajit Chakrabarti",
    designation: "Director- Institute of Engineering and Management, Kolkata\nVice Chancellor- University of Engineering and Management, Kolkata",
    bio: "Serve as the chief patron and strategic leader of the Innovation and Entrepreneurship Development Centre, providing vision, policy direction, funding and infrastructure support, and institutional backing to foster a culture of innovation and startup creation across the university.",
    image: drSatyajitImg,
    icon: Crown,
    bgColor: "bg-purple-600",
  },
  {
    name: "Prof. Samiran Chattopadhyay",
    designation: "Chief Advisor · Director, Research Development & Research Professor, University of Engineering and Management, Kolkata",
    bio: "Provides high-level strategic and academic guidance to the IEDC by steering its research-driven innovation agenda, mentoring faculty and student innovators, and helping secure research funding, industry partnerships, and pathways for turning research into patents, prototypes, and startups.",
    image: profSamiranImg,
    icon: Award,
    bgColor: "bg-indigo-600",
  },
  {
    name: "Dr. Malay Gangopadhyay",
    designation: "Advisor · Vice Principal, Institute of Engineering and Management, Kolkata",
    bio: "Support the IEDC by integrating innovation and entrepreneurship into the curriculum, approving academic flexibility (such as credit recognition and project-based learning for startup work), and coordinating between faculty, departments, and the cell to ensure its activities align with the institution's academic goals.",
    image: drMalayImg,
    icon: Building,
    bgColor: "bg-iedc-blue",
  },
  {
    name: "Dr. Subhabrata Banerjee",
    designation: "Professor, Assistant HOD and Coordinator IEDC ECE, Institute of Engineering and Management, Kolkata",
    bio: "Leads the IEDC's daily functioning by organizing workshops, hackathons, mentoring programs, and incubation support, building partnerships with students, faculty, mentors, and outside agencies, and keeping institutional leadership informed of the cell's progress.",
    image: drSubhabrataImg,
    icon: Users,
    bgColor: "bg-green-600",
  },
  {
    name: "Dr. Indranil Maity",
    designation: "Associate Professor and Co-Coordinator IEDC ECE, Institute of Engineering and Management, Kolkata",
    bio: "Works alongside the Coordinator to keep the IEDC running smoothly by helping organize events, workshops, and mentoring sessions, encouraging student and startup participation, managing records and documentation.",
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
  imageScale?: number;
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
        name: "Punarbosu Panja",
        committees: ["Operation"],
        image: punarbosuPanjaImg,
        linkedin: "https://www.linkedin.com/in/punarbosu?utm_source=share_via&utm_content=profile&utm_medium=member_android",
      },
    ],
  },
  {
    name: "Software",
    bgColor: "bg-green-700",
    members: [
      {
        name: "Srudyuti Dey",
        committees: ["Software"],
        image: srudyutiDeyImg,
        linkedin: "https://www.linkedin.com/in/srudyuti-dey-021620322/",
        imagePosition: "52% 54%",
        imageScale: 1.35,
      },
      {
        name: "Sutavra Mitra",
        committees: ["Software"],
        image: sutavraMitraImg,
        linkedin: "https://www.linkedin.com/in/sutavrariomitra6/",
        imagePosition: "center 48%",
      },
      {
        name: "Rishin Mukherjee",
        committees: ["Software"],
        image: rishinMukherjeeImg,
        linkedin: "https://www.linkedin.com/in/rishin-mukherjee-641397328/",
      },
    ],
  },
  {
    name: "Management",
    bgColor: "bg-blue-700",
    members: [
      {
        name: "Sarvani Jhantu Saha",
        committees: ["Management", "Graphics"],
        image: sarvaniJhantuSahaImg,
        linkedin: "https://www.linkedin.com/in/sarvani-saha-198811318",
      },
      {
        name: "Swarnavo De",
        committees: ["Management"],
        image: swarnavoDeImg,
        linkedin: "https://www.linkedin.com/in/swarnavo-de-b5519a285?utm_source=share_via&utm_content=profile&utm_medium=member_android",
      },
      {
        name: "Paridhi Khandelwal",
        committees: ["Management"],
        image: paridhiKhandelwalImg,
        linkedin: "https://www.linkedin.com/in/paridhi-khandelwal-b8889721a?utm_source=share_via&utm_content=profile&utm_medium=member_android",
      },
    ],
  },
  {
    name: "Hardware",
    bgColor: "bg-orange-700",
    members: [
      {
        name: "Iman Das",
        committees: ["Hardware"],
        image: imanDasImg,
        linkedin: "https://www.linkedin.com/in/iman-das-590553270?utm_source=share_via&utm_content=profile&utm_medium=member_android",
      },
      {
        name: "Arkadeep Roy",
        committees: ["Hardware"],
        image: arkadeepRoyImg,
        linkedin: "https://www.linkedin.com/in/arkadeeproy27",
      },
      {
        name: "Vineet Sarkar",
        committees: ["Hardware"],
        image: vineetSarkarImg,
        linkedin: "https://www.linkedin.com/in/vineet-sarkar-822242353?utm_source=share_via&utm_content=profile&utm_medium=member_android",
      },
      {
        name: "Satyam Kumar",
        committees: ["Hardware"],
        image: satyamKumarImg,
        linkedin: "https://www.linkedin.com/in/satyam-kumar-09b55a327?utm_source=share_via&utm_content=profile&utm_medium=member_ios",
      },
    ],
  },
  {
    name: "Entrepreneurship",
    bgColor: "bg-indigo-700",
    members: [
      {
        name: "Richi Paul",
        committees: ["Entrepreneurship"],
        image: richiPaulImg,
        linkedin: "https://www.linkedin.com/in/richi-paul-080b21372?utm_source=share_via&utm_content=profile&utm_medium=member_android",
      },
      {
        name: "Archisman Nebu",
        committees: ["Entrepreneurship"],
        image: archismanNebuImg,
        linkedin: "https://www.linkedin.com/in/archisman-nebu-8b40a5375?utm_source=share_via&utm_content=profile&utm_medium=member_android",
      },
      {
        name: "Tapas Dutta",
        committees: ["Entrepreneurship", "Inventory"],
        image: tapasDuttaImg,
        linkedin: "https://www.linkedin.com/in/tapas-dutta-9030d?utm_source=share_via&utm_content=profile&utm_medium=member_android",
      },
      {
        name: "Krishna Kant",
        committees: ["Entrepreneurship"],
        image: krishnaKantImg,
        linkedin: "https://www.linkedin.com/in/krishna-kant-b12bb12aa?utm_source=share_via&utm_content=profile&utm_medium=member_android",
      },
    ],
  },
  {
    name: "Inventory",
    bgColor: "bg-amber-700",
    members: [
      {
        name: "Tapas Dutta",
        committees: ["Inventory", "Entrepreneurship"],
        image: tapasDuttaImg,
        linkedin: "https://www.linkedin.com/in/tapas-dutta-9030d?utm_source=share_via&utm_content=profile&utm_medium=member_android",
      },
      {
        name: "Ahana Halder",
        committees: ["Inventory", "Graphics"],
        image: ahanaHalderImg,
        linkedin: "https://www.linkedin.com/in/ahana-halder-50b56738a?utm_source=share_via&utm_content=profile&utm_medium=member_android",
      },
      {
        name: "Shreyasi Samui",
        committees: ["Inventory"],
        image: shreyasiSamuiImg,
        linkedin: "https://www.linkedin.com/in/shreyasi-samui-23784838b?utm_source=share_via&utm_content=profile&utm_medium=member_android",
      },
    ],
  },
  {
    name: "Social Media",
    bgColor: "bg-pink-700",
    members: [
      {
        name: "Ashmit Bhadra",
        committees: ["Social Media"],
        image: ashmitBhadraImg,
        linkedin: "https://www.linkedin.com/in/ashmit-bhadra-020044383?utm_source=share_via&utm_content=profile&utm_medium=member_android",
      },
      {
        name: "Shubhranil Ghosh",
        committees: ["Social Media", "Graphics"],
        image: shubhranilGhoshImg,
        linkedin: "https://www.linkedin.com/in/shubhranil-ghosh-05572624a",
      },
      {
        name: "Deborpita Dhang",
        committees: ["Social Media"],
        image: deborpitaDhangImg,
        linkedin: "https://www.linkedin.com/in/deborpita-dhang-b84a92389?utm_source=share_via&utm_content=profile&utm_medium=member_android",
      },
    ],
  },
  {
    name: "Graphics",
    bgColor: "bg-purple-700",
    members: [
      {
        name: "Sarvani Jhantu Saha",
        committees: ["Graphics", "Management"],
        image: sarvaniJhantuSahaImg,
        linkedin: "https://www.linkedin.com/in/sarvani-saha-198811318",
      },
      {
        name: "Shubhranil Ghosh",
        committees: ["Graphics", "Social Media"],
        image: shubhranilGhoshImg,
        linkedin: "https://www.linkedin.com/in/shubhranil-ghosh-05572624a",
      },
      {
        name: "Ahana Halder",
        committees: ["Graphics", "Inventory"],
        image: ahanaHalderImg,
        linkedin: "https://www.linkedin.com/in/ahana-halder-50b56738a?utm_source=share_via&utm_content=profile&utm_medium=member_android",
      },
    ],
  },
  {
    name: "Publications & Patents",
    bgColor: "bg-teal-700",
    members: [
      {
        name: "Sangita Kanta",
        committees: ["Publications & Patents", "Events"],
        image: sangitaKantaImg,
        linkedin: "https://www.linkedin.com/in/sangita-kanta-3aa0b4389",
      },
      {
        name: "Nayonika Sarkar",
        committees: ["Publications & Patents"],
        image: nayonikaSarkarImg,
        linkedin: "https://www.linkedin.com/in/nayonika-sarkar-a093b8391",
        imagePosition: "center 45%",
      },
      {
        name: "Ruparna Dey",
        committees: ["Publications & Patents"],
        image: ruparnaDeyImg,
        linkedin: "https://www.linkedin.com/in/ruparna-dey-4425053a2?utm_source=share_via&utm_content=profile&utm_medium=member_android",
      },
    ],
  },
  {
    name: "Events",
    bgColor: "bg-cyan-700",
    members: [
      {
        name: "Trinayanee Saha",
        committees: ["Events"],
        image: trinayaneeSahaImg,
        linkedin: "https://www.linkedin.com/in/trinayanee-saha-8b27b7388?utm_source=share_via&utm_content=profile&utm_medium=member_android",
      },
      {
        name: "Sangita Kanta",
        committees: ["Events", "Publications & Patents"],
        image: sangitaKantaImg,
        linkedin: "https://www.linkedin.com/in/sangita-kanta-3aa0b4389",
      },
      {
        name: "Koyel Bandyopadhyay",
        committees: ["Events"],
        image: koyelBandyopadhyayImg,
        linkedin: "https://www.linkedin.com/in/koyel-bandyopadhyay25?utm_source=share_via&utm_content=profile&utm_medium=member_android",
        imagePosition: "center 20%",
      },
    ],
  },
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
        <div className="max-w-[90rem] mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <h2 className="text-3xl sm:text-4xl font-extrabold text-center mb-10 sm:mb-12 text-slate-900 tracking-tight">
            LEADERSHIP &amp; EXPERTISE
          </h2>

          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-4 xl:gap-5">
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
                  <div className="w-full h-56 lg:h-52 xl:h-60 relative overflow-hidden bg-gray-100">
                    <img
                      src={member.image}
                      alt={member.name}
                      className="w-full h-full object-cover object-top group-hover:scale-105 transition-transform duration-700 ease-in-out"
                    />
                  </div>

                  <CardContent className="p-4 xl:p-5 flex-1 flex flex-col relative z-10 bg-white">
                    <div className="flex items-start justify-between mb-3 gap-2">
                      <div>
                        <h3 className="text-lg xl:text-xl font-bold iedc-gray mb-1 group-hover:text-blue-700 transition-colors leading-snug">{member.name}</h3>
                        <p className="font-semibold text-blue-600 text-xs xl:text-sm leading-tight whitespace-pre-line">{member.designation}</p>
                      </div>
                      <div className={`flex-shrink-0 w-9 h-9 ${member.bgColor} rounded-full flex items-center justify-center shadow-md`}>
                        <member.icon className="text-white h-4 w-4" />
                      </div>
                    </div>

                    <div className="mt-auto pt-3 border-t border-gray-100">
                      <p className="text-gray-600 text-xs xl:text-sm leading-relaxed">{member.bio}</p>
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
                          <div
                            className="w-full h-full"
                            style={{
                              transform: member.imageScale ? `scale(${member.imageScale})` : undefined,
                              transformOrigin: member.imagePosition || 'center 10%',
                            }}
                          >
                            <img
                              src={member.image}
                              alt={member.name}
                              loading="lazy"
                              decoding="async"
                              style={{ objectPosition: member.imagePosition || 'center 10%' }}
                              className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                            />
                          </div>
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
