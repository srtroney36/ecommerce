"use client";

interface StageHeaderProps {
  headingTop: string;
  headingBottom: string;
  className?: string;
}

/** Centered single-line section heading used across all Levels. */
export function StageHeader({
  headingTop,
  headingBottom,
  className = "mb-9",
}: StageHeaderProps) {
  return (
    <div className={`mx-auto flex w-full flex-col items-center text-center ${className}`}>
      <h2 className="text-[24px] leading-[1.2] font-extrabold tracking-tight text-[#141414] sm:text-[32px] lg:text-[38px] xl:text-[42px] lg:whitespace-nowrap">
        <span>{headingTop}</span>{" "}
        <span className="text-[#4D9100]">{headingBottom}</span>
      </h2>
    </div>
  );
}
