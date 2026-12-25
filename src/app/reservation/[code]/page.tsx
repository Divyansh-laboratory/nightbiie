import { Suspense } from "react"
import ReservationStatusContent from "./ReservationStatusContent"

export default function ReservationStatusPage({
  params,
}: {
  params: Promise<{ code: string }>
}) {
  return (
    <Suspense fallback={<div className="min-h-screen bg-bg flex items-center justify-center font-bold">Loading reservation...</div>}>
      <ReservationStatusContent params={params} />
    </Suspense>
  )
}
