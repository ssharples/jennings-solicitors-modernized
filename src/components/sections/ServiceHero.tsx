/**
 * Service Hero Component
 * Hero section for service pages with background image
 */

import { OptimizedImage } from '@/components/shared/OptimizedImage'
import { IMAGE_SIZES } from '@/lib/image-config'

interface ServiceHeroProps {
  title: string
  description: string
  imageSrc: string
  imageAlt: string
}

export function ServiceHero({ title, description, imageSrc, imageAlt }: ServiceHeroProps) {
  return (
    <section className="relative h-[400px] md:h-[500px] overflow-hidden">
      {/* Background Image */}
      <div className="absolute inset-0 z-0">
        <OptimizedImage
          src={imageSrc}
          alt={imageAlt}
          width={IMAGE_SIZES.hero.width}
          height={IMAGE_SIZES.hero.height}
          priority={IMAGE_SIZES.hero.priority}
          quality={IMAGE_SIZES.hero.quality}
          sizes={IMAGE_SIZES.hero.sizes}
          fill={true}
          objectFit="cover"
          fallbackType="hero"
          className="w-full h-full"
        />
        {/* Overlay for text readability */}
        <div className="absolute inset-0 bg-gradient-to-r from-black/70 to-black/50" />
      </div>

      {/* Content */}
      <div className="relative z-10 container mx-auto px-4 sm:px-6 lg:px-8 h-full flex items-center">
        <div className="max-w-2xl text-white">
          <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold mb-4">
            {title}
          </h1>
          <p className="text-lg md:text-xl text-gray-200">
            {description}
          </p>
          <div className="mt-8 flex flex-wrap gap-4">
            <a
              href="#contact-form"
              className="inline-flex items-center justify-center rounded-md bg-blue-600 px-6 py-3 text-base font-medium text-white hover:bg-blue-700 transition-colors focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-2"
            >
              Get Free Consultation
            </a>
            <a
              href="tel:+441908000000"
              className="inline-flex items-center justify-center rounded-md bg-white px-6 py-3 text-base font-medium text-gray-900 hover:bg-gray-100 transition-colors focus:outline-none focus:ring-2 focus:ring-white focus:ring-offset-2"
            >
              Call Us Now
            </a>
          </div>
        </div>
      </div>
    </section>
  )
}
