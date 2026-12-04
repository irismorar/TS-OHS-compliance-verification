import { useComplianceVerificationContext } from "../../ComplianceVerificationContext";

// Development-only helper, rendered behind `import.meta.env.DEV`
export function DevAutoFillButton() {
  const { autoFillUnansweredQuestions } = useComplianceVerificationContext();

  return (
    <button
      type="button"
      onClick={autoFillUnansweredQuestions}
      className="fixed bottom-24 right-4 z-40 rounded-xl border-2 border-dashed border-amber-400 bg-amber-300/90 px-4 py-2 text-sm font-bold uppercase text-amber-950 shadow-lg transition-all duration-200 hover:-translate-y-0.5 hover:bg-amber-300"
    >
      DEV: completează tot
    </button>
  );
}
