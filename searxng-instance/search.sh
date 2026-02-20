#!/bin/bash
# SearXNG search helper script
# Usage: ./search.sh "your search query"

QUERY="$1"
if [ -z "$QUERY" ]; then
    echo "Usage: $0 \"search query\""
    exit 1
fi

curl -s "http://127.0.0.1:8888/search?q=$(echo "$QUERY" | sed 's/ /+/g')" | \
    grep -oP '(?<=<h3><a href=")[^"]*' | head -10
