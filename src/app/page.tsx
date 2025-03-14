import AppView from "@/views/app/app.view";
import { Suspense } from "react";
import Loading from "./loading";

export default function Home() {
  return (
    <>
      <Suspense fallback={<Loading />}>
        <AppView />
      </Suspense>
    </>
  );
}
