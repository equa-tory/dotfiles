#!/usr/bin/env python3
"""Search DOCX paragraphs with nearby context; files are never modified."""
import argparse
import sys
import zipfile
from pathlib import Path
from xml.etree import ElementTree as ET

NS = {'w': 'http://schemas.openxmlformats.org/wordprocessingml/2006/main'}
parser = argparse.ArgumentParser(description=__doc__)
parser.add_argument('query', help='case-insensitive text to find')
parser.add_argument('directory', nargs='?', default='.', help='directory to search recursively')
args = parser.parse_args()
root = Path(args.directory)
if not root.is_dir():
    parser.error(f'Not a directory: {root}')
files = sorted(root.rglob('*.docx'))
matched = errors = 0
for path in files:
    if path.name.startswith('~$'):
        continue
    try:
        with zipfile.ZipFile(path) as doc:
            xml = ET.fromstring(doc.read('word/document.xml'))
        paragraphs = [''.join(t.text or '' for t in p.findall('.//w:t', NS)) for p in xml.findall('.//w:p', NS)]
        indexes = [i for i, text in enumerate(paragraphs) if args.query.casefold() in text.casefold()]
        if indexes:
            matched += 1
            print(f'\n=== {path} ===')
            shown = set()
            for i in indexes:
                for j in range(max(0, i - 2), min(len(paragraphs), i + 3)):
                    if j not in shown and paragraphs[j].strip():
                        print(f'{j + 1}: {paragraphs[j]}')
                        shown.add(j)
    except (OSError, KeyError, zipfile.BadZipFile, ET.ParseError) as exc:
        errors += 1
        print(f'Error reading {path}: {exc}', file=sys.stderr)
print(f'\nScanned {len(files)} DOCX files; {matched} matched; {errors} errors.', file=sys.stderr)
