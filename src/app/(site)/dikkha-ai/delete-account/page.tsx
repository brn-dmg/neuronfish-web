import { readFile } from "fs/promises"
import { join } from "path"
import { Container } from "@/components/ui/Container"
import { SimpleMarkdown } from "@/components/ui/SimpleMarkdown"

export const metadata = {
  title: "Delete Account - Dikkha AI",
  description: "How to delete your Dikkha AI account and data",
}

export default async function DikkhaAIDeleteAccountPage() {
  const filePath = join(process.cwd(), "DIKKHA_DELETE_ACCOUNT.md")
  const content = await readFile(filePath, "utf-8")

  return (
    <div className="py-16 md:py-24">
      <Container className="max-w-4xl">
        <SimpleMarkdown content={content} />
      </Container>
    </div>
  )
}
