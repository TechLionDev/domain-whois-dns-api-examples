<?php
// php examples/php/whois.php github.com
require __DIR__ . '/client.php';

$domain = $argv[1] ?? 'github.com';
$r = api_call('/v1/domain/whois', 'GET', ['domain' => $domain]);

if (!$r['registered']) {
    echo "{$r['domain']} is not registered\n";
    exit(0);
}
echo "{$r['domain']}: registered with " . ($r['registrar']['name'] ?? 'unknown registrar') . "\n";
echo "age: {$r['age_days']} days, expires " . substr($r['expires'], 0, 10) . " (in {$r['days_until_expiry']} days)\n";
echo 'nameservers: ' . implode(', ', $r['nameservers']) . "\n";
