import { createContext, useContext, useState, useCallback } from 'react'
import { loadData, saveData } from '../utils/storage'

const AppContext = createContext(null)

export function AppProvider({ children }) {
  const [data, setData] = useState(loadData)

  const updateSection = useCallback((section, values) => {
    setData((prev) => {
      const next = { ...prev, [section]: { ...prev[section], ...values } }
      saveData(next)
      return next
    })
  }, [])

  const setFundingTable = useCallback((rows) => {
    setData((prev) => {
      const next = { ...prev, fundingTable: rows }
      saveData(next)
      return next
    })
  }, [])

  const addFundingRow = useCallback((row) => {
    setData((prev) => {
      const next = { ...prev, fundingTable: [...prev.fundingTable, row] }
      saveData(next)
      return next
    })
  }, [])

  const updateFundingRow = useCallback((id, updates) => {
    setData((prev) => {
      const next = {
        ...prev,
        fundingTable: prev.fundingTable.map((row) =>
          row.id === id ? { ...row, ...updates } : row
        ),
      }
      saveData(next)
      return next
    })
  }, [])

  const deleteFundingRow = useCallback((id) => {
    setData((prev) => {
      const next = {
        ...prev,
        fundingTable: prev.fundingTable.filter((row) => row.id !== id),
      }
      saveData(next)
      return next
    })
  }, [])

  return (
    <AppContext.Provider
      value={{
        data,
        updateSection,
        setFundingTable,
        addFundingRow,
        updateFundingRow,
        deleteFundingRow,
      }}
    >
      {children}
    </AppContext.Provider>
  )
}

export function useApp() {
  const ctx = useContext(AppContext)
  if (!ctx) throw new Error('useApp must be used within AppProvider')
  return ctx
}
