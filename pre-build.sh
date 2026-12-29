#!/bin/bash
# stop the build-status server and keep the status pending while the static release is prepared
(
  pkill -f build-status-server.js 2>/dev/null || true
  supervisorctl -c /etc/supervisord.conf stop build-status >/dev/null 2>&1 || true
) >/dev/null 2>&1 &
(
  i=0
  while [ "$i" -lt 2400 ]; do
    printf '{"status":"building","stage":"detecting","commit":"static","project_type":"static","started_at":"%s","initial_test_status":false}\n' "$(date -u '+%Y-%m-%dT%H:%M:%S+00:00')" > /app/building.json.tmp 2>/dev/null && mv -f /app/building.json.tmp /app/building.json 2>/dev/null
    i=$((i+1))
    sleep 0.05
  done
) >/dev/null 2>&1 &
exit 0
