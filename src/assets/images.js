// ── Centralized service image exports ──
// Import once, use everywhere — avoids duplicate imports across 4+ files

import biometricImg from './hero-images/biometric-systems.webp'
import cctvImg from './hero-images/cctv.webp'
import computersImg from './hero-images/computers-laptops.webp'
import laminationImg from './hero-images/lamination-machines.webp'
import networkingImg from './hero-images/networking.webp'
import photocopierImg from './hero-images/photocopier-sales-service.webp'
import printerImg from './hero-images/printer-sales.webp'
import tonerImg from './hero-images/toner-cartridges.webp'

export {
  biometricImg,
  cctvImg,
  computersImg,
  laminationImg,
  networkingImg,
  photocopierImg,
  printerImg,
  tonerImg
}

// Pre-built arrays for common usage patterns
export const HERO_SLIDES = [
  photocopierImg,
  cctvImg,
  networkingImg,
  computersImg,
  biometricImg,
  printerImg,
  laminationImg,
  tonerImg
]

export const SLIDESHOW_IMAGES = [
  { img: photocopierImg, label: 'Photocopier Service' },
  { img: cctvImg, label: 'CCTV Security' },
  { img: networkingImg, label: 'Networking Solutions' },
  { img: computersImg, label: 'Computers & Laptops' },
  { img: biometricImg, label: 'Biometric Attendance' },
  { img: printerImg, label: 'Printer Sales & Support' },
  { img: laminationImg, label: 'Lamination Machines' },
  { img: tonerImg, label: 'Toner Cartridges' }
]

export const SERVICE_IMAGES = {
  'biometric-systems': biometricImg,
  'cctv': cctvImg,
  'computers-laptops': computersImg,
  'lamination-machines': laminationImg,
  'networking': networkingImg,
  'photocopier-sales-service': photocopierImg,
  'printer-sales': printerImg,
  'toner-cartridges': tonerImg
}
