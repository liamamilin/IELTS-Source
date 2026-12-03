#!/usr/bin/env python3
"""Build the private Obsidian library from a local, read-only vault."""
import argparse
from collections import Counter
import hashlib
import json
from pathlib import Path
import re
import shutil
import unicodedata

IELTS = ('learning', 'ielts')
LANGUAGE = ('learning', 'soft-skills', 'language')
ENGLISH = re.compile(r'英语|英文|雅思|托福|\b(?:IELTS|TOEFL|English)\b', re.I)
LEARNING_HEADING = re.compile(
    r'(?:(?:英语|英文).{0,8}(?:学习|练习|备考|口语|写作|语法|表达|听力|阅读|词汇|发音)|雅思|托福|\bIELTS\b)'
    r'|(?:学习|练习).{0,8}(?:英语|英文)', re.I
)
ENGLISH_PASSAGE = re.compile(
    r'(?:英语|英文).{0,10}(?:生词|词汇|口语|写作|听力|阅读|备考|学习|练习|语法|发音|讲解|教程|表达)'
    r'|(?:雅思|\bIELTS\b).{0,12}(?:学习|练习|备考|口语|写作|听力|阅读|技巧|经验|材料|复盘)'
    r'|(?:学|练)(?:习)?英语', re.I
)
ASSET_TYPES = {'.png', '.jpg', '.jpeg', '.webp', '.gif', '.pdf', '.mp3', '.wav', '.m4a'}
ASSET_LINK = re.compile(r'!?\[\[([^\]#|]+)(?:[#|][^\]]*)?\]\]|!?\[[^\]]*\]\(([^)]+)\)')
CATEGORIES = {
    'Speaking': '口语', 'Writing': '写作', 'Listening': '听力',
    'Reading': '阅读', 'Vocabulary': '词汇与表达', 'Memory-Cards': '词汇与表达',
    'Practice-Tests': '练习与复盘'
}

def normalize(value):
    return unicodedata.normalize('NFC', value)

def under(path, prefix):
    return path == prefix or path.startswith(prefix + '/')

def category_for(parts, profile):
    name = parts[-1]
    path = '/'.join(parts)
    for rule in profile.get('categories', []):
        prefix = rule['prefix']
        if under(path, prefix):
            return rule['category']
    personal = (
        '个人输出库' in parts or '个人经验库' in name
        or parts[:3] == ('personal', 'journals', 'study-logs')
    )
    if personal:
        return '个人素材'
    if parts[:2] == IELTS:
        return CATEGORIES.get(parts[2], '方法与计划')
    if parts[:3] == LANGUAGE:
        if '英语语法' in parts:
            return '英语语法'
        if '英语' in parts or name == '英语.md':
            return '词汇与表达'
        if '语言学习' in parts or '语言练习' in parts or name in ('表达模板库.md', '语言表达总结.md'):
            return '方法与计划'
        return None
    if '语法' in name and ('英语' in name or '美国课堂' in name):
        return '英语语法'
    if ENGLISH.search(name):
        return '方法与计划'
    return None

def relevant_sections(body):
    headings = list(re.finditer(r'^(#{1,6})[ \t]+(.+)$', body, re.M))
    pieces = []
    stop = 0
    for heading in headings:
        if heading.start() < stop or not LEARNING_HEADING.search(heading[2]):
            continue
        stop = next((other.start() for other in headings
                     if other.start() > heading.start() and len(other[1]) <= len(heading[1])), len(body))
        section = body[heading.start():stop].strip()
        if '\n' in section:
            pieces.append(section)
    if pieces:
        return '\n\n'.join(pieces)
    return '\n\n'.join(line.strip() for line in body.splitlines()
                       if ENGLISH_PASSAGE.search(line) and not line.startswith(('http', '![[')))

def build_library(vault, profile, read_cloud):
    notes = []
    unreadable = []
    seen = set()
    duplicates = 0
    empty = 0
    pending = []
    featured = set(profile.get('featured', []))
    for file in sorted(vault.rglob('*.md')):
        parts = tuple(map(normalize, file.relative_to(vault).parts))
        if any(part.startswith('.') for part in parts) or file.is_symlink():
            continue
        if re.search(r'\.\d{8}-\d{6}\.', parts[-1]):
            continue
        path = '/'.join(parts)
        if any(under(path, prefix) for prefix in profile.get('exclude', [])):
            continue
        category = category_for(parts, profile)
        if not category and parts[:3] == LANGUAGE:
            continue
        try:
            info = file.stat()
            cloud = bool(getattr(info, 'st_flags', 0) & 0x40000000)
            if cloud and not read_cloud:
                pending.append(path)
                continue
            body = file.read_text(encoding='utf-8-sig')
            if cloud and info.st_size and not body:
                pending.append(path)
                continue
        except (OSError, UnicodeError):
            unreadable.append(path)
            continue
        body = re.sub(r'\A---\s*\n[\s\S]*?\n---\s*\n', '', body, count=1).strip()
        excerpt = not category
        if excerpt:
            body = relevant_sections(body)
            category = '方法与计划'
        if not body:
            if not excerpt:
                empty += 1
            continue
        digest = hashlib.sha256(' '.join(body.split()).encode()).hexdigest()
        if digest in seen:
            duplicates += 1
            continue
        seen.add(digest)
        stem = Path(parts[-1]).stem.lstrip('*')
        title = stem
        title_match = re.search(r'^#\s+(.+?)\s*$', body, re.M)
        if stem in {'task2', 'task3'} and len(parts) > 1:
            title = f'{parts[-2]} · Part {stem[-1]}'
        elif title_match and len(title_match[1]) <= 75:
            title = title_match[1].strip('* ')
        notes.append({
            'id': hashlib.sha256(path.encode()).hexdigest()[:16],
            'title': title, 'name': stem, 'path': path, 'category': category,
            'group': parts[-2] if len(parts) > 1 else '根目录',
            'featured': stem in featured,
            'excerpt': excerpt,
            'body': body,
        })
    return notes, duplicates, empty, pending, unreadable

def copy_attachments(vault, output, notes):
    files = {}
    for file in vault.rglob('*'):
        parts = file.relative_to(vault).parts
        if file.suffix.lower() in ASSET_TYPES and not file.is_symlink() and not any(p.startswith('.') for p in parts):
            for key in {normalize(file.name), normalize(file.relative_to(vault).as_posix())}:
                files.setdefault(key, []).append(file)
    published = set()
    pending = set()
    for note in notes:
        linked = {}
        for match in ASSET_LINK.finditer(note['body']):
            name = normalize((match[1] or match[2]).strip())
            candidates = files.get(name, [])
            if len(candidates) != 1:
                continue
            file = candidates[0]
            if getattr(file.stat(), 'st_flags', 0) & 0x40000000:
                pending.add(name)
                continue
            asset_id = hashlib.sha256(file.relative_to(vault).as_posix().encode()).hexdigest()[:16]
            target = asset_id + file.suffix.lower()
            if target not in published:
                destination = output.parent / 'note-assets' / target
                destination.parent.mkdir(parents=True, exist_ok=True)
                shutil.copyfile(file, destination)
                published.add(target)
            linked[name] = target
        if linked:
            note['assets'] = linked
    return len(published), sorted(pending)

def main():
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument('vault', type=Path)
    parser.add_argument('output', type=Path)
    parser.add_argument('--profile', type=Path, help='optional private categories and reading paths')
    parser.add_argument('--read-cloud', action='store_true', help='attempt to read iCloud files through Finder sync')
    args = parser.parse_args()
    if not (args.vault / 'learning' / 'ielts').is_dir():
        parser.error('找不到指定笔记库中的 learning/ielts')
    profile = json.loads(args.profile.read_text(encoding='utf-8')) if args.profile else {}
    notes, duplicates, empty, pending, unreadable = build_library(args.vault, profile, args.read_cloud)
    attachments, pending_assets = copy_attachments(args.vault, args.output, notes)
    counts = dict(Counter(note['category'] for note in notes))
    data = {'vault': args.vault.name, 'counts': counts, 'duplicates': duplicates,
            'unreadable': len(unreadable), 'pending': len(pending), 'attachments': attachments,
            'pendingAssets': len(pending_assets), 'routes': profile.get('routes', []), 'notes': notes}
    args.output.parent.mkdir(parents=True, exist_ok=True)
    temp = args.output.with_suffix('.tmp')
    temp.write_text(json.dumps(data, ensure_ascii=False, separators=(',', ':')), encoding='utf-8')
    temp.replace(args.output)
    print(json.dumps({'notes': len(notes), 'counts': counts, 'duplicates': duplicates, 'empty': empty,
                      'mixedSections': sum(n['excerpt'] for n in notes),
                      'attachments': attachments, 'pendingAttachments': pending_assets,
                      'pendingMarkdown': len(pending), 'pendingPreview': pending[:15],
                      'unreadable': unreadable}, ensure_ascii=False, indent=2))

if __name__ == '__main__':
    main()
