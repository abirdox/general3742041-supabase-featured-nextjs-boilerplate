'use client'
import { createSlice } from '@reduxjs/toolkit'
import type { PayloadAction } from '@reduxjs/toolkit'

type theme = 'dark-theme' | 'light-theme'
type template = 'default'

export interface AppState {
    theme: theme,
    template: template
}

const initialState: AppState = {
    theme: 'dark-theme',
    template: 'default'
}

export const appSlice = createSlice({
    name: 'app',
    initialState,
    reducers: {
        changeTheme: (state, action: PayloadAction<theme>) => {
            state.theme = action.payload
        },
        changeTemplate: (state, action: PayloadAction<template>) => {
            state.template = action.payload
        }
    },
})

export const {
    changeTheme,
    changeTemplate
} = appSlice.actions

export default appSlice.reducer