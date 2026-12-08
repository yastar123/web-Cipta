import Image from "next/image"

interface BrandLogoProps {
  className?: string
}

export function BrandLogo({ className = "h-20 w-auto object-contain" }: BrandLogoProps) {
  return (
    <Image
      src="/Logo WebCipta Agensi Digital.png"
      alt="WebCipta Digital Agency"
      width={1536}
      height={864}
      className={className}
    />
  )
}
