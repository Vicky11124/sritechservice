import { useState, useEffect } from 'react'
import { useParams, Link, useNavigate } from 'react-router-dom'
import { updateSEO } from '../utils/seo.js'
import PageHero from '../components/PageHero.jsx'
import Icon from '../components/Icon.jsx'
import './ServiceDetailPage.css'

import { SERVICE_IMAGES } from '../assets/images'



const SERVICES_DATA = {
  'photocopier-sales-service': {
    title: 'Photocopier Sales & Service',
    icon: 'fa-copy',
    tagline: 'Premium Copier Sales, Rentals, & Maintenance in Chennai',
    desc: 'Keep your business running without interruption. We offer a full range of high-quality digital photocopier machines from leading global brands such as Canon, Konica Minolta, Ricoh, and Kyocera. Whether you need a simple black-and-white desktop copier or a high-volume color production console, we have the ideal machine for you.',
    detailedDesc: 'Our flexible copier rental plans are built around your monthly print volumes, meaning you only pay for what you use with zero upfront capital expenditure. Additionally, we provide comprehensive Annual Maintenance Contracts (AMCs) and quick on-call service responses, ensuring our certified technicians resolve any hardware issues on the same day.',
    features: [
      'Flexible lease and monthly rental plans starting at attractive rates.',
      'Certified refurbished copier options that look and perform like brand new.',
      'Comprehensive maintenance agreements (AMCs) covering toner and spares.',
      'Same-day emergency repair response to minimize office downtime.',
      'Eco-friendly machines featuring low power standby modes.',
      'Flexible upgrade paths to swap machines as your monthly printing volume increases.'
    ],
    specs: {
      'Service Type': 'Sales, Rental & Repairs',
      'Response Time': '2 - 4 Hours Guaranteed',
      'Major Brands': 'Canon, Ricoh, Kyocera, Konica',
      'Ideal For': 'Offices, Copy Centers, Schools',
      'Support Tier': '24/7 Priority Emergency Help'
    },
    faqs: [
      { q: 'Do your rental plans include toner and service support?', a: 'Yes! All of our copier rental plans include free toner supply, standard spare parts, and unlimited on-site support.' },
      { q: 'How fast do you respond to service calls?', a: 'We guarantee a 2 to 4-hour response window for businesses located in the Chennai metropolitan area.' }
    ]
  },
  'printer-sales': {
    title: 'Printer Sales & Support',
    icon: 'fa-print',
    tagline: 'Business-Class Laser, Inkjet, and Multi-Function Printers',
    desc: 'Enhance your workplace print speed and quality. We supply brand-new, high-efficiency business printers, desktop laser devices, and multi-function printers (MFPs) designed to output crisp text and vivid graphics.',
    detailedDesc: 'Choosing the right printer can drastically reduce your monthly operational costs. Our team does a complete print audit of your workspace to recommend devices with low cost-per-page counts, advanced cloud connectivity, and secure network print release options.',
    features: [
      'Laser, inkjet, and wide-format printers from Canon, HP, and Epson.',
      'Multi-function printers featuring print, copy, scan, and fax options.',
      'Cost-per-page consulting to reduce cartridge waste and paper usage.',
      'Network-configured wireless printing setups for desktops and mobile.',
      'Quick repair service for document feeder rollers and printheads.',
      'Automatic driver updates and quick wireless printing troubleshooting setup.'
    ],
    specs: {
      'Device Types': 'Laser, Inkjet, MFP Consoles',
      'Consultation': 'Free Print Cost Audit',
      'Spares Stocked': 'Drums, Rollers, Fuser Sleeves',
      'Setup Time': '1 - 2 Business Days',
      'Pricing Model': 'Direct Purchase / AMC contracts'
    },
    faqs: [
      { q: 'Which is better for my office: laser or inkjet?', a: 'Laser printers are generally faster and highly cost-effective for large volumes of text, while inkjets excel at color photos and low-volume printing.' }
    ]
  },
  'cctv': {
    title: 'CCTV Surveillance Systems',
    icon: 'fa-video',
    tagline: 'Smart HD Camera Systems & Round-the-Clock Monitoring',
    desc: 'Protect what matters most. We design, install, and service high-definition analog and IP security camera systems for businesses, warehouses, commercial blocks, and residences.',
    detailedDesc: 'Our security professionals configure secure, remote-viewing mobile apps so you can check live feeds, review historical recordings, and receive instant motion-alert notifications directly on your smartphone from anywhere in the world.',
    features: [
      'High-definition dome, bullet, and PTZ (pan-tilt-zoom) cameras.',
      'Secure network storage systems (NVR/DVR) with high storage capacities.',
      'Crystal clear night-vision and infrared surveillance sensors.',
      'Intelligent motion detection, perimeter crossing alerts, and email alarms.',
      'Neat, structured cabling that leaves zero exposed wires.',
      'Cloud backup options to secure footage even if the physical NVR is damaged.'
    ],
    specs: {
      'Resolution': 'HD 2MP, 4MP, 8MP (4K)',
      'Connectivity': 'IP / PoE / Coaxial Cabling',
      'Features': 'Remote Mobile App, AI Motion',
      'Warranty': '1 - 2 Years Manufacturer Warranty',
      'Ideal Areas': 'Offices, Warehouses, Parking Lots'
    },
    faqs: [
      { q: 'Can I view my security cameras on my phone when I am traveling?', a: 'Absolutely. We configure secure network routing so you can monitor live audio and video from anywhere.' }
    ]
  },
  'networking': {
    title: 'Networking & IT Cabling',
    icon: 'fa-network-wired',
    tagline: 'High-Speed Office LAN Cabling and Wi-Fi Configurations',
    desc: 'Build a robust, reliable communication backbone. From structured Cat6/Cat6A copper wiring to commercial wireless access points, we make sure your network stays fast and lag-free.',
    detailedDesc: 'A slow network kills team productivity. We supply, configure, and maintain business-grade routers, managed switches, and security firewalls. Our structured cabling designs prevent signal interference and allow easy troubleshooting as your team grows.',
    features: [
      'Structured LAN cabling and clean server rack termination layouts.',
      'High-capacity dual-band Wi-Fi access point installations.',
      'Router, firewall, and managed network switch configurations.',
      'Secure site-to-site VPN setups for remote employees.',
      'Bandwidth monitoring and packet prioritization (QoS) tuning.',
      'Professional network documentation and server room labeling for easy future updates.'
    ],
    specs: {
      'Cabling Standard': 'Cat6, Cat6A, Fibre Optic',
      'Hardware Setup': 'Routers, Firewalls, Access Points',
      'Testing Method': 'Fluke Cable Certified Diagnostic',
      'SLA Support': '24/7 Priority Emergency Help',
      'Security Tier': 'Enterprise WPA3 & Firewall configs'
    },
    faqs: [
      { q: 'Do you troubleshoot existing connection dropouts?', a: 'Yes, we perform network diagnostic testing to identify broken cables, network loops, or channel conflicts.' }
    ]
  },
  'computers-laptops': {
    title: 'Computers & Laptops',
    icon: 'fa-desktop',
    tagline: 'Custom Office Desktops, Business Laptops, and Hardware Support',
    desc: 'Equip your staff with dependable computing power. We supply brand-new and certified refurbished commercial-grade desktops, laptops, screens, and essential desktop accessories.',
    detailedDesc: 'Don\'t throw away sluggish hardware. Our technicians perform fast chip-level repairs, hardware diagnostics, and cost-effective upgrades (such as high-speed SSDs and RAM expansions) that restore PCs to peak operating speed.',
    features: [
      'Custom business PC builds tailored to office workloads.',
      'Refurbished corporate laptops from top tier brands at fraction-cost.',
      'High-speed SSD upgrades that make old systems boot in seconds.',
      'Operating system formatting, malware cleaning, and licensed software support.',
      'Hardware Annual Maintenance Contracts (AMCs) for office clusters.',
      'Secure data migration service to safely move all files from old systems to new ones.'
    ],
    specs: {
      'Brands Supported': 'Dell, HP, Lenovo, Custom Builds',
      'Repair Capability': 'Chip-Level Motherboard Repairs',
      'Key Upgrades': 'SATA/NVMe SSD, RAM expansions',
      'Turnaround Time': 'Same-Day / Next-Day Delivery',
      'Software Care': 'OS Install, Malware Removal'
    },
    faqs: [
      { q: 'Is it worth upgrading my old laptop to an SSD?', a: 'Definitely. Replacing a traditional hard drive with an SSD is the single most cost-effective upgrade to boost performance.' }
    ]
  },
  'toner-cartridges': {
    title: 'Toner Cartridges & Consumables',
    icon: 'fa-droplet',
    tagline: 'Premium Laser Toners, Inks, and Precision Refills',
    desc: 'Keep your documents looking sharp and dark. We supply genuine OEM and premium compatible toner cartridges and ink bottles for all major copier and printer models.',
    detailedDesc: 'Our specialized cartridge refilling process uses micro-refined chemical powder that matches standard factory densities, preventing leakage, protecting printheads, and offering similar print yields to original parts at a fraction of the cost.',
    features: [
      'Original OEM supplies from HP, Canon, Brother, and Epson.',
      'Quality-assured compatible toners offering deep blacks and rich colors.',
      'Clean, leakage-free cartridge refilling with premium powder.',
      'On-site cartridge delivery and pickup services.',
      'Replacement drums, rollers, and fuser sleeves in stock.',
      'Corporate credit accounts and easy monthly invoicing for recurring office supplies.'
    ],
    specs: {
      'Consumables': 'Laser Toners, Ink Bottles, Spares',
      'Print Yield': '100% Matching OEM page yields',
      'Powder Standard': 'ISO 9001 Certified Chemical Powder',
      'Delivery Option': 'Free On-site Delivery in Chennai',
      'Spares Stocked': 'Replacement Drums, Rollers, Fusers'
    },
    faqs: [
      { q: 'Will using compatible toner cartridges damage my printer?', a: 'Not if you buy from us. Our compatible cartridges are manufactured to match original specifications and are pre-tested for safety.' }
    ]
  },
  'biometric-systems': {
    title: 'Biometric Attendance & Access Control',
    icon: 'fa-fingerprint',
    tagline: 'Automated Attendance Tracking and Smart Access Gates',
    desc: 'Streamline your HR processes and lock down sensitive areas. We install modern biometric devices, attendance keypads, and face recognition terminals integrated with management software.',
    detailedDesc: 'Eliminate attendance fraud and tracking mistakes. We set up automated door locks (magnetic locks) for server rooms, executive offices, and warehouse gates, integrated with easy-to-use desktop report software.',
    features: [
      'High-accuracy optical fingerprint and facial scanners.',
      'Secure RFID swipe card access gates.',
      'Automated payroll export reports (excel/CSV) with time logs.',
      'Heavy-duty electromagnetic locks and push-to-exit buttons.',
      'Stand-alone and network-managed access control options.',
      'Power-backup integration to keep access control active during power cuts.'
    ],
    specs: {
      'Device Types': 'Fingerprint, Face ID, RFID card',
      'Lock Mechanism': 'Heavy Electromagnetic Locks (300kg+)',
      'Report Export': 'Excel / CSV / Payroll software sync',
      'Staff Capacity': 'Up to 5,000+ employee records',
      'System Setup': 'LAN TCP/IP networked configuration'
    },
    faqs: [
      { q: 'Can we generate weekly time reports automatically?', a: 'Yes. The management software allows you to export detailed daily, weekly, or monthly attendance reports with one click.' }
    ]
  },
  'lamination-machines': {
    title: 'Lamination & Binding Machines',
    icon: 'fa-layer-group',
    tagline: 'Heavy-Duty Document Finishing & Office Automation Tools',
    desc: 'Protect and bind your physical records. We supply and service professional lamination equipment, heavy-duty trimmers, paper shredders, and binding systems.',
    detailedDesc: 'Ensure your office manuals, marketing booklets, and certifications look crisp. We supply reliable products designed for classrooms, copy shops, print centers, and administrative departments, backed by on-site maintenance.',
    features: [
      'Hot and cold laminators supporting A4, A3, and large format sheets.',
      'Precision comb, spiral, and wire binding machines.',
      'Heavy-duty steel paper cutters and rotary trimmers.',
      'Secure cross-cut and micro-cut paper shredders.',
      'On-site warranty repair and spare heating element replacement.',
      'Comprehensive operator training on heat settings to prevent document wrinkling.'
    ],
    specs: {
      'Equipment Types': 'Hot & Cold Laminators, Trimmers',
      'Sheet Sizes': 'A4, A3, Large Format Consoles',
      'Binding Style': 'Comb, Spiral, Wire, Thermal Binding',
      'Repair Coverage': 'On-site heater element replacement',
      'Lead Time': 'Immediate Delivery from Chennai Stock'
    },
    faqs: [
      { q: 'Do you sell replacement lamination pouches?', a: 'Yes, we supply premium lamination pouches of varying sizes and mic thicknesses.' }
    ]
  }
}

export default function ServiceDetailPage() {
  const { slug } = useParams()
  const navigate = useNavigate()
  const service = SERVICES_DATA[slug]

  const [form, setForm] = useState({ name: '', email: '', phone: '', msg: '' })
  const [status, setStatus] = useState(null) // 'success', 'error'
  const [submitting, setSubmitting] = useState(false)

  // Scroll to top and set document title and SEO tags on slug/service change
  useEffect(() => {
    window.scrollTo(0, 0)
    if (service) {
      updateSEO(
        `Sri Tech Service | ${service.title}`,
        `${service.tagline}. ${service.desc.slice(0, 150)}...`
      )
    } else {
      updateSEO(
        'Sri Tech Service | Service Not Found',
        'The requested service page does not exist on Sri Tech Service.'
      )
    }
  }, [slug, service])

  if (!service) {
    return (
      <div className="container" style={{ padding: '160px 24px', textAlign: 'center' }}>
        <h2 style={{ color: 'var(--color-navy)' }}>Service Not Found</h2>
        <p style={{ marginTop: '16px', color: 'var(--color-slate)' }}>The requested service page does not exist.</p>
        <Link to="/services" className="btn btn-primary" style={{ marginTop: '24px' }}>
          Back to Services
        </Link>
      </div>
    )
  }

  const handleInput = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value })
  }

  const handleSubmit = (e) => {
    e.preventDefault()
    if (!form.name || !form.phone) {
      setStatus('error')
      return
    }

    setSubmitting(true)
    setTimeout(() => {
      setSubmitting(false)
      setStatus('success')
      setForm({ name: '', email: '', phone: '', msg: '' })
    }, 1200)
  }

  return (
    <>
      <PageHero
        title={<>{service.title} <span className="text-gradient">Services</span></>}
        subtitle={service.tagline}
        bgImage={SERVICE_IMAGES[slug]}
        breadcrumb="Service Details"
      />

      <section className="section section-alt grain-bg" style={{ paddingBottom: '80px' }}>
        <div className="container">
          <div className="service-detail-container">
            
            {/* Split Layout */}
            <div className="service-split-layout">
              <div className="service-main-content">
                <div className="section-head center" style={{ marginBottom: '24px' }}>
                  <span className="eyebrow">Overview</span>
                  <h3 style={{ marginTop: '12px' }}>Service Overview</h3>
                </div>
                <div>
                  <p className="service-intro-text">{service.desc}</p>
                  <p className="service-intro-text" style={{ marginTop: '16px' }}>{service.detailedDesc}</p>
                </div>
              </div>

              {/* Specifications Card */}
              {service.specs && (
                <div className="service-specs-card">
                  <div className="specs-title">
                    <Icon name="gears" style={{ marginRight: '8px', color: 'var(--color-primary)' }} />
                    TECHNICAL SPECIFICATIONS
                  </div>
                  <div className="specs-list">
                    {Object.entries(service.specs).map(([label, val]) => (
                      <div className="spec-item" key={label}>
                        <span className="spec-label">{label}</span>
                        <span className="spec-value">{val}</span>
                      </div>
                    ))}
                  </div>
                </div>
              )}
            </div>

            {/* Key Features Section */}
            <div className="service-features-section">
              <div className="section-head center" style={{ marginBottom: '24px' }}>
                <span className="eyebrow">Value</span>
                <h3 style={{ marginTop: '12px' }}>Key Features &amp; Benefits</h3>
              </div>
              <div className="service-features-list">
                {service.features.map((feat, i) => (
                  <div className="service-feature-item" key={i}>
                    <Icon name="circle-check" />
                    <span className="service-feature-text">{feat}</span>
                  </div>
                ))}
              </div>
            </div>

            {/* Navigation to other services */}
            <div className="services-nav-section">
              <div className="section-head center" style={{ marginBottom: '32px' }}>
                <span className="eyebrow">Explore</span>
                <h3 style={{ marginTop: '12px' }}>Other Services</h3>
              </div>
              <div className="services-nav-grid">
                {Object.keys(SERVICES_DATA)
                  .filter((key) => key !== slug)
                  .slice(0, 4)
                  .map((key) => {
                    const s = SERVICES_DATA[key]
                    return (
                      <Link to={`/services/${key}`} key={key} className="service-nav-card">
                        <Icon name={s.icon} />
                        <span>{s.title}</span>
                      </Link>
                    )
                  })}
              </div>
            </div>

            {/* Callback / Inquiry Form */}
            <div className="service-inquiry-section">
              <div className="inquiry-grid">
                <div className="inquiry-info">
                  <div className="section-head center" style={{ marginBottom: '24px' }}>
                    <span className="eyebrow">Contact Us</span>
                    <h3 style={{ marginTop: '12px' }}>Request a Custom Proposal</h3>
                  </div>
                  <p>
                    Discuss your office requirements with our specialists. Fill out this quick form and our service coordinators will reach back with diagnostic solutions and customized pricing.
                  </p>
                  <div style={{ marginTop: '24px', display: 'flex', flexDirection: 'column', gap: '12px' }}>
                    <div style={{ display: 'flex', alignItems: 'center', gap: '12px', fontSize: '14.5px', color: 'var(--color-navy)' }}>
                      <Icon name="phone" style={{ color: 'var(--color-primary)' }} />
                      <strong>+91 98402 12345</strong>
                    </div>
                    <div style={{ display: 'flex', alignItems: 'center', gap: '12px', fontSize: '14.5px', color: 'var(--color-navy)' }}>
                      <Icon name="envelope" style={{ color: 'var(--color-primary)' }} />
                      <strong>info@sritechservice.com</strong>
                    </div>
                  </div>
                </div>

                <form onSubmit={handleSubmit} className="inquiry-form">
                  <div className="form-row">
                    <input
                      type="text"
                      name="name"
                      placeholder="Your Name *"
                      value={form.name}
                      onChange={handleInput}
                      required
                    />
                    <input
                      type="tel"
                      name="phone"
                      placeholder="Phone Number *"
                      value={form.phone}
                      onChange={handleInput}
                      required
                    />
                  </div>
                  <input
                    type="email"
                    name="email"
                    placeholder="Email Address"
                    value={form.email}
                    onChange={handleInput}
                  />
                  <textarea
                    name="msg"
                    rows="3"
                    placeholder="Describe your copier, CCTV, or IT needs..."
                    value={form.msg}
                    onChange={handleInput}
                  />
                  <button type="submit" className="btn btn-accent" disabled={submitting}>
                    {submitting ? 'Sending Request...' : 'Send Inquiry'}
                  </button>

                  {status === 'success' && (
                    <div style={{ color: 'var(--color-success)', fontSize: '14px', marginTop: '8px' }}>
                      <Icon name="circle-check" /> Request sent successfully! Our team will contact you shortly.
                    </div>
                  )}
                  {status === 'error' && (
                    <div style={{ color: 'red', fontSize: '14px', marginTop: '8px' }}>
                      Please fill in your name and phone number.
                    </div>
                  )}
                </form>
              </div>
            </div>

          </div>
        </div>
      </section>
    </>
  )
}
