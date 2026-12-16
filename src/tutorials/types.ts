import type { Diagnostic } from '../components/code-utils'

export interface TutorialStep {
  title: string
  /** HTML */
  description: string
  code: string
  lang?: string
  diagnostics?: Diagnostic[]
  /** What the program or the tool prints. */
  output?: string
  outputLabel?: string
  /** Open the output instead of the list of holes when this step is reached. */
  show?: 'output'
  /** A page to render: complete HTML for a sandboxed frame. */
  preview?: string
  quiz?: {
    question: string
    options: { label: string; correct?: boolean; feedback: string }[]
  }
}
