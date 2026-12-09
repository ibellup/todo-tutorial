import Link from "next/link"
import { CircleHelpIcon } from "lucide-react"

import { TodoApp } from "@/components/todo-app"
import { Button } from "@/components/ui/button"

export default function Page() {
  return (
    <main className="mx-auto flex min-h-svh w-full max-w-lg flex-col gap-6 px-4 py-10 sm:px-6 sm:pt-20">
      <div className="flex items-center justify-between gap-2">
        <h1 className="text-3xl font-bold tracking-tight text-balance">
          오늘의 할 일
        </h1>
        <Button
          variant="ghost"
          size="sm"
          asChild
          className="text-muted-foreground"
        >
          <Link href="/guide">
            <CircleHelpIcon />
            사용법
          </Link>
        </Button>
      </div>
      <TodoApp />
    </main>
  )
}
