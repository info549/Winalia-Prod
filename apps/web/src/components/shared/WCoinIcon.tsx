import Image from 'next/image';

type WCoinIconProps = {
  size?: number;
  className?: string;
};

export default function WCoinIcon({ size = 20, className = '' }: WCoinIconProps) {
  return (
    <Image
      src="/Icons & Currencies/PNG/W-Coins-icon.png"
      alt="W-Coins"
      width={size}
      height={size}
      style={{ width: size, height: size, minWidth: size, minHeight: size }}
      className={`inline-block flex-shrink-0 object-contain ${className}`}
      unoptimized
    />
  );
}
