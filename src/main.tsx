import React from "react"
import { createRoot } from "react-dom/client"
import App from "./App"
import 'react-toastify/dist/ReactToastify.css';
import "./index.css"
import "./styles/global.css"
import { Provider } from "react-redux"
import store from "./store"
import { ThemeProvider } from '@mui/material/styles';
import CssBaseline from '@mui/material/CssBaseline';
import theme from './styles/theme';
import { ToastContainer } from 'react-toastify';

const container = document.getElementById("root")
if (!container) throw new Error("Root element not found: #root")

const root = createRoot(container)

root.render(
    <Provider store={store}>
        <ThemeProvider theme={theme}>
            <CssBaseline />
            <React.StrictMode>
                <App />
                <ToastContainer position="bottom-right" autoClose={3000} />
            </React.StrictMode>
        </ThemeProvider>
    </Provider>
)