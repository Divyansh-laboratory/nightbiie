import { redirect } from "next/navigation"

export default function BakeryRootRedirect() {
  redirect("/bakery/login")
}
