import React from 'react'
import ScrollToTop from './components/common/ScrollToTop'
import { BranchProvider } from './context/BranchContext'
import AppRoutes from './routes/AppRoutes'

export default function AppContent() {
  return (
    <BranchProvider>
      <ScrollToTop />
      <AppRoutes />
    </BranchProvider>
  )
}
