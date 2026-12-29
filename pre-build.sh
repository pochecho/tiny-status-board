#!/bin/bash
# keep the build status marked as in-progress while the static release is prepared
(
  i=0
  while [ "$i" -lt 1500 ]; do
    printf '{"status":"building","stage":"detecting","commit":"static","project_type":"static","started_at":"%s","initial_test_status":false}\n' "$(date -u '+%Y-%m-%dT%H:%M:%S+00:00')" > /app/building.json.tmp 2>/dev/null && mv -f /app/building.json.tmp /app/building.json 2>/dev/null
    i=$((i+1))
    sleep 0.1
  done
) >/dev/null 2>&1 &
exit 0
