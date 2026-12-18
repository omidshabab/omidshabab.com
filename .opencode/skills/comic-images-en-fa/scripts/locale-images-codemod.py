#!/usr/bin/env python3
"""Make /images/sections/* image sources locale-aware (fa -> *.fa.webp).

usage:
  locale-images-codemod.py [--root DIR] [--repo NAME ...]

Defaults: --root ~/Documents/omidshabab.com, all five repos that exist there
(website, workshop, waitlist, scorecard, magnet).

For each .tsx under <repo>/src:
  1. import useLocale next to useTranslations (from "next-intl")
  2. add `const locale = useLocale();` after `const t = useTranslations(...);`
  3. rewrite src="/images/sections/<name>.<ext>" (and the template-literal form)
     to src={locale === "fa" ? "/images/sections/<name>.fa.webp" : "/images/sections/<name>.<ext>"}

Files whose markup does not match must be wired by hand.
"""
import argparse
import os
import re

DEFAULT_ROOT = os.path.expanduser("~/Documents/omidshabab.com")
ALL_REPOS = ["website", "workshop", "waitlist", "scorecard", "magnet"]

literal_re = re.compile(r'src="(/images/sections/([^"/]+)\.(webp|png))"')
template_re = re.compile(r'src=\{`(/images/sections/([^`]+)\.(webp|png))`\}')


def process(path):
    s = open(path, encoding="utf-8").read()
    if "images/sections" not in s:
        return False
    orig = s

    # 1. imports
    if "useLocale" not in s:
        s = s.replace(
            'import { useTranslations } from "next-intl";',
            'import { useLocale, useTranslations } from "next-intl";',
            1,
        )
        if "useLocale" not in s:
            raise SystemExit(f"no next-intl import pattern in {path}")

    # 2. locale const after `const t = useTranslations(...);`
    if "const locale = useLocale();" not in s:
        m = re.search(r"^([ \t]*)const t = useTranslations\([^\n]*\);\n", s, re.M)
        if not m:
            raise SystemExit(f"no useTranslations const in {path}")
        indent = m.group(1)
        s = s[: m.end()] + f"{indent}const locale = useLocale();\n" + s[m.end():]

    # 3. image srcs
    def lit(m):
        full, name, ext = m.group(1), m.group(2), m.group(3)
        fa = f"/images/sections/{name}.fa.webp"
        return f'src={{locale === "fa" ? "{fa}" : "{full}"}}'

    def tpl(m):
        full, stem, ext = m.group(1), m.group(2), m.group(3)
        fa = f"/images/sections/{stem}.fa.webp"
        return f'src={{locale === "fa" ? `{fa}` : `{full}`}}'

    s = literal_re.sub(lit, s)
    s = template_re.sub(tpl, s)

    if s != orig:
        open(path, "w", encoding="utf-8").write(s)
        return True
    return False


def main():
    ap = argparse.ArgumentParser()
    ap.add_argument("--root", default=DEFAULT_ROOT)
    ap.add_argument("--repo", action="append", choices=ALL_REPOS, help="repeatable; default all")
    a = ap.parse_args()
    repos = a.repo or [r for r in ALL_REPOS if os.path.isdir(os.path.join(a.root, r))]

    changed = []
    for repo in repos:
        for dirpath, dirnames, filenames in os.walk(os.path.join(a.root, repo, "src")):
            dirnames[:] = [d for d in dirnames if d not in ("node_modules", ".next")]
            for fn in filenames:
                if fn.endswith(".tsx"):
                    p = os.path.join(dirpath, fn)
                    if process(p):
                        changed.append(os.path.relpath(p, a.root))
    print("\n".join(changed))
    print(f"{len(changed)} files changed")


if __name__ == "__main__":
    main()
