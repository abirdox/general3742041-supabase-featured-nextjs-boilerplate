'use client'
import { createSlice } from '@reduxjs/toolkit'
import type { PayloadAction } from '@reduxjs/toolkit'
import { Session } from '@supabase/supabase-js'

interface user_metadata {
    email: string
    email_verified: string
    phone_verified: string
    sub: string
}
interface user {
    id: string
    aud: string
    role: string
    email: string
    email_confirmed_at: string
    phone: string
    last_sign_in_at: string
    user_metadata: user_metadata
    created_at: string
    updated_at: string
    is_anonymous: boolean
}

interface session {
    access_token: string
    token_type: string
    expires_in: string
    expires_at: string
    refresh_token: string
    user: user
}

export interface AuthState {
    authorized: boolean,
    session?: Session
}

const initialState: AuthState = {
    authorized: false,
    session: undefined
}

export const authSlice = createSlice({
    name: 'auth',
    initialState,
    reducers: {
        changeAuthorized: (state, action: PayloadAction<boolean>) => {
            state.authorized = action.payload
        },
        updateSession: (state, action: PayloadAction<Session | undefined>) => {
            state.session = action.payload
        }
    },
})

export const {
    changeAuthorized,
    updateSession
} = authSlice.actions

export default authSlice.reducer