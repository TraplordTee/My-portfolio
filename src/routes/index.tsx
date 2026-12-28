import { createFileRoute } from '@tanstack/react-router'
import {
  About,
  BrandMarquee,
  Contact,
  Experience,
  Footer,
  Header,
  Hero,
  Testimonials,
  Work,
} from '@/components/portfolio/sections'

export const Route = createFileRoute('/')({
  component: Home,
})

function Home() {
  return (
    <div className="mx-auto max-w-content px-3 pt-3 sm:px-5">
      <Header />
      <main className="mt-3 grid gap-3">
        <Hero />
        <BrandMarquee />
        <Work />
        <About />
        <Experience />
        <Testimonials />
        <Contact />
      </main>
      <Footer />
    </div>
  )
}
