// Shared by what the site offers to language models and agents.

/** The address of a page of the docs collection. */
export const addressOf = (id: string) => (id === 'index' ? '/' : `/${id}/`)
