import { profile } from '@/content'

export function App() {
  return (
    <main className="container-x grid min-h-svh place-content-center gap-6">
      <h1 className="text-[clamp(4rem,14vw,11rem)] uppercase">
        {profile.firstName} {profile.lastName}
      </h1>
      <p className="max-w-[60ch] text-lg text-(--muted)">{profile.intro}</p>
      <div className="flex gap-2" aria-hidden="true">
        <span className="bg-red size-10" />
        <span className="bg-yellow size-10" />
        <span className="bg-blue size-10" />
        <span className="bg-green size-10" />
      </div>
    </main>
  )
}
