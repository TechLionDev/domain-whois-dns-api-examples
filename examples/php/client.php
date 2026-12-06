<?php
// Tiny RapidAPI client shared by the examples. Needs PHP 7.4+ with the curl extension.

function api_call(string $path, string $method = 'GET', ?array $query = null, ?array $body = null, int $retries = 2): array
{
    $host = getenv('RAPIDAPI_HOST') ?: 'domain-whois-dns-lookup-rdap-age-mx-spf-dmarc.p.rapidapi.com';
    $base = rtrim(getenv('API_BASE_URL') ?: "https://$host", '/');
    $key = getenv('RAPIDAPI_KEY');
    if (!$key) {
        fwrite(STDERR, "Set RAPIDAPI_KEY first (copy .env.example and export the values).\n");
        exit(1);
    }
    $url = $base . $path . ($query ? '?' . http_build_query($query) : '');
    $headers = ["X-RapidAPI-Key: $key", "X-RapidAPI-Host: $host"];
    if ($body !== null) {
        $headers[] = 'Content-Type: application/json';
    }
    for ($attempt = 0; ; $attempt++) {
        $ch = curl_init($url);
        curl_setopt_array($ch, [
            CURLOPT_RETURNTRANSFER => true,
            CURLOPT_CUSTOMREQUEST => $method,
            CURLOPT_HTTPHEADER => $headers,
            CURLOPT_TIMEOUT => 30,
        ]);
        if ($body !== null) {
            curl_setopt($ch, CURLOPT_POSTFIELDS, json_encode($body));
        }
        $raw = curl_exec($ch);
        $status = (int) curl_getinfo($ch, CURLINFO_RESPONSE_CODE);
        $err = curl_error($ch);
        unset($ch);
        if ($raw === false) {
            fwrite(STDERR, "Request failed: $err\n");
            exit(1);
        }
        if (in_array($status, [502, 503, 504], true) && $attempt < $retries) {
            usleep(500000 * (2 ** $attempt));
            continue;
        }
        $data = json_decode($raw, true);
        if ($status < 200 || $status >= 300) {
            fwrite(STDERR, "HTTP $status: $raw\n");
            exit(1);
        }
        return is_array($data) ? $data : [];
    }
}

function pretty(array $data): void
{
    echo json_encode($data, JSON_PRETTY_PRINT | JSON_UNESCAPED_SLASHES | JSON_UNESCAPED_UNICODE), "\n";
}
