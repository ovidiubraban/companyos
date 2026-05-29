import {Button} from '@/components/ui/button'


function HomePage() {
    return (
        <main className="flex min-h-screen items-center justify-center bg-slate-950 px-6 text-slate-100">
        <section className="max-w-3xl text-center">
            <p className="mb-4 text-sm font-medium uppercase tracking-[0.35em] text-cyan-400">
            Company OS
            </p>

            <h1 className="text-5xl font-bold tracking-tight sm:text-6xl">
            Build, plan, chat, and think with AI.
            </h1>

            <p className="mt-6 text-lg leading-8 text-slate-400">
            CollabAI is an enterprise collaboration platform for teams,
            projects, documents, tasks, and AI-powered knowledge workflows.
            </p>

            <div className="mt-8 flex justify-center gap-4">
                <Button>Get started</Button>
                <Button variant="secondary">View Demo</Button>
            </div>
        </section>
        </main>
    )
}

export default HomePage