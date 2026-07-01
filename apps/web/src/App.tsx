import {RouterProvider} from 'react-router'
import {router} from '@/app/router'
import AppProvider from '@/app/providers'

function App() {

  return (
    <AppProvider>
      <RouterProvider router={router}></RouterProvider>
    </AppProvider>
  )
}

export default App
