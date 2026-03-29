export default function AuthLayout({ children }: { children: React.ReactNode }) {
  return (
    <div className="min-h-screen bg-slate-950">
      <div className="mx-auto flex min-h-screen max-w-md flex-col justify-center px-4 py-16">{children}</div>
    </div>
  );
}
