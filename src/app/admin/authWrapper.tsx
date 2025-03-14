'use client'

import { RootState } from "@/utils/store"
import { useEffect } from "react"
import { useSelector } from "react-redux"
import { useRouter } from 'next/navigation'

export function AuthWrapper({ children }: { children: React.ReactNode }) {

    const router = useRouter()
    const authorized = useSelector((state: RootState) => state.auth.authorized)
    useEffect(() => {
        // !authorized && router.push('/signin', { scroll: false })
    }, [authorized])

    return (
        <>
            {/* {authorized && children} */}
            {children}
        </>
    )
}