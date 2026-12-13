import { Link } from "wouter";
import { Lightbulb } from "lucide-react";
import { FaTwitter, FaFacebook, FaLinkedin } from "react-icons/fa";
import { InstallAppButton } from "@/components/InstallAppButton";
import iedcLogo from "@assets/IEDC_Logo_1753773593525.png";

const quickLinks = [
  { name: "Home", path: "/" },
  { name: "About Us", path: "/about" },
  { name: "People", path: "/people" },
  { name: "Events", path: "/events" },
  { name: "Gallery", path: "/gallery" },
];

const moreLinks = [
  { name: "Contact", path: "/contact" },
];

const innovationLinks = [
  { name: "Research Verticals", path: "/research-verticals" },
  { name: "Start-ups", path: "/innovation/startups" },
  { name: "Patents", path: "/innovation/patents" },
  { name: "Sponsored Research", path: "/innovation/grants" },
  { name: "Publications", path: "/innovation/publications" },
  { name: "Projects", path: "/innovation/projects" },
];

export default function Footer() {
  return (
    <footer className="bg-iedc-gray text-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
          <div>
            <div className="flex items-center mb-4">
              <img 
                src={iedcLogo} 
                alt="IEDC IEM Salt Lake Logo" 
                className="w-10 h-10 mr-3 object-contain"
              />
              <div>
                <div className="text-lg font-bold">IEDC</div>
                <div className="text-xs text-gray-300">IEM Salt Lake</div>
              </div>
            </div>
            <p className="text-gray-300 mb-4">
              Innovation and Entrepreneurship Development Center at IEM Salt Lake, fostering innovation and entrepreneurship since 2023.
            </p>
            <div className="flex space-x-4">
              <a
                href="https://twitter.com"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="IEDC on Twitter"
                className="text-gray-300 hover:text-white transition-colors p-1.5 -m-1.5"
              >
                <FaTwitter className="h-5 w-5" />
              </a>
              <a
                href="https://facebook.com"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="IEDC on Facebook"
                className="text-gray-300 hover:text-white transition-colors p-1.5 -m-1.5"
              >
                <FaFacebook className="h-5 w-5" />
              </a>
              <a
                href="https://www.linkedin.com/company/iem-iedc/"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="IEDC on LinkedIn"
                className="text-gray-300 hover:text-white transition-colors p-1.5 -m-1.5"
              >
                <FaLinkedin className="h-5 w-5" />
              </a>
            </div>
            <div className="mt-5">
              <InstallAppButton variant="footer" />
            </div>
          </div>

          <div>
            <h3 className="text-lg font-semibold mb-4">Quick Links</h3>
            <ul className="space-y-2">
              {quickLinks.map((link) => (
                <li key={link.path}>
                  <Link href={link.path} className="text-gray-300 hover:text-white transition-colors inline-block py-0.5">
                    {link.name}
                  </Link>
                </li>
              ))}
              {moreLinks.map((link) => (
                <li key={link.path}>
                  <Link href={link.path} className="text-gray-300 hover:text-white transition-colors inline-block py-0.5">
                    {link.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div className="sm:col-span-2 lg:col-span-2">
            <h3 className="text-lg font-semibold mb-4">Innovation & Research</h3>
            <ul className="grid grid-cols-1 xs:grid-cols-2 sm:grid-cols-2 gap-2">
              {innovationLinks.map((link) => (
                <li key={link.path}>
                  <Link href={link.path} className="text-gray-300 hover:text-white transition-colors text-sm inline-block py-0.5">
                    {link.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </footer>
  );
}
