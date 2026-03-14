#!/bin/bash
echo "Sentinel Briefing"
curl -s "https://api.tavily.com/search" -H "Content-Type: application/json" -d "{\"api_key\": \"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\", \"query\": \"Iran war latest\", \"max_results\": 3}" | jq -r ".results[] | .title"
