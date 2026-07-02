import type { Metadata } from 'next'
import MissionVisionClient from './MissionVisionClient'

export const metadata: Metadata = {
  title: 'Mission & Vision | NYC Home Rehab Physical Therapy',
  description:
    'Learn about the mission, vision, and core values that drive NYC Home Rehab Physical Therapy — compassionate, expert in-home PT across all five NYC boroughs.',
}

export default function MissionVisionPage() {
  return <MissionVisionClient />
}
