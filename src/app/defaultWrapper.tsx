'use client'

import { ToastContainer } from 'react-toastify';
import { PrimeReactProvider } from 'primereact/api';
import { useDispatch, useSelector } from 'react-redux';
import { changeTheme } from '@/features/app/redux/slice';
import { RootState } from '@/utils/store';
import { CustomProvider } from 'rsuite';

export function DefaultWrapper({ children }: { children: React.ReactNode }) {

    const dispatch = useDispatch();
    const theme = useSelector((state: RootState) => state.app.theme)
    const darkThemeMq = window.matchMedia("(prefers-color-scheme: dark)");
    darkThemeMq.addListener(e => {
        if (e.matches) {
            dispatch(changeTheme('dark-theme'))
        } else {
            dispatch(changeTheme('light-theme'))
        }
    });

    return (
        <>
            <CustomProvider theme={theme == 'dark-theme' ? 'dark' : 'light'}>
                <div className={theme}>
                    <PrimeReactProvider>
                        {children}
                        <ToastContainer
                            position="top-center"
                            autoClose={5000}
                            hideProgressBar={false}
                            newestOnTop={false}
                            closeOnClick
                            rtl={false}
                            pauseOnFocusLoss
                            draggable
                            pauseOnHover
                            theme="dark" />
                    </PrimeReactProvider>
                </div>
            </CustomProvider>
        </>
    )
}