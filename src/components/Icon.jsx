import React from 'react';
import * as Fa6 from 'react-icons/fa6';

// Map icon names from the database or classes to FA6 components.
// We support both "fa-copy" style and class-like lists.
const iconMap = {
  // Brand Icons
  'google': Fa6.FaGoogle,
  'facebook-f': Fa6.FaFacebookF,
  'instagram': Fa6.FaInstagram,
  'linkedin-in': Fa6.FaLinkedinIn,
  'whatsapp': Fa6.FaWhatsapp,
  'youtube': Fa6.FaYoutube,
  'x-twitter': Fa6.FaXTwitter,

  // Solid Icons
  'arrow-right': Fa6.FaArrowRight,
  'triangle-exclamation': Fa6.FaTriangleExclamation,
  'arrow-up': Fa6.FaArrowUp,
  'award': Fa6.FaAward,
  'bolt': Fa6.FaBolt,
  'book': Fa6.FaBook,
  'briefcase': Fa6.FaBriefcase,
  'building': Fa6.FaBuilding,
  'building-columns': Fa6.FaBuildingColumns,
  'calendar-check': Fa6.FaCalendarCheck,
  'certificate': Fa6.FaCertificate,
  'chevron-down': Fa6.FaChevronDown,
  'chevron-left': Fa6.FaChevronLeft,
  'chevron-right': Fa6.FaChevronRight,
  'chevron-up': Fa6.FaChevronUp,
  'circle-check': Fa6.FaCircleCheck,
  'circle-notch': Fa6.FaCircleNotch,
  'circle-phone': Fa6.FaPhoneVolume, // FaPhoneVolume or FaPhone
  'city': Fa6.FaCity,
  'clipboard-list': Fa6.FaClipboardList,
  'clock': Fa6.FaClock,
  'clock-rotate-left': Fa6.FaClockRotateLeft,
  'copy': Fa6.FaCopy,
  'desktop': Fa6.FaDesktop,
  'droplet': Fa6.FaDroplet,
  'envelope': Fa6.FaEnvelope,
  'face-smile': Fa6.FaFaceSmile,
  'file-contract': Fa6.FaFileContract,
  'file-invoice': Fa6.FaFileInvoice,
  'file-signature': Fa6.FaFileSignature,
  'fingerprint': Fa6.FaFingerprint,
  'gear': Fa6.FaGear,
  'gears': Fa6.FaGears,
  'graduation-cap': Fa6.FaGraduationCap,
  'headset': Fa6.FaHeadset,
  'hospital': Fa6.FaHospital,
  'industry': Fa6.FaIndustry,
  'landmark': Fa6.FaLandmark,
  'laptop': Fa6.FaLaptop,
  'layer-group': Fa6.FaLayerGroup,
  'location-dot': Fa6.FaLocationDot,
  'network-wired': Fa6.FaNetworkWired,
  'paper-plane': Fa6.FaPaperPlane,
  'phone': Fa6.FaPhone,
  'print': Fa6.FaPrint,
  'school': Fa6.FaSchool,
  'screwdriver-wrench': Fa6.FaScrewdriverWrench,
  'server': Fa6.FaServer,
  'shield-halved': Fa6.FaShieldHalved,
  'shop': Fa6.FaShop,
  'square-check': Fa6.FaSquareCheck,
  'star': Fa6.FaStar,
  'star-half-stroke': Fa6.FaStarHalfStroke,
  'store': Fa6.FaStore,
  'tags': Fa6.FaTags,
  'video': Fa6.FaVideo,
};

function normalizeName(name) {
  if (!name) return '';
  // Extract the specific icon name:
  // e.g., "fa-solid fa-copy" -> "copy"
  // e.g., "fa-brands fa-google" -> "google"
  // e.g., "fa-copy" -> "copy"
  let clean = name.trim();
  
  // Handle multi-class string like "fa-solid fa-screwdriver-wrench"
  const classes = clean.split(/\s+/);
  for (const cls of classes) {
    if (cls.startsWith('fa-') && cls !== 'fa-solid' && cls !== 'fa-regular' && cls !== 'fa-brands') {
      return cls.substring(3);
    }
  }
  
  if (clean.startsWith('fa-')) {
    return clean.substring(3);
  }
  return clean;
}

export default function Icon({ name, className = '', ...props }) {
  const normalized = normalizeName(name || className);
  const IconComponent = iconMap[normalized];

  if (!IconComponent) {
    console.warn(`Icon "${name || className}" (normalized: "${normalized}") not found in Icon.jsx`);
    // Fallback indicator
    return <span className={`icon-fallback ${className}`} {...props}>■</span>;
  }

  return <IconComponent className={className} {...props} />;
}
