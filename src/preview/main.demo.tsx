import React from 'react'
import ReactDOM from 'react-dom/client'
import { HashRouter } from 'react-router-dom'

import App from '../App'
import '../index.css'

import { AuthProvider } from '../context/AuthContext'
import { ToastProvider } from '../components/ui/Toast'
import DemoBar from './DemoBar'

/* HashRouter rather than BrowserRouter: the demo is a single static file
   served from a host that knows nothing about the app's routes. */
ReactDOM.createRoot(document.getElementById('root')!).render(
  <React.StrictMode>
    <HashRouter>
      <AuthProvider>
        <ToastProvider>
          <App />
          <DemoBar />
        </ToastProvider>
      </AuthProvider>
    </HashRouter>
  </React.StrictMode>
)
