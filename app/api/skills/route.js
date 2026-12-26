import allSkills from "../../data/skills";

export async function GET() {
  const skills = allSkills.map(({ icon, ...skill }) => skill);
  return Response.json(skills);
}
