import PageHero from '../components/PageHero.jsx'
import Products from '../components/Products.jsx'

export default function ProductsPage() {
  return (
    <>
      <PageHero
        icon="fa-layer-group"
        eyebrow="Our Products"
        title={<>Everything Your Office <span className="text-gradient">Runs On, In Stock</span></>}
        subtitle="Photocopiers, printers, CCTV cameras, biometric devices, networking gear, computers, and finishing machines — all available with genuine parts."
      />
      <Products />
    </>
  )
}
