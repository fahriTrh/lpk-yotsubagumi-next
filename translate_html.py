import json, time, re, requests, sys
from bs4 import BeautifulSoup, NavigableString

URL = "https://translate.googleapis.com/translate_a/single"

PROTECTED = [
    "LPK Yotsu Bagumi Medan",
    "LPK Yotsu Bagumi",
    "Yotsu Bagumi",
    "Rizki Pratama Ginting",
    "Anwar Efendi Ginting",
    "Raihan Maulana",
    "Riana Febriyanti",
    "Dian Novianti br Bangun",
    "Veny Meryanti br Bangun",
    "Fahmy Arie Wibowo",
    "Medan",
    "LPK",
    "Ginou Jisshuu",
    "Tokutei Ginou",
    "SSW",
    "JFT-Basic",
    "JLPT",
    "Horenso",
    "Kaiwa",
]
PROTECTED = sorted(set(PROTECTED), key=len, reverse=True)
PLACEHOLDER = {}
for i, t in enumerate(PROTECTED):
    PLACEHOLDER[t] = "@@P%d@@" % i
REV = {v: k for k, v in PLACEHOLDER.items()}

def protect(text):
    for t in PROTECTED:
        text = text.replace(t, PLACEHOLDER[t])
    return text

def unprotect(text):
    for ph, t in REV.items():
        text = text.replace(ph, t)
    return text

def has_latin(s):
    return bool(re.search(r"[A-Za-z]", s))

def translate_chunk(texts):
    protected_texts = [protect(t) for t in texts]
    for attempt in range(6):
        try:
            q = "\n".join(protected_texts)
            params = {"client": "gtx", "sl": "id", "tl": "ja", "dt": "t", "q": q}
            r = requests.get(URL, params=params, timeout=60)
            if r.status_code == 429:
                time.sleep(8 * (attempt + 1))
                continue
            r.raise_for_status()
            data = json.loads(r.text)
            translated = "".join(seg[0] for seg in data[0])
            parts = translated.split("\n")
            if len(parts) != len(texts):
                out = []
                for t in protected_texts:
                    rr = requests.get(URL, params={"client": "gtx", "sl": "id", "tl": "ja", "dt": "t", "q": t}, timeout=60)
                    dd = json.loads(rr.text)
                    out.append(unprotect("".join(seg[0] for seg in dd[0])))
                    time.sleep(1)
                return out
            return [unprotect(p) for p in parts]
        except Exception as e:
            time.sleep(8 * (attempt + 1))
    raise RuntimeError("translate failed")

def collect_items(soup):
    items = []
    for node in soup.find_all(string=True):
        if isinstance(node, NavigableString):
            parent = node.parent
            if parent and parent.name in ("script", "style"):
                continue
            txt = str(node)
            if txt.strip() == "":
                continue
            if not has_latin(txt):
                continue
            items.append(("text", node, txt))
    for tag in soup.find_all(True):
        for attr in ("alt", "title", "aria-label", "placeholder"):
            if tag.has_attr(attr):
                val = tag[attr]
                if isinstance(val, list):
                    val = " ".join(val)
                if val and val.strip() and has_latin(val):
                    items.append(("attr", (tag, attr), val))
    return items

def translate_file(src, dst):
    with open(src, encoding="utf-8") as f:
        html = f.read()
    soup = BeautifulSoup(html, "html.parser")
    items = collect_items(soup)
    chunks = []
    current = []
    cur_len = 0
    for it in items:
        t = it[2]
        if cur_len + len(t) + 1 > 1200 and current:
            chunks.append(current)
            current = []
            cur_len = 0
        current.append(it)
        cur_len += len(t) + 1
    if current:
        chunks.append(current)

    translated_map = {}
    for ci, chunk in enumerate(chunks):
        texts = [it[2] for it in chunk]
        parts = translate_chunk(texts)
        for it, tr in zip(chunk, parts):
            translated_map[id(it)] = tr
        print("  chunk %d/%d done (%d items)" % (ci + 1, len(chunks), len(chunk)))
        time.sleep(2)

    for it in items:
        tr = translated_map[id(it)]
        kind, ref, orig = it
        if kind == "text":
            ref.replace_with(tr)
        else:
            tag, attr = ref
            tag[attr] = tr

    with open(dst, "w", encoding="utf-8") as f:
        f.write(str(soup))
    print("Wrote " + dst)

if __name__ == "__main__":
    src = sys.argv[1]
    dst = sys.argv[2]
    translate_file(src, dst)
