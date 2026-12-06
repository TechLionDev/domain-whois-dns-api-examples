"""Tiny RapidAPI client shared by the examples (pip install requests)."""
import os
import sys
import time

import requests

HOST = os.environ.get("RAPIDAPI_HOST", "domain-whois-dns-lookup-rdap-age-mx-spf-dmarc.p.rapidapi.com")
BASE = os.environ.get("API_BASE_URL", f"https://{HOST}").rstrip("/")
KEY = os.environ.get("RAPIDAPI_KEY")


class ApiError(Exception):
    def __init__(self, status, body):
        super().__init__(f"HTTP {status}: {body}")
        self.status = status
        self.body = body


def call(path, method="GET", params=None, json=None, retries=2):
    """Call the API. Retries 502/503/504 with a short back-off."""
    if not KEY:
        sys.exit("Set RAPIDAPI_KEY first (copy .env.example and `export` the values).")
    headers = {"X-RapidAPI-Key": KEY, "X-RapidAPI-Host": HOST}
    for attempt in range(retries + 1):
        res = requests.request(method, BASE + path, headers=headers, params=params, json=json, timeout=30)
        if res.status_code in (502, 503, 504) and attempt < retries:
            time.sleep(0.5 * 2 ** attempt)
            continue
        try:
            data = res.json()
        except ValueError:
            data = res.text
        if not res.ok:
            raise ApiError(res.status_code, data)
        return data
