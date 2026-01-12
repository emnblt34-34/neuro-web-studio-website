import Image from "next/image"

export function Logo({ className = "" }: { className?: string }) {
  return (
    <div className={`flex items-center gap-2 ${className}`}>
      <div className="relative w-8 h-8">
        <Image src="/images/logo.png" alt="NeuroWeb Studio Logo" fill className="object-contain" />
      </div>
      {/* Text */}
      <span className="text-lg md:text-xl font-bold tracking-tight text-foreground">
        NeuroWeb<span className="text-primary">Studio</span>
      </span>
    </div>
  )
}
