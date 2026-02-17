#!/usr/bin/env bash
# Inlay AI Readiness Audit — shell wrapper
# Usage: bash audit.sh <url>

set -euo pipefail

URL="${1:?Usage: audit.sh <url>}"

echo "🔍 Auditing ${URL} for AI readiness..."
echo ""

RESPONSE=$(curl -s -X POST https://www.inlay.dev/api/audit \
  -H 'Content-Type: application/json' \
  -d "{\"url\":\"${URL}\"}")

# Check for errors
if echo "$RESPONSE" | grep -q '"error"'; then
  echo "❌ Error: $(echo "$RESPONSE" | grep -o '"error":"[^"]*"')"
  exit 1
fi

# Extract and display results
echo "$RESPONSE" | python3 -c "
import json, sys

data = json.load(sys.stdin)

score = data.get('score', data.get('overallScore', 'N/A'))
grade = data.get('grade', data.get('letterGrade', 'N/A'))

print(f'📊 AI Readiness Score: {score}/100 ({grade})')
print(f'{'='*50}')
print()

categories = data.get('categories', data.get('categoryScores', {}))
if categories:
    print('Category Breakdown:')
    print(f'{\"Category\":<25} {\"Score\":<10} {\"Status\"}')
    print(f'{\"-\"*25} {\"-\"*10} {\"-\"*10}')
    if isinstance(categories, dict):
        for cat, info in categories.items():
            s = info.get('score', info) if isinstance(info, dict) else info
            status = '✅' if (isinstance(s, (int, float)) and s >= 70) else '⚠️' if (isinstance(s, (int, float)) and s >= 40) else '❌'
            print(f'{cat:<25} {str(s):<10} {status}')
    elif isinstance(categories, list):
        for cat in categories:
            name = cat.get('name', cat.get('category', 'Unknown'))
            s = cat.get('score', 'N/A')
            status = '✅' if (isinstance(s, (int, float)) and s >= 70) else '⚠️' if (isinstance(s, (int, float)) and s >= 40) else '❌'
            print(f'{name:<25} {str(s):<10} {status}')
    print()

recs = data.get('recommendations', [])
if recs:
    print('🔧 Recommendations:')
    for i, rec in enumerate(recs[:10], 1):
        if isinstance(rec, dict):
            print(f'  {i}. {rec.get(\"title\", rec.get(\"message\", str(rec)))}')
        else:
            print(f'  {i}. {rec}')
    print()

boost = data.get('boostScore', data.get('projectedScore'))
if boost:
    print(f'🚀 Inlay Boost Projected Score: {boost}/100')
" 2>/dev/null || echo "$RESPONSE" | python3 -m json.tool 2>/dev/null || echo "$RESPONSE"
