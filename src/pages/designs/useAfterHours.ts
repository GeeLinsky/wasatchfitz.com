import { useState } from "react"

export function useAfterHours() {
  const [open, setOpen] = useState(false)
  return { open, setOpen }
}
