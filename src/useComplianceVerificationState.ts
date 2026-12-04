import { useUnitDetails } from "./useUnitDetails";
import { useQuestions } from "./useQuestions";

export function useComplianceVerificationState() {
  const {
    unitName,
    setUnitName,
    unitIdentificationNumber,
    setUnitIdentificationNumber,
    unitRegisteredOfficeAddress,
    setUnitRegisteredOfficeAddress,
    areUnitDetailsFilled,
    areVerificationDetailsFilled,
    verifiedSystemName,
    setVerifiedSystemName,
    ssmWorkersNames,
    setSsmWorkersName,
    preparedBy,
    setPreparedBy,
    resetVerificationDetails,
  } = useUnitDetails();
  const {
    questionCategories,
    firstUnansweredQuestionCategoryIndex,
    firstUnansweredQuestionIndex,
    areAllQuestionsAnswered,
    firstUnansweredQuestionRef,
    initChecklistQuestions,
    setQuestionAnswer,
    setQuestionSeverity,
    setQuestionProbability,
    setQuestionAdditionalNotes,
    computeQuestionRiskFactor,
    computeRiskTotals,
    autoFillUnansweredQuestions,
  } = useQuestions();

  return {
    // unit details
    unitName,
    setUnitName,
    unitIdentificationNumber,
    setUnitIdentificationNumber,
    unitRegisteredOfficeAddress,
    setUnitRegisteredOfficeAddress,
    areUnitDetailsFilled,
    areVerificationDetailsFilled,
    verifiedSystemName,
    setVerifiedSystemName,
    ssmWorkersNames,
    setSsmWorkersName,
    preparedBy,
    setPreparedBy,
    resetVerificationDetails,

    // questions
    questionCategories,
    firstUnansweredQuestionCategoryIndex,
    firstUnansweredQuestionIndex,
    areAllQuestionsAnswered,
    firstUnansweredQuestionRef,
    initChecklistQuestions,
    setQuestionAnswer,
    setQuestionSeverity,
    setQuestionProbability,
    setQuestionAdditionalNotes,
    computeQuestionRiskFactor,
    computeRiskTotals,
    autoFillUnansweredQuestions,
  };
}
