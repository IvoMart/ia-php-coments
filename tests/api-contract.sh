#!/usr/bin/env bash
set -euo pipefail

repo_root="$(cd "$(dirname "${BASH_SOURCE[0]}")/.." && pwd)"
php_bin="${PHP_BIN:-php}"
document_root="${repo_root}"
port="${API_TEST_PORT:-18765}"
base_url="http://127.0.0.1:${port}"
api_url="${base_url}/api/comments.php"
temp_dir="$(mktemp -d)"
server_log="${temp_dir}/php-server.log"
server_pid=""

if [[ "${php_bin,,}" == *.exe ]] && command -v wslpath >/dev/null 2>&1; then
  document_root="$(wslpath -w "${repo_root}")"
fi

cleanup() {
  if [[ -n "${server_pid}" ]]; then
    kill "${server_pid}" 2>/dev/null || true
    wait "${server_pid}" 2>/dev/null || true
  fi
  rm -f "${temp_dir}/headers" "${temp_dir}/body" "${server_log}"
  rmdir "${temp_dir}"
}
trap cleanup EXIT

cd "${repo_root}"
"${php_bin}" -S "127.0.0.1:${port}" -t "${document_root}" >"${server_log}" 2>&1 &
server_pid=$!

ready=false
for _ in {1..30}; do
  if curl --silent --output /dev/null --max-time 1 "${base_url}/index.html"; then
    ready=true
    break
  fi
  sleep 1
done

if [[ "${ready}" != true ]]; then
  cat "${server_log}" >&2
  echo "PHP development server did not start" >&2
  exit 1
fi

assert_json_error() {
  local expected_status="$1"
  local expected_error="$2"
  local actual_status="$3"

  if [[ "${actual_status}" != "${expected_status}" ]]; then
    cat "${temp_dir}/body" >&2
    echo "Expected HTTP ${expected_status}, received ${actual_status}" >&2
    exit 1
  fi

  php -r '
    $response = json_decode(file_get_contents($argv[1]), true);
    if (($response["success"] ?? null) !== false ||
        ($response["error"] ?? null) !== $argv[2]) {
        fwrite(STDERR, "Expected " . json_encode($argv[2] ?? null) .
            ", received " . json_encode($response) . "\n");
        exit(1);
    }
  ' "${temp_dir}/body" "${expected_error}"
}

request_delete() {
  local status
  status="$(curl --silent --show-error \
    --request DELETE \
    --dump-header "${temp_dir}/headers" \
    --output "${temp_dir}/body" \
    --write-out '%{http_code}' \
    "${api_url}")"

  assert_json_error "405" "Método no permitido" "${status}"
  if ! tr -d '\r' <"${temp_dir}/headers" | grep -iq '^Allow: GET, POST$'; then
    echo "DELETE response did not include Allow: GET, POST" >&2
    exit 1
  fi
}

request_invalid_post() {
  local content="$1"
  local expected_error="$2"
  local payload
  local status

  printf -v payload '{"author":"CI","content":"%s"}' "${content}"
  status="$(printf '%s' "${payload}" | curl --silent --show-error \
    --request POST \
    --header 'Content-Type: application/json' \
    --data-binary @- \
    --dump-header "${temp_dir}/headers" \
    --output "${temp_dir}/body" \
    --write-out '%{http_code}' \
    "${api_url}")"

  assert_json_error "400" "${expected_error}" "${status}"
}

request_delete
request_invalid_post "  " "Nombre y contenido son requeridos"
request_invalid_post "ab" "El contenido debe tener al menos 3 caracteres"
request_invalid_post "ññ" "El contenido debe tener al menos 3 caracteres"

too_long="$(printf '%251s' '' | tr ' ' 'x')"
request_invalid_post "${too_long}" "El comentario no puede superar los 250 caracteres"

echo "API contract checks passed"
