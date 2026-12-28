#!/bin/sh
# Applies every migration to a throwaway Postgres and checks the rules students can't be allowed to break. Usage: sh supabase/tests/run.sh
set -e
cd "$(dirname "$0")/../.."
BIN=$(ls -d /usr/lib/postgresql/*/bin | tail -1)
D=$(mktemp -d); [ "$(id -u)" = 0 ] && { chown postgres "$D"; AS="runuser -u postgres --"; }
trap '$AS "$BIN/pg_ctl" -D "$D/db" -m immediate stop >/dev/null 2>&1; rm -rf "$D"' EXIT
$AS "$BIN/initdb" -D "$D/db" -U postgres -A trust -E UTF8 --no-locale >/dev/null
$AS "$BIN/pg_ctl" -D "$D/db" -o "-k $D -c listen_addresses=''" -l "$D/log" -w start >/dev/null
run() { psql -h "$D" -U postgres -v ON_ERROR_STOP=1 -q "$@"; }
run -f supabase/tests/stub.sql
for f in drizzle/migrations/0*.sql; do run -f "$f" >/dev/null || { echo "failed: $f"; exit 1; }; done
run -f supabase/tests/rules.sql
