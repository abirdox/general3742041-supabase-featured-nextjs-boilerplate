'use client'

import AdminView from "@/views/admin/admin.view";
import { Suspense } from "react";
import Loading from "../loading";

export default function Home() {
  return (
    <>
      <Suspense fallback={<Loading />}>
        <AdminView />
      </Suspense>
    </>
  );
}
