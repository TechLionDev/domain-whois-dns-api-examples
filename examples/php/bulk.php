<?php
// php examples/php/bulk.php github.com techlion.dev example.org
require __DIR__ . '/client.php';

$domains = count($argv) > 1 ? array_slice($argv, 1) : ['github.com', 'techlion.dev', 'example.org'];
// Up to 20 domains with one include ("whois" or "dns"), up to 11 with both.
$r = api_call('/v1/domain/lookup/bulk', 'POST', null, ['domains' => $domains, 'include' => ['whois', 'dns']]);

foreach ($r['results'] as $x) {
    $w = $x['whois'] ?? [];
    printf("%-22s age %5s d   expires in %5s d   %s\n", $x['domain'], $w['age_days'] ?? '-', $w['days_until_expiry'] ?? '-', $w['registrar']['name'] ?? '');
}
