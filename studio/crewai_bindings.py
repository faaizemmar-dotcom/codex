"""Role-scoped CrewAI skills. No Agent/Crew creation, provider selection or kickoff."""
import json
from pathlib import Path
from crewai.skills import discover_skills, activate_skill

ROOT = Path(__file__).resolve().parents[1]
ROLES = {role["id"]: role for role in json.loads((ROOT / "studio/agents.json").read_text(encoding="utf-8"))["roles"]}


def skill_paths(role_id: str) -> list[Path]:
    role = ROLES[role_id]  # Unknown roles must fail, never silently select all skills.
    names = list(dict.fromkeys(["faai-studio-orchestration", *role["skills"]]))
    return [ROOT / "skills" / name for name in names]


def load_role_skills(role_id: str, *, always_on: bool = False):
    """Discover only this role's metadata; explicit activation opts into full bodies."""
    # discover_skills scans a parent directory, not an individual skill directory.
    # Discovery reads metadata only; filter before activation/prompt assembly.
    selected = skill_paths(role_id)
    by_path = {skill.path.resolve(): skill for skill in discover_skills(ROOT / "skills")}
    discovered = [by_path[folder.resolve()] for folder in selected]
    if len(discovered) != len(skill_paths(role_id)):
        raise ValueError(f"Missing or duplicate skill in role {role_id}")
    return [activate_skill(skill) for skill in discovered] if always_on else discovered


# Usage in an already configured, authorized CrewAI agent:
# agent = Agent(..., llm=existing_llm, tools=existing_tools,
#               skills=skill_paths("automation-engineer"))
# This does not route to Grok or install tools; do not create replacement Grok agents.
if __name__ == "__main__":
    import sys
    for folder in skill_paths(sys.argv[1]):
        print(folder)
