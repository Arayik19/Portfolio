export type Profile = {
  name: string
  title: string
  location: string
  email: string
  phone: string
  linkedin: string
  github: string
  tagline: string
}

export type Stat = { value: string; label: string }

export type Group = { name: string; description: string; stack: string[]; points: string[] }

export type Role = { title: string; company: string; period: string } & (
  | { stack: string[]; points: string[] }
  | { groups: Group[] }
)

export type Education = { degree: string; school: string; period: string; note: string }

export type SkillGroup = { group: string; items: string[] }

export type Language = { name: string; level: string }
