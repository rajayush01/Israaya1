// import { Link } from 'react-router-dom'
// import RevealText from '@/components/ui/RevealText'
// import SectionLabel from '@/components/ui/SectionLabel'
// import { stories } from '@/data/collections'

// export default function StorySection() {
//   return (
//     <section className="py-24 md:py-32 max-w-[1600px] mx-auto px-6 md:px-10">
//       <RevealText>
//         <SectionLabel>The Stories We Wear</SectionLabel>
//       </RevealText>
//       <RevealText as="h2" delay={0.1} className="font-display text-[6.5vw] md:text-[clamp(1.5rem,1.9vw,2rem)] mt-3 mb-14 leading-[1.1]">
//         Told through every chapter.
//       </RevealText>

//       <div className="grid md:grid-cols-3 gap-6">
//         {stories.map((story, i) => (
//           <RevealText key={story.slug} delay={i * 0.1}>
//             <Link to={`/stories/${story.slug}`} className="group block">
//               <div className="overflow-hidden">
//                 <img loading="eager" decoding="async"
//                   src={story.image}
//                   alt={story.title}
//                   className="w-full h-[420px] object-cover object-[50%_67%] transition-transform duration-[1200ms] ease-out group-hover:scale-105"
//                 />
//               </div>
//               <p className="text-[10px] tracking-label uppercase text-brown/50 mt-5 mb-2">
//                 {story.chapter}
//               </p>
//               <p className="font-display text-2xl mb-2">{story.title}</p>
//               <p className="text-sm text-brown/70 leading-relaxed">{story.excerpt}</p>
//               <p className="text-[10px] tracking-label uppercase underline-reveal mt-4 inline-block">
//                 Explore Story
//               </p>
//             </Link>
//           </RevealText>
//         ))}
//       </div>
//     </section>
//   )
// }








import RevealText from '@/components/ui/RevealText'
import SectionLabel from '@/components/ui/SectionLabel'
import ProductCard from '@/components/products/ProductCard'
import { useCatalog } from '@/lib/catalog'
import DataLoader from '@/components/ui/DataLoader'

const featuredProducts = [
  { id: 'sitara-chandni', names: ['sitara chandni', 'white anarkali'] },
  { id: 'kamal', names: ['kamal', 'pink suit', 'pink ombre', 'two shade of pink', 'two shades of pink'] },
  { id: 'morpankh', names: ['morpankh', 'moor pankh', 'peacock'] },
  { id: 'hansa', names: ['hansa'] },
  { id: 'noor-bahar', names: ['noor bahar', 'noorbahar'] },
]

const normalize = (value: string) => value.toLowerCase().replace(/[^a-z0-9]/g, '')

export default function StorySection() {
  const { products, loading } = useCatalog()
  const cards = featuredProducts.map(({ id, names }) => {
    return products.find((product) =>
      product.id === id || names.some((name) => normalize(product.name).includes(normalize(name))),
    )
  }).filter((product) => product !== undefined)

  return (
    <section className="py-24 md:py-32 max-w-[1600px] mx-auto px-6 md:px-10">
      <RevealText>
        <SectionLabel>Best Sellers</SectionLabel>
      </RevealText>
      <RevealText as="h2" delay={0.1} className="font-display text-[6.5vw] md:text-[clamp(1.5rem,1.9vw,2rem)] mt-3 mb-14 leading-[1.1]">
        Pieces with a story.
      </RevealText>

      {loading ? <DataLoader label="Loading pieces" /> : (
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-5 gap-x-6 gap-y-12">
        {cards.map((product, i) => (
          <RevealText key={product.id} delay={i * 0.08}>
            <ProductCard product={product} />
          </RevealText>
        ))}
      </div>
      )}
    </section>
  )
}

