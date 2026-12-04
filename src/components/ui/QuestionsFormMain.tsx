import type { ReactNode } from "react";
import { QuestionsFormFooter } from "./QuestionsFormFooter";

type QuestionsFormProps = {
  children: ReactNode;
  handleClickForward: () => void;
};

export function QuestionsFormMain({
  children,
  handleClickForward,
}: QuestionsFormProps) {
  return (
    <>
      <main className="flex w-full flex-col items-center px-5 pb-10 sm:px-8">
        <section className="mx-auto w-full max-w-6xl rounded-3xl border border-white/20 bg-linear-to-br from-slate-950/60 via-slate-900/40 to-blue-950/50 px-6 py-8 shadow-2xl shadow-blue-950/20 backdrop-blur-md sm:px-12 sm:py-10">
          {children}
        </section>
      </main>
      <QuestionsFormFooter handleClickForward={handleClickForward} />
    </>
  );
}
