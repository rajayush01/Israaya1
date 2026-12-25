// import RevealText from '@/components/ui/RevealText'
// import SectionLabel from '@/components/ui/SectionLabel'
// import placeholderPerson from '@/assets/Placeholder-person.jpg'

// const testimonials = [
//   {
//     quote:
//       "Every time I wear Israaya’s Madhura set, I get stopped and asked where I got it from. The breathability is unmatched, the fit is spot on and the length is exactly right — not too long, not too big. The quality genuinely surprised me, you can tell so much care went into it. 10/10 experience, already thinking about my next order.",
//     name: 'Sakshi Arya',
//     occasion: 'Madhura Set',
//     image:
//       'https://pub-5910ba650a5b4f4ba76486d5a3630c49.r2.dev/Israaya-Media-Assets/Testimonial1.webp',
//   },
//   {
//     quote:
//       "Literally so obsessed with the product, colours and the work. It is literally out of my Pinterest dreams, the outfit is so fun and dreamy. Everything has come out so well beautifully. So happy with my purchase.",
//     name: 'Rhea Bhambri',
//     occasion: 'A dreamy purchase',
//     image:
//       'https://pub-5910ba650a5b4f4ba76486d5a3630c49.r2.dev/Israaya-Media-Assets/Testimonial2.webp',
//   },
//   {
//     quote:
//       "Khushi, everyone loved the outfit so much. It was such a lovely experience. At least 10 people asked me where it was from, it looked so beautiful. I have recommended your brand to so many people.",
//     name: 'Vanshika',
//     occasion: 'A special celebration',
//     image: placeholderPerson,
//   },
//   {
//     quote:
//       "I'm obsessed with the white Anarkali, it's even more beautiful than I imagined. The silver zardozi work combined with the white looks so graceful and elegant, perfect for my Diwali look. It's also really comfortable to wear and the perfect fitting. It's lovely to find a brand that does traditional craftsmanship this well. I'll definitely be shopping with Israaya again.",
//     name: 'Ashi',
//     occasion: 'Diwali elegance',
//     image: placeholderPerson,
//   },
//   {
//     quote:
//       'I just wanted to tell you I loved the Noor Bahar suit, it’s the perfect peach colour and the silver detailing made it so much more elegant. The fit was really comfortable and I can’t wait to style it in so many different ways. Thank you so much 💗✨',
//     name: 'Kritika Kapoor',
//     occasion: 'Noor Bahar',
//     image: placeholderPerson,
//   },
// ]

// export default function Testimonials() {
//   return (
//     <section className="py-24 md:py-36 bg-cream overflow-hidden">
//       <style>{`
//         @keyframes testimonial-scroll {
//           from {
//             transform: translateX(0);
//           }
//           to {
//             transform: translateX(-50%);
//           }
//         }

//         .testimonial-track {
//           display: flex;
//           width: max-content;
//           animation: testimonial-scroll 55s linear infinite;
//           will-change: transform;
//         }

//         .testimonial-carousel:hover .testimonial-track {
//           animation-play-state: paused;
//         }

//         .testimonial-card {
//           position: relative;
//           width: 340px;
//           min-height: 410px;
//           flex-shrink: 0;
//           transition: transform 700ms cubic-bezier(.2,.7,.2,1);
//         }

//         @media (min-width: 768px) {
//           .testimonial-card {
//             width: 440px;
//             min-height: 480px;
//           }
//         }

//         .testimonial-card:hover {
//           transform: translateY(-6px);
//         }

//         .testimonial-stitch {
//           border: 1px dashed rgba(112, 82, 60, 0.35);
//           transition: border-color 500ms ease;
//         }

//         .testimonial-card:hover .testimonial-stitch {
//           border-color: rgba(112, 82, 60, 0.8);
//         }

//         .testimonial-ornament {
//           position: absolute;
//           z-index: 2;
//           font-size: 13px;
//           color: rgba(112, 82, 60, 0.45);
//           transition: transform 500ms ease, color 500ms ease;
//         }

//         .testimonial-card:hover .testimonial-ornament {
//           color: rgba(112, 82, 60, 0.85);
//         }

//         .testimonial-card:hover .ornament-tl {
//           transform: rotate(45deg);
//         }

//         .testimonial-card:hover .ornament-tr {
//           transform: rotate(-45deg);
//         }

//         .testimonial-card:hover .ornament-bl {
//           transform: rotate(-45deg);
//         }

//         .testimonial-card:hover .ornament-br {
//           transform: rotate(45deg);
//         }

//         .testimonial-carousel {
//           -webkit-mask-image: linear-gradient(
//             to right,
//             transparent,
//             black 5%,
//             black 95%,
//             transparent
//           );

//           mask-image: linear-gradient(
//             to right,
//             transparent,
//             black 5%,
//             black 95%,
//             transparent
//           );
//         }

//         @media (prefers-reduced-motion: reduce) {
//           .testimonial-track {
//             animation: none;
//           }

//           .testimonial-card {
//             transition: none;
//           }
//         }
//       `}</style>

//       {/* Heading */}
//       <div className="max-w-[1600px] mx-auto px-6 md:px-10">
//         <RevealText>
//           <SectionLabel>Words from Our Women</SectionLabel>
//         </RevealText>

//         <RevealText
//           delay={0.1}
//           as="h2"
//           className="font-display text-[6.5vw] md:text-[clamp(1.5rem,1.9vw,2rem)] leading-[1.1] mt-4 max-w-4xl"
//         >
//           Worn with love.
//           <br />
//           Remembered forever.
//         </RevealText>

//         <RevealText delay={0.2}>
//           <p className="text-brown/60 text-sm md:text-base mt-6 max-w-md leading-relaxed">
//             Every piece finds its own story, in the moments it is worn
//             and the memories it becomes a part of.
//           </p>
//         </RevealText>
//       </div>

//       {/* Carousel */}
//       <div className="testimonial-carousel relative mt-16 md:mt-24">
//         <div className="testimonial-track gap-6 md:gap-8 px-6 md:px-10">
//           {/* Original cards */}
//           {testimonials.map((t, i) => (
//             <article
//               key={`original-${i}`}
//               className="testimonial-card group flex flex-col justify-between bg-white p-8 md:p-12"
//             >
//               {/* Outer frame */}
//               <div className="absolute inset-0 border border-brown/20 pointer-events-none" />

//               {/* Stitched frame */}
//               <div className="testimonial-stitch absolute inset-[14px] md:inset-[18px] pointer-events-none" />

//               {/* Corner ornaments */}
//               <span className="testimonial-ornament ornament-tl top-3 left-3">
//                 ✳
//               </span>

//               <span className="testimonial-ornament ornament-tr top-3 right-3">
//                 ✳
//               </span>

//               <span className="testimonial-ornament ornament-bl bottom-3 left-3">
//                 ✳
//               </span>

//               <span className="testimonial-ornament ornament-br bottom-3 right-3">
//                 ✳
//               </span>

//               {/* Quote */}
//               <div className="relative z-10">
//                 <span
//                   aria-hidden="true"
//                   className="block font-display text-7xl md:text-8xl text-brown/20 leading-[0.7] transition-colors duration-500 group-hover:text-brown/40"
//                 >
//                   “
//                 </span>

//                 <blockquote className="font-display text-xl md:text-3xl leading-relaxed text-brown/90 mt-5">
//                   {t.quote}
//                 </blockquote>
//               </div>

//               {/* Customer */}
//               <div className="relative z-10 mt-12 pt-6 border-t border-brown/15 flex items-end justify-between">
//                 <div className="flex items-center gap-4">
//                   <img
//                     src={t.image}
//                     alt={t.name}
//                     className="w-12 h-12 rounded-full object-cover"
//                   />

//                   <div>
//                     <p className="text-xs tracking-[0.18em] uppercase text-brown">
//                       {t.name}
//                     </p>

//                     <p className="text-xs text-brown/50 mt-2">
//                       {t.occasion}
//                     </p>
//                   </div>
//                 </div>

//                 <span className="font-display text-2xl text-brown/30 transition-transform duration-500 group-hover:translate-x-1">
//                   ↗
//                 </span>
//               </div>
//             </article>
//           ))}

//           {/* Duplicate cards for seamless loop */}
//           {testimonials.map((t, i) => (
//             <article
//               key={`duplicate-${i}`}
//               aria-hidden="true"
//               className="testimonial-card group flex flex-col justify-between bg-cream p-8 md:p-12"
//             >
//               {/* Outer frame */}
//               <div className="absolute inset-0 border border-brown/20 pointer-events-none" />

//               {/* Stitched frame */}
//               <div className="testimonial-stitch absolute inset-[14px] md:inset-[18px] pointer-events-none" />

//               {/* Corner ornaments */}
//               <span className="testimonial-ornament ornament-tl top-3 left-3">
//                 ✳
//               </span>

//               <span className="testimonial-ornament ornament-tr top-3 right-3">
//                 ✳
//               </span>

//               <span className="testimonial-ornament ornament-bl bottom-3 left-3">
//                 ✳
//               </span>

//               <span className="testimonial-ornament ornament-br bottom-3 right-3">
//                 ✳
//               </span>

//               {/* Quote */}
//               <div className="relative z-10">
//                 <span
//                   aria-hidden="true"
//                   className="block font-display text-7xl md:text-8xl text-brown/20 leading-[0.7] transition-colors duration-500 group-hover:text-brown/40"
//                 >
//                   “
//                 </span>

//                 <blockquote className="font-display text-xl md:text-3xl leading-relaxed text-brown/90 mt-5">
//                   {t.quote}
//                 </blockquote>
//               </div>

//               {/* Customer */}
//               <div className="relative z-10 mt-12 pt-6 border-t border-brown/15 flex items-end justify-between">
//                 <div className="flex items-center gap-4">
//                   <img
//                     src={t.image}
//                     alt=""
//                     className="w-12 h-12 rounded-full object-cover"
//                   />

//                   <div>
//                     <p className="text-xs tracking-[0.18em] uppercase text-brown">
//                       {t.name}
//                     </p>

//                     <p className="text-xs text-brown/50 mt-2">
//                       {t.occasion}
//                     </p>
//                   </div>
//                 </div>

//                 <span className="font-display text-2xl text-brown/30">
//                   ↗
//                 </span>
//               </div>
//             </article>
//           ))}
//         </div>
//       </div>

//       {/* Footer text */}
//       <div className="max-w-[1600px] mx-auto px-6 md:px-10 mt-10">
//         <p className="text-[10px] uppercase tracking-[0.25em] text-brown/40">
//           Made with care. Worn with love.
//         </p>
//       </div>
//     </section>
//   )
// }







import RevealText from "@/components/ui/RevealText";
import SectionLabel from "@/components/ui/SectionLabel";
import placeholderPerson from "@/assets/Placeholder-person.jpg";

const testimonials = [
  {
    quote:
      "Every time I wear Israaya’s Madhura set, I get stopped and asked where I got it from. The breathability is unmatched, the fit is spot on and the length is exactly right — not too long, not too big. The quality genuinely surprised me, you can tell so much care went into it. 10/10 experience, already thinking about my next order.",
    name: "Sakshi Arya",
    occasion: "Madhura Set",
    image:
      "https://pub-5910ba650a5b4f4ba76486d5a3630c49.r2.dev/Israaya-Media-Assets/Testimonial1.webp",
  },
  {
    quote:
      "Literally so obsessed with the product, colours and the work. It is literally out of my Pinterest dreams, the outfit is so fun and dreamy. Everything has come out so well beautifully. So happy with my purchase.",
    name: "Rhea Bhambri",
    occasion: "A dreamy purchase",
    image:
      "https://pub-5910ba650a5b4f4ba76486d5a3630c49.r2.dev/Israaya-Media-Assets/Testimonial2.webp",
  },
  {
    quote:
      "Khushi, everyone loved the outfit so much. It was such a lovely experience. At least 10 people asked me where it was from, it looked so beautiful. I have recommended your brand to so many people.",
    name: "Vanshika",
    occasion: "A special celebration",
    image: placeholderPerson,
  },
  {
    quote:
      "I'm obsessed with the white Anarkali, it's even more beautiful than I imagined. The silver zardozi work combined with the white looks so graceful and elegant, perfect for my Diwali look. It's also really comfortable to wear and the perfect fitting. It's lovely to find a brand that does traditional craftsmanship this well. I'll definitely be shopping with Israaya again.",
    name: "Ashi",
    occasion: "Diwali elegance",
    image: placeholderPerson,
  },
  {
    quote:
      "I just wanted to tell you I loved the Noor Bahar suit, it’s the perfect peach colour and the silver detailing made it so much more elegant. The fit was really comfortable and I can’t wait to style it in so many different ways. Thank you so much 💗✨",
    name: "Kritika Kapoor",
    occasion: "Noor Bahar",
    image: placeholderPerson,
  },

  {
    quote:
      "I received the outfit a few days ago. I absolutely loved the quality of the fabric, it's so soft and gentle on the skin, which is especially important to me because I have sensitive skin. Everyone loved how the outfit looked on me, too! Thank you so much. I absolutely loved it. 🥰",
    name: "Ria Batra",
    occasion: "A beautiful experience",
    image: placeholderPerson,
  },
  {
    quote:
      "The fabric quality and work is just wow, it is beautiful. Love my outfit, will purchase more pieces soon. Extremely satisfied.",
    name: "Jasbir Kaur",
    occasion: "Craftsmanship & Quality",
    image: placeholderPerson,
  },
  {
    quote:
      "Extremely happy with my custom outfits. Matched my vision perfectly and all outfits are beautiful. Everyone asked me about where I bought my outfits from, the design and quality speak for itself. 10/10 experience.",
    name: "Simran Manocha",
    occasion: "Custom Creations",
    image: "https://pub-5910ba650a5b4f4ba76486d5a3630c49.r2.dev/Israaya-Media-Assets/ISRAI1.jpg",
  },
  {
    quote:
      "Loved my outfit. It fits perfectly. Suits me so well.",
    name: "Taneesha Adlakha",
    occasion: "Perfect Fit",
    image: "https://pub-5910ba650a5b4f4ba76486d5a3630c49.r2.dev/Israaya-Media-Assets/ISRA3.jpg",
  },
  {
    quote:
      "Received my outfit. It is so pretty. Especially the quality of hand embroidery is soo good and so intricate. I loved it.",
    name: "Priyanka Singhal",
    occasion: "Handcrafted Elegance",
    image: "https://pub-5910ba650a5b4f4ba76486d5a3630c49.r2.dev/Israaya-Media-Assets/ISRT1.JPG",
  },
];

export default function Testimonials() {
  return (
    <section className="cv-auto py-14 md:py-20 lg:py-28 bg-cream overflow-hidden">
      <style>{`
        @keyframes testimonial-scroll {
          from {
            transform: translateX(0);
          }
          to {
            transform: translateX(-50%);
          }
        }

        .testimonial-track {
          display: flex;
          width: max-content;
          animation: testimonial-scroll 55s linear infinite;
          will-change: transform;
        }

        .testimonial-carousel:hover .testimonial-track {
          animation-play-state: paused;
        }

 /* Mobile */
.testimonial-card {
  position: relative;
  width: 250px;
  min-height: 240px;
  flex-shrink: 0;
  transition: transform 700ms cubic-bezier(.2,.7,.2,1);
}

/* Tablet */
@media (min-width: 768px) {
  .testimonial-card {
    width: 290px;
    min-height: 260px;
  }
}

/* Desktop */
@media (min-width: 1280px) {
  .testimonial-card {
    width: 330px;
    min-height: 280px;
  }
}

/* Large desktop */
@media (min-width: 1600px) {
  .testimonial-card {
    width: 340px;
    min-height: 280px;
  }
}

        .testimonial-card:hover {
          transform: translateY(-6px);
        }

        .testimonial-stitch {
          border: 1px dashed rgba(112, 82, 60, 0.35);
          transition: border-color 500ms ease;
        }

        .testimonial-card:hover .testimonial-stitch {
          border-color: rgba(112, 82, 60, 0.8);
        }

        .testimonial-ornament {
          position: absolute;
          z-index: 2;
          font-size: 11px;
          color: rgba(112, 82, 60, 0.45);
          transition: transform 500ms ease, color 500ms ease;
        }

        .testimonial-card:hover .testimonial-ornament {
          color: rgba(112, 82, 60, 0.85);
        }

        .testimonial-card:hover .ornament-tl {
          transform: rotate(45deg);
        }

        .testimonial-card:hover .ornament-tr {
          transform: rotate(-45deg);
        }

        .testimonial-card:hover .ornament-bl {
          transform: rotate(-45deg);
        }

        .testimonial-card:hover .ornament-br {
          transform: rotate(45deg);
        }

        .testimonial-carousel {
          -webkit-mask-image: linear-gradient(
            to right,
            transparent,
            black 5%,
            black 95%,
            transparent
          );

          mask-image: linear-gradient(
            to right,
            transparent,
            black 5%,
            black 95%,
            transparent
          );
        }

        @media (prefers-reduced-motion: reduce) {
          .testimonial-track {
            animation: none;
          }

          .testimonial-card {
            transition: none;
          }
        }
      `}</style>

      {/* Heading */}
      <div className="max-w-[1600px] mx-auto px-5 md:px-10">
        <RevealText>
          <SectionLabel>Words from Our Women</SectionLabel>
        </RevealText>

        <RevealText
          delay={0.1}
          as="h2"
          className="font-display text-[6.5vw] md:text-[clamp(1.5rem,1.9vw,2rem)] leading-[1.1] mt-4 max-w-4xl"
        >
          Worn with love.
          <br />
          Remembered forever.
        </RevealText>

        <RevealText delay={0.2}>
          <p className="text-brown/60 text-sm md:text-base mt-6 max-w-md leading-relaxed">
            Every piece finds its own story, in the moments it is worn and the
            memories it becomes a part of.
          </p>
        </RevealText>
      </div>

      {/* Carousel */}
      <div className="testimonial-carousel relative mt-10 md:mt-14">
        <div className="testimonial-track gap-4 md:gap-6 lg:gap-8 px-5 md:px-10">
          {/* Original cards */}
          {testimonials.map((t, i) => (
            <article
              key={`original-${i}`}
              className="testimonial-card group flex flex-col justify-between bg-white p-4 md:p-5 lg:p-6"
            >
              {/* Outer frame */}
              <div className="absolute inset-0 border border-brown/20 pointer-events-none" />

              {/* Stitched frame */}
              <div className="testimonial-stitch absolute inset-[9px] md:inset-[11px] pointer-events-none" />

              {/* Corner ornaments */}
              <span className="testimonial-ornament ornament-tl top-2 left-2">
                ✳︎
              </span>

              <span className="testimonial-ornament ornament-tr top-2 right-2">
                ✳︎
              </span>

              <span className="testimonial-ornament ornament-bl bottom-2 left-2">
                ✳︎
              </span>

              <span className="testimonial-ornament ornament-br bottom-2 right-2">
                ✳︎
              </span>

              {/* Quote */}
              <div className="relative z-10">
                <span
                  aria-hidden="true"
                  className="block font-display text-3xl md:text-4xl text-brown/20 leading-[0.7] transition-colors duration-500 group-hover:text-brown/40"
                >
                  “
                </span>

                <blockquote className="font-display text-[13px] md:text-sm lg:text-base leading-relaxed text-brown/90 mt-2">
                  {t.quote}
                </blockquote>
              </div>

              {/* Customer */}
              <div className="relative z-10 mt-4 pt-3 border-t border-brown/15 flex items-end justify-between">
                <div className="flex items-center gap-3">
                  <img
                    src={t.image}
                    alt={t.name}
                    className="w-8 h-8 md:w-9 md:h-9 rounded-full object-cover"
                  />

                  <div>
                    <p className="text-[10px] md:text-xs tracking-[0.15em] uppercase text-brown">
                      {t.name}
                    </p>

                    <p className="text-[10px] md:text-xs text-brown/50 mt-1.5">
                      {t.occasion}
                    </p>
                  </div>
                </div>

                <span className="font-display text-lg text-brown/30 transition-transform duration-500 group-hover:translate-x-1">
                  ↗︎
                </span>
              </div>
            </article>
          ))}

          {/* Duplicate cards for seamless loop */}
          {testimonials.map((t, i) => (
            <article
              key={`duplicate-${i}`}
              aria-hidden="true"
              className="testimonial-card group flex flex-col justify-between bg-white p-4 md:p-5 lg:p-6"
            >
              {/* Outer frame */}
              <div className="absolute inset-0 border border-brown/20 pointer-events-none" />

              {/* Stitched frame */}
              <div className="testimonial-stitch absolute inset-[9px] md:inset-[11px] pointer-events-none" />

              {/* Corner ornaments */}
              {/* <span className="testimonial-ornament ornament-tl top-2 left-2">
                ✳︎
              </span>

              <span className="testimonial-ornament ornament-tr top-2 right-2">
                ✳︎
              </span>

              <span className="testimonial-ornament ornament-bl bottom-2 left-2">
                ✳︎
              </span>

              <span className="testimonial-ornament ornament-br bottom-2 right-2">
                ✳︎
              </span> */}

              {/* Quote */}
              <div className="relative z-10">
                <span
                  aria-hidden="true"
                  className="block font-display text-3xl md:text-4xl text-brown/20 leading-[0.7] transition-colors duration-500 group-hover:text-brown/40"
                >
                  “
                </span>

                <blockquote className="font-display text-[13px] md:text-sm lg:text-base leading-relaxed text-brown/90 mt-2">
                  {t.quote}
                </blockquote>
              </div>

              {/* Customer */}
              <div className="relative z-10 mt-4 pt-3 border-t border-brown/15 flex items-end justify-between">
                <div className="flex items-center gap-3">
                  <img
                    src={t.image}
                    alt=""
                    className="w-8 h-8 md:w-9 md:h-9 rounded-full object-cover"
                  />

                  <div>
                    <p className="text-[10px] md:text-xs tracking-[0.15em] uppercase text-brown">
                      {t.name}
                    </p>

                    <p className="text-[10px] md:text-xs text-brown/50 mt-1.5">
                      {t.occasion}
                    </p>
                  </div>
                </div>

                <span className="font-display text-lg text-brown/30">
                  ↗︎
                </span>
              </div>
            </article>
          ))}
        </div>
      </div>

      {/* Footer text */}
      <div className="max-w-[1600px] mx-auto px-5 md:px-10 mt-8 md:mt-10">
        <p className="text-[10px] uppercase tracking-[0.25em] text-brown/40">
          Made with care. Worn with love.
        </p>
      </div>
    </section>
  );
}
