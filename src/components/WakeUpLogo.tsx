interface WakeUpLogoProps {
  size?: number;
}

export function WakeUpLogo({ size = 32 }: WakeUpLogoProps) {
  return (
    <img
      src="/wakeup-icon.png"
      alt=""
      width={size}
      height={size}
      className="wakeup-logo-img"
      aria-hidden="true"
    />
  );
}
