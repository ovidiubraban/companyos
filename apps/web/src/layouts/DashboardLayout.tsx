import {Outlet} from 'react-router'

function DashboardLayout() {
    return (
        <div className='min-h-screen bg-slate-950 text-slate-100'>
            <header className="border-b border-slate-800 px-6 py-4">
                <h1>CompanyOS</h1>
            </header>
            <main className="p-6">
                <Outlet/>
            </main>
        </div>
    )
}

export default DashboardLayout