"use client";

import type { ReactNode } from "react";

import { useRouter } from "next/navigation";

import { RouterProvider } from "react-aria-components";

import { useSidebar } from "@/components/ui/sidebar";

export function ReactAriaRouterProvider({ children }: { children: ReactNode }) {
  const router = useRouter();
  const { setOpenMobile } = useSidebar();

  return (
    <RouterProvider
      navigate={(href) => {
        setOpenMobile(false);
        router.push(href.toString());
      }}
    >
      {children}
    </RouterProvider>
  );
}
