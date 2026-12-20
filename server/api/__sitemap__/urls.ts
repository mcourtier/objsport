import { fetchTeamMembers } from '../../utils/teamMembers'

export default defineEventHandler(async () => {
  const members = await fetchTeamMembers()
  return members.map((member) => ({ loc: `/equipe/${member.slug}` }))
})
