export default function HomePage() {
  return (
    <main className="p-6 space-y-8">
      <div className="prose">
        <h1 className="text-3xl font-bold">Next.js + Tailwind + DaisyUI</h1>
        <p className="text-base-content/80">
          Fast starter template. Edit <code>app/page.tsx</code> to begin.
        </p>
      </div>

      <div className="flex flex-wrap gap-4 items-start">
        <button className="btn btn-primary">Primary</button>
        <button className="btn btn-secondary">Secondary</button>
        <button className="btn btn-accent">Accent</button>
        <button className="btn btn-outline">Outline</button>
        <button className="btn btn-success">Success</button>
        <button className="btn btn-error">Error</button>
      </div>

      <div className="card w-full max-w-md bg-base-100 shadow">
        <div className="card-body">
          <h2 className="card-title">Example Card</h2>
          <p>This is a simple test of DaisyUI components.</p>
          <div className="card-actions justify-end">
            <button className="btn btn-sm btn-primary">Action</button>
          </div>
        </div>
      </div>
    </main>
  )
}
