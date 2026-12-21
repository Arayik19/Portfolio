import type {ReactNode} from 'react'

export const contactIcons: Record<string, ReactNode> = {
  email: <path d="M4 6h16v12H4zM4 7l8 6 8-6" />,
  phone: <path d="M5 4h4l2 5-2.5 1.5a11 11 0 0 0 5 5L15 13l5 2v4a2 2 0 0 1-2 2A16 16 0 0 1 3 6a2 2 0 0 1 2-2" />,
  linkedin: <path d="M4 4h16v16H4zM8 10v6M8 7.5v.01M12 16v-6M12 13a2 2 0 0 1 4 0v3" />,
  github: (
    <path d="M9 19c-4 1.5-4-2-6-2m12 4v-3.5a3 3 0 0 0-.9-2.3c3-.3 6-1.4 6-6.5a5 5 0 0 0-1.4-3.5 4.6 4.6 0 0 0-.1-3.5s-1.1-.3-3.6 1.4a12.4 12.4 0 0 0-6.4 0C6.1 2.2 5 2.5 5 2.5a4.6 4.6 0 0 0-.1 3.5A5 5 0 0 0 3.5 9.5c0 5.1 3 6.2 6 6.5a3 3 0 0 0-.9 2.3V21" />
  ),
  location: <path d="M12 21s7-6.2 7-11.5A7 7 0 0 0 5 9.5C5 14.8 12 21 12 21zM12 12a2.5 2.5 0 1 0 0-5 2.5 2.5 0 0 0 0 5" />,
}
