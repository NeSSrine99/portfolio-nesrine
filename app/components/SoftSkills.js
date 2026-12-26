const SoftSkillsCard = ({ skill }) => {
  return (
    <div className="mx-auto flex min-h-40 w-full max-w-48 flex-col items-center justify-between gap-2 rounded-lg border-2 border-gray-300 bg-white p-4 text-center transition-all duration-300 hover:shadow-lg">
      <div className="text-blue-600 text-3xl mb-2">{skill.icon}</div>
      <h4 className="mb-2 text-sm font-bold">{skill.name}</h4>
      <p className="text-xs leading-snug text-gray-600">{skill.description}</p>
    </div>
  );
};

export default SoftSkillsCard;
