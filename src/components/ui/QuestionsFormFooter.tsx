import { ChevronsLeft, ChevronsRight } from "lucide-react";
import { useNavigate } from "react-router";
import { QuestionsProgressBar } from "./QuestionsProgressBar";

type Props = {
  handleClickForward: () => void;
};

const buttonClassName =
  "flex shrink-0 items-center gap-1 rounded-xl border border-white/20 bg-white/10 px-4 py-2 text-sm font-semibold text-slate-100 shadow-sm transition-all duration-200 hover:-translate-y-0.5 hover:border-blue-400/60 hover:bg-blue-600 hover:text-white focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-blue-300";

export function QuestionsFormFooter({ handleClickForward }: Props) {
  const navigate = useNavigate();

  return (
    <footer className="sticky bottom-0 z-40 border-t border-white/20 bg-slate-950/60 shadow-2xl shadow-blue-950/40 backdrop-blur-md">
      <div className="mx-auto flex w-full max-w-6xl items-center gap-4 px-5 py-3 sm:gap-6 sm:px-8">
        <button
          onClick={() => navigate("/verificari")}
          className={buttonClassName}
        >
          <ChevronsLeft />
          <span className="uppercase sm:hidden">înapoi</span>
          <span className="hidden uppercase sm:inline">
            înapoi la listele de verificare
          </span>
        </button>

        <div className="min-w-0 flex-1">
          <QuestionsProgressBar />
        </div>

        <button onClick={handleClickForward} className={buttonClassName}>
          <span className="uppercase">generează raport</span>
          <ChevronsRight />
        </button>
      </div>
    </footer>
  );
}
