export default function AuthLayout({ children }: { children: React.ReactNode }) {
  return (
    <div className="min-h-screen bg-gradient-to-br from-[#132760] via-[#1b47a0] to-[#2a52dd] flex items-center justify-center p-4">
      {children}
    </div>
  )
}
