import { Outlet } from "react-router";
import { DevAutoFillButton } from "../dev/DevAutoFillButton";
import { ScrollToTop } from "../ScrollToTop";

export function ChecklistPageLayout() {
  return (
    <>
      <ScrollToTop />
      <Outlet />
      {import.meta.env.DEV && <DevAutoFillButton />}
    </>
  );
}
