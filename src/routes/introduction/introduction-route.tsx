import {stats, skills, profile, summary, education, languages, experience} from '@/constants/cv'
import {
  Hero,
  AboutSection,
  SkillsSection,
  ContactCallout,
  EducationSection,
  ExperienceSection,
} from '@/features/cv'

export function IntroductionRoute() {
  return (
    <>
      <Hero stats={stats} profile={profile} />

      <AboutSection summary={summary} />

      <ExperienceSection experience={experience} />

      <SkillsSection skills={skills} />

      <EducationSection education={education} languages={languages} />

      <ContactCallout />
    </>
  )
}
