import { BrowserRouter, Routes, Route } from 'react-router-dom'
import { QueryClient, QueryClientProvider } from '@tanstack/react-query'
import { Layout } from '@/components/layout/Layout'
import { Dashboard } from '@/pages/Dashboard'
import { Capture } from '@/pages/Capture'
import { Search } from '@/pages/Search'
import { Graph } from '@/pages/Graph'
import { Chat } from '@/pages/Chat'
import { Notebooks } from '@/pages/Notebooks'
import { Digest } from '@/pages/Digest'
import { Settings } from '@/pages/Settings'

const queryClient = new QueryClient()

function App() {
  return (
    <QueryClientProvider client={queryClient}>
      <BrowserRouter>
        <Routes>
          <Route path="/" element={<Layout />}>
            <Route index element={<Dashboard />} />
            <Route path="capture" element={<Capture />} />
            <Route path="search" element={<Search />} />
            <Route path="graph" element={<Graph />} />
            <Route path="chat" element={<Chat />} />
            <Route path="notebooks" element={<Notebooks />} />
            <Route path="digest" element={<Digest />} />
            <Route path="settings" element={<Settings />} />
          </Route>
        </Routes>
      </BrowserRouter>
    </QueryClientProvider>
  )
}

export default App
