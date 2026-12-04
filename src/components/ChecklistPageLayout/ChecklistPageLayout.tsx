import { Outlet } from "react-router";
import { QuestionsProgressBar } from "../ui/QuestionsProgressBar";
import { DevAutoFillButton } from "../dev/DevAutoFillButton";

export function ChecklistPageLayout() {
  return (
    <>
      <QuestionsProgressBar />
      <Outlet />
      {import.meta.env.DEV && <DevAutoFillButton />}
    </>
  );
}
