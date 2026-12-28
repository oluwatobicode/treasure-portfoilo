// Handwritten title that writes itself in at the top of a page
export function PageTitle({ children }: { children: string }) {
  return (
    <h1 className="animate-write text-center font-script text-[5.75rem] leading-[1.3] sm:-ml-2 sm:text-left sm:text-[8rem] sm:leading-[1.35]">
      {children}
    </h1>
  );
}
