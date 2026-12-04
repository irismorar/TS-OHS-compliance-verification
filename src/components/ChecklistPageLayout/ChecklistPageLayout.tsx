import { Outlet } from "react-router";
import { DevAutoFillButton } from "../dev/DevAutoFillButton";

export function ChecklistPageLayout() {
  return (
    <>
      <Outlet />
      {import.meta.env.DEV && <DevAutoFillButton />}
    </>
  );
}
