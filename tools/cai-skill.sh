#!/usr/bin/env bash
# Tải các skill làm video / hoạt hình vào .claude/skills (không lưu trong repo vì đó là mã của bên khác).
# Chạy: bash tools/cai-skill.sh (Claude tự chạy khi cần ở phiên mới). Lỗi mạng thì bỏ qua.
set -u
cd "$(dirname "$0")/.." || exit 0
D=.claude/skills; T=$(mktemp -d); mkdir -p "$D"
lay() { git clone -q --depth 1 "https://github.com/$1.git" "$T/$2" 2>/dev/null; }
lay remotion-dev/skills remotion && cp -r "$T"/remotion/skills/*/ "$D"/ 2>/dev/null
lay greensock/gsap-skills gsap && cp -r "$T"/gsap/skills/*/ "$D"/ 2>/dev/null
if lay motiondivision/ai-kit motion; then
  for s in "$T"/motion/skills/*/ "$T"/motion/plugins/motion/skills/motion/; do
    n=$(basename "$s"); t=$n; [ "$n" != motion ] && t="motion-$n"   # thêm tiền tố để không trùng tên (docs, upgrade...)
    rm -rf "$D/$t"; cp -r "$s" "$D/$t" && sed -i "0,/^name: .*/s//name: $t/" "$D/$t/SKILL.md"
  done
fi
rm -rf "$T"; exit 0
