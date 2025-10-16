/**
 * Optimized Image Component
 * Wraps Next.js Image with fallback handling and loading states
 */

'use client'

import Image from 'next/image'
import { useState } from 'react'
import { IMAGE_FALLBACKS } from '@/lib/image-config'

interface OptimizedImageProps {
  src: string
  alt: string
  width: number
  height: number
  priority?: boolean
  quality?: number
  sizes?: string
  className?: string
  fallbackType?: 'logo' | 'hero' | 'service'
  loading?: 'lazy' | 'eager'
  fill?: boolean
  objectFit?: 'cover' | 'contain' | 'fill' | 'none' | 'scale-down'
}

export function OptimizedImage({
  src,
  alt,
  width,
  height,
  priority = false,
  quality = 85,
  sizes,
  className = '',
  fallbackType = 'service',
  loading = 'lazy',
  fill = false,
  objectFit = 'cover',
}: OptimizedImageProps) {
  const [imgSrc, setImgSrc] = useState(src)
  const [isLoading, setIsLoading] = useState(true)
  const [hasError, setHasError] = useState(false)

  const handleError = () => {
    console.warn(`Failed to load image: ${src}`)
    setHasError(true)
    setImgSrc(IMAGE_FALLBACKS[fallbackType])
  }

  const handleLoadingComplete = () => {
    setIsLoading(false)
  }

  return (
    <div className={`relative ${className}`} style={fill ? undefined : { width, height }}>
      {isLoading && !hasError && (
        <div
          className="absolute inset-0 bg-gray-200 animate-pulse rounded"
          aria-label="Loading image"
        />
      )}
      <Image
        src={imgSrc}
        alt={alt}
        width={fill ? undefined : width}
        height={fill ? undefined : height}
        fill={fill}
        priority={priority}
        quality={quality}
        sizes={sizes}
        loading={priority ? 'eager' : loading}
        onError={handleError}
        onLoadingComplete={handleLoadingComplete}
        className={`transition-opacity duration-300 ${
          isLoading ? 'opacity-0' : 'opacity-100'
        } ${fill ? `object-${objectFit}` : ''}`}
        style={fill ? { objectFit } : undefined}
      />
      {hasError && (
        <div
          className="absolute inset-0 flex items-center justify-center bg-gray-100 text-gray-400"
          aria-label="Image failed to load"
        >
          <svg
            className="w-12 h-12"
            fill="none"
            stroke="currentColor"
            viewBox="0 0 24 24"
            aria-hidden="true"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth={2}
              d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z"
            />
          </svg>
        </div>
      )}
    </div>
  )
}
