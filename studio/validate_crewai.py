"""Offline validation against the installed CrewAI implementation; no model calls."""
from pathlib import Path
import json
import re
import yaml
from crewai.skills import discover_skills, activate_skill
from crewai import Agent
from crewai_bindings import ROOT, ROLES, skill_paths, load_role_skills

all_skills = discover_skills(ROOT / "skills")
assert len(all_skills) == 13, len(all_skills)
for folder in sorted((ROOT / "skills").iterdir()):
    text = (folder / "SKILL.md").read_text(encoding="utf-8")
    metadata = yaml.safe_load(re.match(r"^---\n(.*?)\n---", text, re.S)[1])
    assert metadata["name"] == folder.name
    assert set(metadata) == {"name", "description", "metadata"}
    assert 1 <= len(metadata["description"]) <= 1024
    assert metadata["metadata"]["version"] == "1.0.0"
for role_id in ROLES:
    discovered = load_role_skills(role_id)
    activated = load_role_skills(role_id, always_on=True)
    assert len(discovered) == len(skill_paths(role_id)) == len(activated)
    assert all(skill.instructions is None for skill in discovered)
    assert all(skill.instructions for skill in activated)
    # Validate Agent's real skills field without constructing an LLM or calling a provider.
    from pydantic import TypeAdapter
    validated = TypeAdapter(Agent.model_fields["skills"].annotation).validate_python(skill_paths(role_id))
    assert len(validated) == len(discovered)
try:
    load_role_skills("unknown")
    raise AssertionError("Unknown role accepted")
except KeyError:
    pass
print(json.dumps({"crewai":"1.15.33","skills":len(all_skills),"roles":len(ROLES),"discovery_activation_and_agent_field":"passed","model_calls":0}))
