import { Routes, Route, Navigate } from 'react-router-dom'
import Layout from './components/Layout'
import UserProfile from './pages/UserProfile'
import AddProject from './pages/AddProject'
import DesignThinking from './pages/DesignThinking'
import FundingInfo from './pages/FundingInfo'
import FundingTable from './pages/FundingTable'
import InviteCollaborators from './pages/InviteCollaborators'

function App() {
  return (
    <Routes>
      <Route path="/" element={<Layout />}>
        <Route index element={<Navigate to="/profile" replace />} />
        <Route path="profile" element={<UserProfile />} />
        <Route path="projects" element={<AddProject />} />
        <Route path="design-thinking" element={<DesignThinking />} />
        <Route path="funding" element={<FundingInfo />} />
        <Route path="funding-table" element={<FundingTable />} />
        <Route path="collaborate" element={<InviteCollaborators />} />
      </Route>
    </Routes>
  )
}

export default App
