interface SectionHeadingProps {
  title: string;
  subtitle?: string;
  centered?: boolean;
  large?: boolean;
}

export default function SectionHeading({
  title,
  subtitle,
  centered = true,
  large = false,
}: SectionHeadingProps) {
  return (
    <div className={centered ? `text-center ${large ? "mb-12 sm:mb-14" : "mb-10 sm:mb-12"}` : "mb-8"}>
      <h2
        className={`font-serif font-bold tracking-[-0.015em] leading-[1.2] text-foreground ${
          large ? "text-3xl sm:text-4xl lg:text-[2.75rem]" : "text-2xl sm:text-3xl lg:text-4xl"
        }`}
      >
        {title}
      </h2>
      {subtitle && (
        <p
          className={`font-sans text-muted max-w-2xl leading-relaxed ${
            centered ? "mx-auto" : ""
          } ${large ? "mt-3 text-sm sm:text-base lg:text-lg" : "mt-2.5 text-sm sm:text-base"}`}
        >
          {subtitle}
        </p>
      )}
      <div
        className={`mt-4 h-1 bg-gradient-to-r from-primary-dark via-primary to-primary-bright rounded-full ${
          large ? "w-20" : "w-14"
        } ${centered ? "mx-auto" : ""}`}
      />
    </div>
  );
}
