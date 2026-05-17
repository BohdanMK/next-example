"use client"

import { useAushStore } from "@/store/auth";
import { useSession } from "next-auth/react";
import { useEffect } from "react";
import { set } from "zod";

interface IAppLoaderProps {
    children: React.ReactNode
}

const AppLoader = ({ children }: IAppLoaderProps) => {
    const { status, data: session } = useSession()
    const { setAuthState } = useAushStore()

    useEffect(() => {
        setAuthState(status as "loading" | "authenticated" | "unauthenticated", session)
    }, [status, session, setAuthState])

  return (
   <>{children}</>
  );
}

export default AppLoader;