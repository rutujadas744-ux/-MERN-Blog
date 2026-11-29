import React from 'react'
import ReactDOM from 'react-dom/client'
import { QueryClient, QueryClientProvider } from '@tanstack/react-query'
import { R2 } from './R2.jsx'
import { R3 } from './R3.jsx'
import { R4 } from './R4.jsx'
import { R5 } from './R5.jsx'
import { R6 } from './R6.jsx'
import { R7 } from './R7.jsx'
import { R8 } from './R8.jsx'
import { R9 } from './R9.jsx'
import { Q2 } from './Q2.jsx'
import { Q3 } from './Q3.jsx'
import { Q4 } from './Q4.jsx'
import { Q5 } from './Q5.jsx'

const examples = { R2, R3, R4, R5, R6, R7, R8, R9, Q2, Q3, Q4, Q5 }
const name = new URLSearchParams(window.location.search).get('ex') ?? 'R2'
const Example = examples[name.toUpperCase()]
const queryClient = new QueryClient()

ReactDOM.createRoot(document.getElementById('root')).render(
  <React.StrictMode>
    <QueryClientProvider client={queryClient}>
      <h2>Example {name.toUpperCase()}</h2>
      {Example ? <Example /> : <p>No example named {name}</p>}
    </QueryClientProvider>
  </React.StrictMode>,
)
