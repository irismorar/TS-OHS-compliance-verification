import { useComplianceVerificationContext } from "../../ComplianceVerificationContext";

export function QuestionsProgressBar() {
  const complianceVerificationContext = useComplianceVerificationContext();
  const { questionCategories } = complianceVerificationContext;

  const questions = questionCategories.flatMap(({ questions }) => questions);
  const answeredQuestionsCount = questions.filter(
    ({ questionAnswer, severity, probability }) =>
      questionAnswer !== null && severity !== null && probability !== null,
  ).length;
  const progressPercentage =
    questions.length > 0
      ? (answeredQuestionsCount / questions.length) * 100
      : 0;

  return (
    <div className="flex items-center gap-3">
      <div
        role="progressbar"
        aria-label="Întrebări completate"
        aria-valuemin={0}
        aria-valuemax={questions.length}
        aria-valuenow={answeredQuestionsCount}
        title={`${answeredQuestionsCount} / ${questions.length} întrebări completate`}
        className="relative h-2 w-full overflow-hidden rounded-full bg-white/15"
      >
        <div
          className="h-full rounded-full bg-blue-500 transition-[width] duration-500 ease-out"
          style={{ width: `${progressPercentage}%` }}
        />
      </div>
      <span className="shrink-0 text-sm font-semibold tabular-nums text-slate-200">
        {answeredQuestionsCount} / {questions.length}
      </span>
    </div>
  );
}
