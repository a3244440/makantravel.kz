#!/usr/bin/env bash
# Устанавливает дизайн-скиллы Claude Code из подборки
# «Claude Code: 18 лучших скиллов для UI/UX дизайна» (pasqualepillitteri.it, декабрь 2026)
# в ~/.claude/skills (по умолчанию) или в каталог из $SKILLS_DIR.
# Копируются только папки скиллов (SKILL.md + справочники/скрипты), без hooks плагинов.
set -euo pipefail

DEST="${SKILLS_DIR:-$HOME/.claude/skills}"
SRC="${SKILLS_SRC:-${TMPDIR:-/tmp}/claude-skill-sources}"
mkdir -p "$DEST" "$SRC"

clone() { # owner/repo
  local d="$SRC/${1//\//_}"
  [ -d "$d/.git" ] || git clone -q --depth 1 "https://github.com/$1.git" "$d"
  echo "$d"
}
put() { # путь_в_репо имя_скилла
  local from="$1" name="$2"
  [ -f "$from/SKILL.md" ] || { echo "  ! нет SKILL.md: $from" >&2; return 0; }
  rm -rf "$DEST/$name" && cp -r "$from" "$DEST/$name"
  rm -rf "$DEST/$name/.git" "$DEST/$name/node_modules"
  echo "  + $name"
}

echo "→ Ставлю скиллы в $DEST"

# 1. Anthropic Frontend Design (официальный)
# (в anthropics/claude-code плагин перенесён; актуальная копия — в anthropics/skills)
r=$(clone anthropics/skills);                 put "$r/skills/frontend-design" frontend-design
# 2. UI/UX Pro Max
r=$(clone nextlevelbuilder/ui-ux-pro-max-skill)
for s in ui-ux-pro-max design-system ui-styling design brand banner-design; do put "$r/.claude/skills/$s" "$s"; done
# 3. Taste Skill (+ классические варианты)
r=$(clone Leonxlnx/taste-skill);              put "$r/skills/taste-skill" design-taste-frontend
r=$(clone Leonxlnx/taste-skill-classics)
for s in minimalist-skill soft-skill taste-skill-v2-experimental; do put "$r/skills/$s" "taste-$s"; done
# 4. Impeccable
r=$(clone pbakaus/impeccable);                put "$r/.claude/skills/impeccable" impeccable
# 5. Hallmark
r=$(clone nutlope/hallmark);                  put "$r/skills/hallmark" hallmark
# 6. Scroll-World
r=$(clone oso95/scroll-world);                put "$r/skills/scroll-world" scroll-world
# 7. Scroll-Craft
r=$(clone nateherkai/scroll-craft);           put "$r/plugins/nateherk-design/skills/scroll-craft" scroll-craft
# 8. img2threejs
r=$(clone img2threejs/img2threejs);           put "$r" img2threejs
# 9. Interface Design
r=$(clone Dammyjay93/interface-design);       put "$r/.claude/skills/interface-design" interface-design
# 10. Frontend Design Pro
r=$(clone claudekit/frontend-design-pro-demo); put "$r/skills/frontend-design-pro" frontend-design-pro
# 11. Designer Skills (веб-релевантные наборы: UI, взаимодействия, дизайн-системы, визуальная критика)
r=$(clone Owl-Listener/designer-skills)
for p in ui-design interaction-design design-systems visual-critique; do
  for s in "$r/$p/skills/"*/; do put "${s%/}" "$(basename "$s")"; done
done
# 12. Bencium UX Designer (оба варианта)
r=$(clone bencium/bencium-marketplace)
for s in bencium-controlled-ux-designer bencium-innovative-ux-designer design-audit; do put "$r/$s/skills/$s" "$s"; done
# 13. Vercel Agent Skills
r=$(clone vercel-labs/agent-skills)
for s in web-design-guidelines vercel-optimize deploy-to-vercel; do put "$r/skills/$s" "$s"; done
# 14. Refactoring UI
r=$(clone LovroPodobnik/refactoring-ui-skill); put "$r/.claude/skills/ui-refactor" ui-refactor
# 15–18. UX Heuristics, Hooked UX, Design Sprint, Refactoring UI (wondelai)
r=$(clone wondelai/skills)
for s in ux-heuristics hooked-ux design-sprint refactoring-ui; do put "$r/$s" "$s"; done
# iOS HIG
r=$(clone rshankras/claude-code-apple-skills); put "$r/skills/ios/ui-review" ios-hig-review
# AccessLint (доступность WCAG 2.2)
r=$(clone AccessLint/skills)
for s in "$r/plugins/accesslint/skills/"*/; do put "${s%/}" "$(basename "$s")"; done
rm -rf "$DEST/shared" && cp -r "$r/plugins/accesslint/skills/shared" "$DEST/shared"  # общая методология, на неё ссылаются через ../shared
# Playwright CLI (скилл; сам CLI: npm i -g @playwright/cli)
r=$(clone microsoft/playwright-cli);          put "$r/skills/playwright-cli" playwright-cli
# Emil Kowalski — анимации
r=$(clone emilkowalski/skills)
for s in animate choreograph animation-performance animation-vocabulary emil-design-eng find-animation-opportunities fix-layout-shift break-ui; do
  put "$r/skills/$s" "$s"
done
# Бонус: официальные скиллы Anthropic
r=$(clone anthropics/skills)
for s in theme-factory canvas-design; do put "$r/skills/$s" "$s"; done

echo "✓ Готово: $(ls "$DEST" | wc -l) скиллов в $DEST"
