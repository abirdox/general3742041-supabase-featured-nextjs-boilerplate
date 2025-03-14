'use client'

export interface SignUpHookProps {
    setState: (state: 'form' | 'otp' | 'extra') => void
}

export interface SignUpHookInterface {
}

export const useSignUpHook = (props: SignUpHookProps): SignUpHookInterface => {

    return {
    }
}