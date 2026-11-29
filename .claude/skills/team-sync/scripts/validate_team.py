#!/usr/bin/env python3
"""Validate the Experts21 agent team configuration.

Run from the project root:
    python3 .claude/skills/team-sync/scripts/validate_team.py

Exits 1 if any ERROR is found. WARNINGs do not fail the run.
"""
import os
import re
import sys

ROOT = os.path.abspath(os.path.join(os.path.dirname(__file__), "..", "..", "..", ".."))
AGENTS_DIR = os.path.join(ROOT, ".claude", "agents")
SKILLS_DIR = os.path.join(ROOT, ".claude", "skills")
ROUTING = os.path.join(SKILLS_DIR, "expert-routing", "SKILL.md")
ROSTER = os.path.join(ROOT, "docs", "expert-roster.md")
CLAUDE_MD = os.path.join(ROOT, "CLAUDE.md")
BRAINS = os.path.join(ROOT, "docs", "agent-brains.md")
KNOWLEDGE = os.path.join(ROOT, "knowledge")
MODELS = {"opus", "sonnet", "haiku", "fable", "inherit"}
FIRST_RE = re.compile(r"you go by \*\*([^*]+)\*\*")
NAME_RE = re.compile(r"^[a-z0-9]+(-[a-z0-9]+)*$")
COLORS = {"red", "blue", "green", "yellow", "purple", "orange", "pink", "cyan"}
NON_EXPERTS = {"orchestrator", "team-architect"}

errors, warnings = [], []


def err(msg):
    errors.append(msg)


def warn(msg):
    warnings.append(msg)


def parse_frontmatter(path):
    with open(path, encoding="utf-8") as f:
        text = f.read()
    if not text.startswith("---\n"):
        err(f"{path}: frontmatter must start on line 1 with '---'")
        return None, text
    end = text.find("\n---", 4)
    if end == -1:
        err(f"{path}: frontmatter not closed")
        return None, text
    raw = text[4:end]
    body = text[end + 4:]
    try:
        import yaml  # type: ignore
        data = yaml.safe_load(raw) or {}
    except ImportError:
        data = simple_yaml(raw)
    except Exception as e:  # yaml error
        err(f"{path}: YAML does not parse: {e}")
        return None, body
    return data, body


def simple_yaml(raw):
    """Minimal fallback parser for the flat frontmatter used in this project."""
    data, key = {}, None
    for line in raw.splitlines():
        if re.match(r"^\s+-\s+", line) and key:
            data.setdefault(key, [])
            if isinstance(data[key], list):
                data[key].append(line.split("-", 1)[1].strip())
            continue
        m = re.match(r"^([A-Za-z_-]+):\s*(.*)$", line)
        if m:
            key, val = m.group(1), m.group(2).strip()
            if val.startswith('"') and val.endswith('"'):
                val = val[1:-1].replace('\\"', '"')
            data[key] = val if val else []
    return data


def as_list(v):
    if v is None:
        return []
    if isinstance(v, list):
        return [str(x).strip() for x in v]
    return [x.strip() for x in str(v).split(",") if x.strip()]


# ---- skills ----
skills = {}
for d in sorted(os.listdir(SKILLS_DIR)):
    p = os.path.join(SKILLS_DIR, d, "SKILL.md")
    if not os.path.isdir(os.path.join(SKILLS_DIR, d)):
        continue
    if not os.path.isfile(p):
        err(f"skill folder '{d}' has no SKILL.md")
        continue
    fm, body = parse_frontmatter(p)
    if fm is None:
        continue
    name = fm.get("name", d)
    if name != d:
        err(f"skill '{d}': name '{name}' must equal folder name")
    if not NAME_RE.match(d):
        err(f"skill '{d}': folder name must be lowercase-hyphenated")
    desc = str(fm.get("description", "")).strip()
    if not desc:
        err(f"skill '{d}': missing description")
    elif len(desc) > 1536:
        err(f"skill '{d}': description longer than 1536 chars")
    if str(fm.get("disable-model-invocation", "false")).lower() in ("true", "yes", "on", "1"):
        err(f"skill '{d}': disable-model-invocation blocks preloading into agents")
    m = re.search(r"^> Used by:\s*(.+)$", body, re.M)
    used = set(re.findall(r"`([^`]+)`", m.group(1))) if m else None
    if used is None:
        warn(f"skill '{d}': no '> Used by:' line")
    skills[d] = {"used_by_line": used, "actual": set()}

# ---- agents ----
agents = {}
for fn in sorted(os.listdir(AGENTS_DIR)):
    if not fn.endswith(".md"):
        continue
    p = os.path.join(AGENTS_DIR, fn)
    fm, body = parse_frontmatter(p)
    if fm is None:
        continue
    name = str(fm.get("name", "")).strip()
    if not name:
        err(f"agent file {fn}: missing name")
        continue
    if name != fn[:-3]:
        err(f"agent {fn}: name '{name}' should match filename")
    if not NAME_RE.match(name) or ":" in name:
        err(f"agent '{name}': name must be lowercase-hyphenated with no ':'")
    if name in agents:
        err(f"duplicate agent name '{name}'")
    if not str(fm.get("description", "")).strip():
        err(f"agent '{name}': missing description")
    color = fm.get("color")
    if color and color not in COLORS:
        err(f"agent '{name}': invalid color '{color}'")
    tools = as_list(fm.get("tools"))
    sk = as_list(fm.get("skills"))
    if len(sk) > 32:
        err(f"agent '{name}': {len(sk)} skills listed; only the first 32 are preloaded")
    if len(set(sk)) != len(sk):
        err(f"agent '{name}': duplicate skills listed")
    for s in sk:
        if s not in skills:
            err(f"agent '{name}': skill '{s}' does not exist in .claude/skills/")
        else:
            skills[s]["actual"].add(name)
    if name not in NON_EXPERTS:
        if "Agent" in tools:
            warn(f"agent '{name}': experts should not have the Agent tool (only the orchestrator delegates)")
        for core in ("research-docs", "web-research-verification"):
            if core not in sk:
                err(f"agent '{name}': missing core skill '{core}'")
    if not body.strip():
        err(f"agent '{name}': empty system prompt body")
    model = str(fm.get("model", "")).strip()
    if not model:
        err(f"agent '{name}': missing model")
    elif model not in MODELS and not model.startswith("claude-"):
        err(f"agent '{name}': unknown model '{model}'")
    if not os.path.isfile(os.path.join(KNOWLEDGE, name, "README.md")):
        err(f"agent '{name}': missing knowledge/{name}/README.md")
    if f"knowledge/{name}/" not in body:
        err(f"agent '{name}': prompt does not tell it to read knowledge/{name}/")
    fmatch = FIRST_RE.search(body)
    first = fmatch.group(1).strip() if fmatch else None
    if not first:
        err(f"agent '{name}': no personality first name ('you go by **Name**')")
    agents[name] = {"tools": tools, "skills": sk, "model": model, "first": first}

# ---- cross checks ----
n = len(agents)
if not 10 <= n <= 50:
    err(f"team has {n} agents; target range is 10–50")
if "orchestrator" not in agents:
    err("missing orchestrator agent")
elif "Agent" not in agents["orchestrator"]["tools"]:
    err("orchestrator must have the Agent tool")
if "team-architect" not in agents:
    err("missing team-architect (meta) agent")

for s, info in skills.items():
    if not info["actual"]:
        warn(f"skill '{s}' is not preloaded by any agent")
    if info["used_by_line"] is not None and info["used_by_line"] != info["actual"]:
        missing = info["actual"] - info["used_by_line"]
        extra = info["used_by_line"] - info["actual"]
        err(f"skill '{s}': 'Used by' line out of sync (missing {sorted(missing)}, extra {sorted(extra)})")


def must_mention(path, label, names):
    if not os.path.isfile(path):
        err(f"{label} not found at {path}")
        return
    text = open(path, encoding="utf-8").read()
    for a in names:
        if f"`{a}`" not in text:
            err(f"{label}: agent '{a}' not mentioned")


experts = [a for a in agents if a not in NON_EXPERTS]
must_mention(ROUTING, "expert-routing table", experts)
must_mention(os.path.join(AGENTS_DIR, "orchestrator.md"), "orchestrator roster", experts)
must_mention(CLAUDE_MD, "CLAUDE.md", list(agents))
must_mention(ROSTER, "docs/expert-roster.md", list(agents))
must_mention(BRAINS, "docs/agent-brains.md", list(agents))
firsts = [a["first"] for a in agents.values() if a["first"]]
for f in sorted(set(firsts)):
    if firsts.count(f) > 1:
        err(f"first name '{f}' is used by more than one agent")
models = {}
for a in agents.values():
    models[a["model"]] = models.get(a["model"], 0) + 1

# ---- report ----
print(f"Agents: {n}  |  Skills: {len(skills)}  |  Models: {dict(sorted(models.items()))}")
for w in warnings:
    print("WARNING:", w)
for e in errors:
    print("ERROR:", e)
if errors:
    print(f"FAILED with {len(errors)} error(s).")
    sys.exit(1)
print("OK: team configuration is valid.")
