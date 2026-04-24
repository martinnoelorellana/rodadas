import { redirect } from 'next/navigation'
export default function Page({ params }: { params: Promise<{ id: string }> }) {
  return redirect('/admin/rodadas/')
}
