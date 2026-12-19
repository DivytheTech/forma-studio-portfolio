import type { ReactNode } from "react";

/** Opening block shared by the text-led pages: large title with an offset introduction. */
export function PageIntro({ title, children }: { title: ReactNode; children?: ReactNode }) {
  return (
    <header className="frame pt-36 pb-16 md:pt-44 lg:pt-52 lg:pb-24">
      <div className="grid-layout items-end gap-y-8">
        <h1 className="col-span-4 type-display-l md:col-span-8 lg:col-span-7">{title}</h1>
        {children && (
          <div className="col-span-4 type-lead text-ink/85 md:col-span-6 md:col-start-3 lg:col-span-5 lg:col-start-8 lg:pb-2">
            {children}
          </div>
        )}
      </div>
    </header>
  );
}
