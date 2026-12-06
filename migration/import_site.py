"""One-time import of verified public site assets into the Pages repository."""
from concurrent.futures import ThreadPoolExecutor
import hashlib
import json
from pathlib import Path
import sys
import tarfile
import time
from urllib import error, request
from urllib.parse import quote

source = Path(__file__).resolve().parent
root = Path(sys.argv[1]).resolve()
digest = lambda value: hashlib.sha256(value).hexdigest()
manifest = json.loads((source / "assets.json").read_text())
archive = source / "public-pages.tar.gz"
if digest(archive.read_bytes()) != manifest["pages_sha256"]:
    raise ValueError("Page archive checksum mismatch")
with tarfile.open(archive, "r:gz") as bundle:
    for item in bundle:
        dest = (root / item.name).resolve()
        if not item.isfile() or not dest.is_relative_to(root) or ".git" in Path(item.name).parts:
            raise ValueError("Unexpected archive entry")
        dest.parent.mkdir(parents=True, exist_ok=True)
        dest.write_bytes(bundle.extractfile(item).read())


def import_asset(entry):
    name, checksum = entry
    dest = (root / name).resolve()
    if not dest.is_relative_to(root / "assets"):
        raise ValueError("Invalid asset path: " + name)
    url = "https://latentknowledge.org/" + quote(name, safe="/")
    req = request.Request(url, headers={"User-Agent": "NExT-LFM publication", "Accept-Encoding": "identity"})
    for attempt in range(3):
        try:
            with request.urlopen(req, timeout=35) as response:
                data = response.read()
            if digest(data) != checksum:
                raise ValueError("Asset checksum mismatch: " + name)
            dest.parent.mkdir(parents=True, exist_ok=True)
            dest.write_bytes(data)
            return
        except (error.URLError, TimeoutError) as exc:
            if attempt == 2 or (isinstance(exc, error.HTTPError) and exc.code < 500 and exc.code != 429):
                raise
            time.sleep(2 ** attempt)


with ThreadPoolExecutor(max_workers=6) as pool:
    list(pool.map(import_asset, manifest["assets"].items()))
print(f"Imported {len(manifest['assets'])} verified assets and the public pages.")
