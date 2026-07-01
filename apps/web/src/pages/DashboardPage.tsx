import {DebugAuth} from '@/components/debug-auth'

function DashboardPage() {
    return (
        <div className="flex min-h-screen items-center justify-center">
            <h1 className="text-4xl font-bold">Dashboard</h1>
            <DebugAuth/>
        </div>
    )
}

export default DashboardPage