"""Extrai as conversas do Claude Code deste repositório para Markdown legível.

Lê os transcritos em ~/.claude/projects/<pasta-do-repositório>/ (sessões e
subagentes) e grava um resumo por sessão em .jornada/conversas/, com:
- mensagens do Joel (íntegra), que é onde estão as escolhas e decisões;
- respostas de texto do Claude (cortadas, para caber no contexto);
- perguntas feitas com AskUserQuestion e as respostas escolhidas;
- ferramentas usadas, buscas na web, URLs lidas e arquivos criados/alterados;
- recaps de fim de turno (wrap_up).

Uso: python scripts/extrair-conversas.py [--max-claude 1200]
O revisor externo (.claude/agents/revisor-externo.md) roda isto antes de ler.
"""
from __future__ import annotations

import argparse
import collections
import json
import re
import sys
from pathlib import Path

REPO = Path(__file__).resolve().parent.parent
OUT = REPO / ".jornada" / "conversas"
URL_RE = re.compile(r"https?://[^\s)\]\"'<>`]+")
RUIDO = (
    "<local-command-caveat>",
    "<command-name>",
    "<local-command-stdout>",
    "<system-reminder>",
    "<side-sessions-event>",
    "<task-notification>",
    "[Request interrupted",
)
FERRAMENTAS_INTERNAS = {
    "mcp__ccd_turn__update_plan",
    "mcp__ccd_turn__advance",
    "mcp__ccd_view__show_pane",
    "ToolSearch",
}


def pasta_transcritos() -> Path:
    nome = re.sub(r"[^A-Za-z0-9]", "-", str(REPO))
    return Path.home() / ".claude" / "projects" / nome


def corta(txt: str, n: int) -> str:
    txt = txt.strip()
    return txt if len(txt) <= n else txt[:n].rstrip() + " […]"


def rel(caminho: str) -> str:
    try:
        return Path(caminho).resolve().relative_to(REPO).as_posix()
    except Exception:
        return caminho


def resumo_ferramenta(nome: str, inp: dict) -> str | None:
    if nome == "WebSearch":
        return f"🔎 busca: {inp.get('query')}"
    if nome == "WebFetch":
        return f"🌐 leu: {inp.get('url')}"
    if nome in ("Write", "Edit", "NotebookEdit"):
        return f"✏️ {nome}: {rel(inp.get('file_path', ''))}"
    if nome == "Read":
        return f"📖 leu arquivo: {rel(inp.get('file_path', ''))}"
    if nome in ("Bash", "PowerShell"):
        return f"💻 {nome}: {inp.get('description') or corta(inp.get('command', ''), 120)}"
    if nome == "Agent":
        return f"🤖 subagente ({inp.get('subagent_type', 'geral')}): {inp.get('description')}"
    if nome == "SendMessage":
        return f"🤖 mensagem a subagente: {inp.get('summary') or corta(inp.get('message', ''), 150)}"
    if nome == "mcp__ccd_session__start_session":
        return f"🧵 sessão paralela: {inp.get('title')}"
    if nome == "mcp__ccd_session__mark_chapter":
        return f"📌 capítulo: {inp.get('title')} — {inp.get('summary', '')}"
    if nome == "Skill":
        return f"🧩 skill: {inp.get('skill')}"
    if nome == "SendUserFile":
        return f"📎 enviou arquivo: {', '.join(inp.get('files', []))}"
    if nome in FERRAMENTAS_INTERNAS or nome in ("AskUserQuestion", "mcp__ccd_turn__wrap_up"):
        return None
    return f"🔧 {nome}"


def texto_usuario(conteudo) -> str | None:
    if isinstance(conteudo, str):
        txt = conteudo
    else:
        partes = [b.get("text", "") for b in conteudo if b.get("type") == "text"]
        if not partes:
            return None
        txt = "\n".join(partes)
    txt = txt.strip()
    if not txt or any(txt.startswith(r) for r in RUIDO):
        return None
    txt = re.sub(r"<system-reminder>.*?</system-reminder>", "", txt, flags=re.S).strip()
    return txt or None


def processa(arquivo: Path, max_claude: int, titulo: str | None) -> tuple[str, dict]:
    linhas: list[str] = []
    contagem: collections.Counter = collections.Counter()
    buscas: list[str] = []
    urls: dict[str, None] = {}
    arquivos: dict[str, None] = {}
    datas: list[str] = []
    perguntas_pendentes: dict[str, dict] = {}

    for bruto in arquivo.open(encoding="utf-8"):
        try:
            d = json.loads(bruto)
        except json.JSONDecodeError:
            continue
        tipo = d.get("type")
        ts = (d.get("timestamp") or "")[:16].replace("T", " ")
        if ts:
            datas.append(ts)
        if tipo == "custom-title" and not titulo:
            titulo = d.get("customTitle")

        # Mensagens que o Joel mandou enquanto o Claude ainda respondia (fila)
        if tipo == "attachment":
            att = d.get("attachment") or {}
            if att.get("type") == "queued_command":
                txt = texto_usuario(att.get("prompt") or "")
                if txt:
                    linhas.append(f"\n### [{ts}] JOEL (enviada durante a resposta)\n\n{txt}\n")
            continue

        if tipo == "user" and not d.get("isMeta"):
            conteudo = d.get("message", {}).get("content")
            if isinstance(conteudo, list):
                for b in conteudo:
                    if b.get("type") == "tool_result" and b.get("tool_use_id") in perguntas_pendentes:
                        res = d.get("toolUseResult") or {}
                        resp = res.get("answers") if isinstance(res, dict) else None
                        if resp:
                            linhas.append("  ✅ **Respostas do Joel:**")
                            for q, a in resp.items():
                                linhas.append(f"  - {corta(q, 160)} → **{a}**")
                        else:
                            linhas.append(f"  ✅ resposta: {corta(str(b.get('content')), 400)}")
            txt = texto_usuario(conteudo)
            if txt:
                origem = (d.get("origin") or {}).get("kind")
                quem = "JOEL" if origem in (None, "human") else f"MENSAGEM ({origem})"
                linhas.append(f"\n### [{ts}] {quem}\n\n{txt}\n")

        elif tipo == "assistant":
            for b in d.get("message", {}).get("content", []):
                if b.get("type") == "text" and b.get("text", "").strip():
                    t = b["text"]
                    for u in URL_RE.findall(t):
                        urls[u.rstrip(".,;")] = None
                    linhas.append(f"**Claude:** {corta(t, max_claude)}\n")
                elif b.get("type") == "tool_use":
                    nome, inp = b.get("name", "?"), b.get("input") or {}
                    contagem[nome] += 1
                    if nome == "WebSearch":
                        buscas.append(inp.get("query", ""))
                    if nome == "WebFetch" and inp.get("url"):
                        urls[inp["url"]] = None
                    if nome in ("Write", "Edit") and inp.get("file_path"):
                        arquivos[rel(inp["file_path"])] = None
                        for u in URL_RE.findall(inp.get("content", "") + inp.get("new_string", "")):
                            urls[u.rstrip(".,;")] = None
                    if nome in ("Agent", "SendMessage"):
                        for u in URL_RE.findall(inp.get("prompt", "") + inp.get("message", "")):
                            urls[u.rstrip(".,;")] = None
                    if nome == "AskUserQuestion":
                        perguntas_pendentes[b.get("id")] = inp
                        linhas.append("  ❓ **Claude perguntou (AskUserQuestion):**")
                        for q in inp.get("questions", []):
                            ops = " | ".join(o.get("label", "") for o in q.get("options", []))
                            linhas.append(f"  - {q.get('question')} _(opções: {ops})_")
                    elif nome == "mcp__ccd_turn__wrap_up":
                        linhas.append(f"> 🧾 **Recap do turno:** {inp.get('recap', '')}\n")
                    else:
                        r = resumo_ferramenta(nome, inp)
                        if r:
                            linhas.append(f"  - {r}")

    meta = {
        "titulo": titulo or arquivo.stem,
        "inicio": datas[0] if datas else "?",
        "fim": datas[-1] if datas else "?",
        "ferramentas": dict(contagem.most_common()),
        "buscas": buscas,
        "urls": list(urls),
        "arquivos": list(arquivos),
    }
    cab = [
        f"# {meta['titulo']}",
        "",
        f"- Arquivo: `{arquivo.name}`",
        f"- Período: {meta['inicio']} → {meta['fim']} (UTC)",
        f"- Ferramentas: {', '.join(f'{k} ×{v}' for k, v in contagem.most_common()) or '—'}",
        f"- Buscas na web: {len(buscas)} | URLs citadas/lidas: {len(urls)}",
        f"- Arquivos criados/alterados: {', '.join(arquivos) or '—'}",
        "",
        "## Buscas na web",
        *(f"{i}. {q}" for i, q in enumerate(buscas, 1)),
        "",
        "## URLs citadas ou lidas",
        *(f"- {u}" for u in urls),
        "",
        "## Conversa (cronológica)",
    ]
    return "\n".join(cab + linhas) + "\n", meta


def main() -> int:
    ap = argparse.ArgumentParser()
    ap.add_argument("--max-claude", type=int, default=1200, help="caracteres por resposta do Claude")
    args = ap.parse_args()

    base = pasta_transcritos()
    if not base.exists():
        print(f"Pasta de transcritos não encontrada: {base}", file=sys.stderr)
        return 1
    OUT.mkdir(parents=True, exist_ok=True)

    indice = []
    for jl in sorted(base.glob("*.jsonl")):
        sid = jl.stem
        titulo = None
        tf = base / sid / "custom-title.json"
        if tf.exists():
            titulo = json.loads(tf.read_text(encoding="utf-8")).get("customTitle")
        md, meta = processa(jl, args.max_claude, titulo)
        destino = OUT / f"{meta['inicio'][:10]}_{sid[:8]}.md"
        destino.write_text(md, encoding="utf-8")
        meta["md"] = destino.relative_to(REPO).as_posix()
        meta["subagentes"] = []
        for sub in sorted((base / sid / "subagents").glob("agent-*.jsonl")) if (base / sid / "subagents").exists() else []:
            mj = sub.with_suffix(".meta.json")
            st = None
            if mj.exists():
                try:
                    m = json.loads(mj.read_text(encoding="utf-8"))
                    st = m.get("description") or m.get("agentType")
                except Exception:
                    pass
            smd, smeta = processa(sub, args.max_claude, f"Subagente: {st or sub.stem}")
            sdest = OUT / f"{meta['inicio'][:10]}_{sid[:8]}_{sub.stem}.md"
            sdest.write_text(smd, encoding="utf-8")
            meta["subagentes"].append({"md": sdest.relative_to(REPO).as_posix(), "titulo": smeta["titulo"],
                                       "buscas": len(smeta["buscas"]), "urls": len(smeta["urls"])})
        indice.append(meta)

    indice.sort(key=lambda m: m["inicio"])
    linhas = ["# Índice das conversas do case", "", f"Fonte: `{base}`", ""]
    for m in indice:
        linhas.append(f"## {m['titulo']}")
        linhas.append(f"- {m['inicio']} → {m['fim']} (UTC) — [{m['md']}]({Path(m['md']).name})")
        linhas.append(f"- {len(m['buscas'])} buscas, {len(m['urls'])} URLs, ferramentas: "
                      + ", ".join(f"{k} ×{v}" for k, v in m["ferramentas"].items()))
        for s in m["subagentes"]:
            linhas.append(f"  - {s['titulo']}: {s['buscas']} buscas, {s['urls']} URLs — {Path(s['md']).name}")
        linhas.append("")
    (OUT / "INDICE.md").write_text("\n".join(linhas), encoding="utf-8")
    print(f"{len(indice)} sessões extraídas em {OUT.relative_to(REPO).as_posix()}/ (veja INDICE.md)")
    return 0


if __name__ == "__main__":
    sys.exit(main())
