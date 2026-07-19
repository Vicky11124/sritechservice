import PageHero from '../components/PageHero.jsx'
import Industries from '../components/Industries.jsx'

export default function IndustriesPage() {
  return (
    <>
      <PageHero
        icon="fa-building"
        eyebrow="Industries We Serve"
        title={<>Supporting Organizations <span className="text-gradient">of Every Kind</span></>}
        subtitle="From hospitals and banks to schools and government offices — Sri Tech Service is trusted across every sector for reliable office technology."
      />
      <Industries />
    </>
  )
}
