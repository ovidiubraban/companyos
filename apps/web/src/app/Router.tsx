import {createBrowserRouter} from 'react-router'
import HomePage from '@/pages/HomePage'
import LoginPage from '@/pages/LoginPage'
import DashboardPage from '@/pages/DashboardPage'
import DashboardLayout from '@/layouts/DashboardLayout'

export const router = createBrowserRouter(
    [
        {
            path:'/',
            element: <HomePage/>
        },
        {
            path:'/login',
            element: <LoginPage/>
        },
        {
            element: <DashboardLayout/>,
            children: [
                {
                    path: '/dashboard',
                    element: <DashboardPage/>
                }
            ]
        }
    ]
)