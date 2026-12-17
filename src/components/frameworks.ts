/** The languages a reader can switch between on pages that show code. */
export const frameworks = [
  { id: 'typescript', label: 'TypeScript', detail: 'and JavaScript · npm' },
  { id: 'csharp', label: 'C# / .NET', detail: 'NuGet' },
  { id: 'ruby', label: 'Ruby', detail: 'RubyGems' },
  { id: 'rust', label: 'Rust', detail: 'crates.io' },
] as const

export type FrameworkId = (typeof frameworks)[number]['id']
