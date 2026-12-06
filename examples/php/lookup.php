<?php
// php examples/php/lookup.php techlion.dev
require __DIR__ . '/client.php';

$domain = $argv[1] ?? 'techlion.dev';
$r = api_call('/v1/domain/lookup', 'GET', ['domain' => $domain]);

pretty([
    'domain' => $r['domain'],
    'registrar' => $r['whois']['registrar']['name'] ?? null,
    'age_days' => $r['whois']['age_days'] ?? null,
    'days_until_expiry' => $r['whois']['days_until_expiry'] ?? null,
    'spf' => $r['dns']['email_security']['spf']['policy'] ?? null,
    'dmarc' => $r['dns']['email_security']['dmarc']['policy'] ?? null,
]);
