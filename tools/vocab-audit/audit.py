"""Source audit for the word bank: which headwords have real evidence, and from where.

Usage (repo root, after `npm run vocab:export` in web/):
    python3 tools/vocab-audit/audit.py SOURCES_DIR

SOURCES_DIR holds files downloaded by hand (never committed):
    ngsl/TSL_12_stats.csv, TSL_12_lemmatized_for_research.csv   TOEIC Service List 1.2
    ngsl/NGSL_12_stats.csv, NGSL_12_lemmatized_for_research.csv  New General Service List 1.2
    ngsl/BSL_120_stats.csv, BSL_120_lemmatized_for_research.csv  Business Service List 1.20
    wordnet/english-wordnet-2025.xml.gz                         Open English WordNet 2025
    ets/sample.txt, ets/handbook.txt                            pdftotext of the two ETS PDFs
Only yes/no and the ranks printed in the list files are written out: no frequency is estimated,
and no ETS text is copied (the ETS files are only searched for whether a word occurs).
"""
import csv, gzip, json, re, sys
from pathlib import Path

ROOT = Path(__file__).resolve().parents[2]
SRC = Path(sys.argv[1])
STOP = {"a", "an", "the", "of", "to", "for", "on", "in", "at", "by", "with", "and", "or", "as", "from", "up",
        "out", "off", "over", "into", "your", "you", "it", "its", "be", "is", "than", "that", "so", "one", "get",
        "do", "not", "all", "same", "further", "short", "free"}


def read_text(path):
    """The list files mix encodings (TSL uses Latin-1 for entrée, résumé): try UTF-8 first."""
    raw = Path(path).read_bytes()
    try:
        return raw.decode("utf-8-sig")
    except UnicodeDecodeError:
        return raw.decode("cp1252")


def load_list(prefix, rank_col):
    ranks, form2lemma = {}, {}
    import io
    with io.StringIO(read_text(SRC / f"ngsl/{prefix}_stats.csv")) as f:
        for row in csv.DictReader(f):
            w = (row.get("Word") or row.get("Lemma") or "").strip().lower()
            if w and row.get(rank_col):
                ranks[w] = {"rank": int(float(row[rank_col])), "sfi": row.get("SFI", "").strip()}
    for line in read_text(SRC / f"ngsl/{prefix}_lemmatized_for_research.csv").splitlines():
        if line.startswith("##") or not line.strip():
            continue
        forms = [x.strip().lower() for x in line.split(",") if x.strip()]
        for fm in forms:
            form2lemma.setdefault(fm, forms[0])
    return ranks, form2lemma


LISTS = {
    "TSL": load_list("TSL_12", "TSL Rank"),
    "NGSL": load_list("NGSL_12", "SFI Rank"),
    "BSL": load_list("BSL_120", "BSL Rank"),
}

# WordNet: lemma → set of our POS codes
WN = {}
POSMAP = {"n": "n", "v": "v", "a": "adj", "s": "adj", "r": "adv"}
with gzip.open(SRC / "wordnet/english-wordnet-2025.xml.gz", "rt", encoding="utf-8") as f:
    for m in re.finditer(r'<Lemma writtenForm="([^"]+)" partOfSpeech="([a-z])"', f.read()):
        WN.setdefault(m.group(1).replace("&apos;", "'").lower(), set()).add(POSMAP.get(m.group(2), m.group(2)))


def tokens(path):
    t = Path(path).read_text(encoding="utf-8", errors="ignore").lower().replace("’", "'")
    return " " + re.sub(r"[^a-z0-9'\-]+", " ", t) + " "


ETS = {"sample": tokens(SRC / "ets/sample.txt"), "handbook": tokens(SRC / "ets/handbook.txt")}
ALL_FORMS = {}
for _, f2l in LISTS.values():
    for fm, lem in f2l.items():
        ALL_FORMS.setdefault(lem, set()).add(fm)


def forms_of(word):
    w = word.lower()
    out = {w, w + "s", w + "es", w + "ed", w + "d", w + "ing", re.sub(r"e$", "", w) + "ing", re.sub(r"y$", "ies", w)}
    out |= ALL_FORMS.get(w, set())
    return out


def in_ets(word, text):
    if " " in word or "-" in word:
        return f" {word.lower()} " in text or f" {word.lower().replace('-', ' ')} " in text
    return any(f" {fm} " in text for fm in forms_of(word))


# Headwords whose meaning in the app is listed under another spelling (resume "CV" = TSL "résumé";
# TSL "resume" is the verb "continue").
SENSE_SPELLING = {"resume": "résumé"}


def list_match(word):
    """Exact lemma, inflected form of a lemma, or nothing — per list."""
    w = SENSE_SPELLING.get(word.lower(), word.lower())
    res = {}
    for name, (ranks, f2l) in LISTS.items():
        plain = w.replace("é", "e").replace("è", "e")
        for cand in dict.fromkeys((w, w.replace("-", ""), w.replace("-", " "), plain)):
            if cand in ranks:
                res[name] = {"how": "exact", "lemma": cand, **ranks[cand]}
                break
            lem = f2l.get(cand)
            if lem and lem in ranks:
                res[name] = {"how": "inflected" if lem != cand else "exact", "lemma": lem, **ranks[lem]}
                break
    return res


WN_SKIP_POS = {"prep", "conj", "phr"}


def wordnet(word, pos):
    w = word.lower()
    cands = [w, w.replace("-", " "), w.replace("-", "")]
    for _, f2l in LISTS.values():
        if w in f2l:
            cands.append(f2l[w])
    for c in cands:
        if c in WN:
            return True, sorted(WN[c]), (pos in WN_SKIP_POS or pos in WN[c])
    return False, [], False


WIKT = json.load(open(ROOT / "tools/vocab-audit/wiktionary_check.json"))["entries"]
_dec = json.load(open(ROOT / "tools/vocab-audit/review_decisions.json"))
DECISIONS, REVIEWED = _dec["decisions"], _dec["reviewed"]

SOURCE_REF = {
    "TSL": ("TOEIC Service List 1.2 (Browne, C. & Culligan, B., 2016) — corpus of TOEIC preparation materials, not ETS tests",
            "https://www.newgeneralservicelist.com/toeic-service-list"),
    "BSL": ("Business Service List 1.20 (NGSL project, Browne, C. & Culligan, B.) — business English", "https://www.newgeneralservicelist.com/business-service-list"),
    "NGSL": ("New General Service List 1.2 (NGSL project, Browne, C. & Culligan, B.) — general high-frequency English",
             "https://www.newgeneralservicelist.com/new-general-service-list"),
}


def added_ids():
    """Words added in the dayWords lists (Dec 2026), to compare them with the original bank."""
    slug = lambda x: re.sub(r"(^-|-$)", "", re.sub(r"[^a-z0-9]+", "-", x.lower()))
    ids = set()
    for f in (ROOT / "web/src/data/dayWords").glob("week*.ts"):
        for m in re.finditer(r'^\s+\["([^"]+)", "(?:n|v|adj|adv|prep|phr|conj)"', f.read_text(), re.M):
            ids.add(slug(m.group(1)))
    return ids


def source_type(r):
    if r["tsl"] == "yes":
        return "toeic-prep-list"
    if r["bsl"] == "yes":
        return "business-list"
    if r["ngsl"] == "yes":
        return "general-list"
    if r["verification_status"] == "dictionary-verified":
        return "dictionary"
    if r["verification_status"] == "components-only":
        return "phrase-components"
    return "unverified"


def context(r):
    parts = []
    for k, label in (("tsl", "TSL"), ("ngsl", "NGSL"), ("bsl", "BSL")):
        if r[k] == "yes":
            parts.append(f"{label} #{r[k + '_rank']}")
    if r["wordnet"] == "yes":
        parts.append("WordNet " + r["wordnet_pos"])
    if r["wiktionary"].startswith("yes"):
        parts.append("Wiktionary " + r["wiktionary"][5:-1])
    if r["ets_sample_test"] == "yes":
        parts.append("word form occurs in ETS L&R Sample Test PDF")
    elif r["ets_handbook"] == "yes":
        parts.append("word form occurs in ETS Examinee Handbook PDF")
    return "; ".join(parts) or "no evidence found in the audited sources"


def write_ts(rows):
    lines = ["// Generated by tools/vocab-audit/audit.py — do not edit by hand.",
             "// Source evidence for every word. Contains ranks from the TOEIC Service List, Business Service List and",
             "// New General Service List (Browne & Culligan; CC BY-SA 4.0) and Open English WordNet (CC BY 4.0):",
             "// see THIRD_PARTY_NOTICES.md. Lists match word forms only, not senses.",
             "// [sourceType, sourceName, sourceReference, sourceContext, frequencyEvidence, priority, verificationStatus, origin]",
             "export type SourceRow = [string, string, string, string, string, \"core\" | \"high\" | \"supporting\" | \"low\", string, \"original\" | \"added-2026-12\"];",
             "export const VOCAB_SOURCES: Record<string, SourceRow> = {"]
    for r in rows:
        row = [source_type(r), r["source_name"], r["source_url"], context(r), r["frequency_evidence"], r["priority"], r["verification_status"], r["origin"]]
        lines.append(f"  {json.dumps(r['id'])}: {json.dumps(row, ensure_ascii=False)},")
    lines.append("};\n")
    (ROOT / "web/src/data/vocabSources.ts").write_text("\n".join(lines), encoding="utf-8")


def main():
    words = json.load(open(ROOT / "tools/vocab/words.json"))
    added = added_ids()
    rows = []
    for w in words:
        word, pos = w["word"], w["pos"]
        multi = " " in word
        lm = {} if multi else list_match(word)
        whole = {}
        if multi:  # a few phrases are listed as one item
            whole = list_match(word)
        comp = [t for t in re.split(r"[\s]+", word.lower()) if t not in STOP]
        comp_hits = {t: sorted(list_match(t).keys()) for t in comp} if multi else {}
        comp_ok = multi and comp and all(comp_hits[t] for t in comp)
        wn_in, wn_pos, wn_pos_ok = wordnet(word, pos)
        ets_s, ets_h = in_ets(word, ETS["sample"]), in_ets(word, ETS["handbook"])
        hit = lm or whole
        # Priority from the evidence only (see docs/vocab-audit/VOCAB_SOURCE_AUDIT.md)
        if "TSL" in hit or (hit and ets_s):
            priority = "core"
        elif hit:
            priority = "high"
        elif comp_ok or (wn_in and wn_pos_ok):
            priority = "supporting"
        else:
            priority = "low"
        wk = WIKT.get(w["id"])
        if hit:
            status = "list-verified"
        elif (wn_in and wn_pos_ok) or wk:
            status = "dictionary-verified"
        elif comp_ok:
            status = "components-only"
        else:
            status = "unverified"
        notes = []
        for name, m in hit.items():
            if m["how"] == "inflected":
                notes.append(f"{name}: headword is an inflected form of '{m['lemma']}'")
        if wn_in and not wn_pos_ok:
            notes.append(f"pos-check: app says {pos}, WordNet has {'/'.join(wn_pos)}")
        if pos in ("prep", "conj"):
            notes.append("function word: WordNet does not list prepositions/conjunctions")
        if word.lower() in SENSE_SPELLING:
            notes.append(f"matched under the spelling '{SENSE_SPELLING[word.lower()]}' (same meaning as in the app)")
        review = DECISIONS.get(w["id"])
        if review:
            priority = review["priority"]
            notes.append(f"priority set by review {REVIEWED}: {review['reason']}")
        best = next((n for n in ("TSL", "BSL", "NGSL") if n in hit), None)
        src_name, src_url = SOURCE_REF[best] if best else ("unverified", "unverified")
        rows.append({
            "id": w["id"], "word": word, "pos": pos, "topic": w["topic"], "day": w["day"],
            "tsl": "yes" if "TSL" in hit else "no", "tsl_rank": hit.get("TSL", {}).get("rank", ""), "tsl_sfi": hit.get("TSL", {}).get("sfi", ""),
            "ngsl": "yes" if "NGSL" in hit else "no", "ngsl_rank": hit.get("NGSL", {}).get("rank", ""),
            "bsl": "yes" if "BSL" in hit else "no", "bsl_rank": hit.get("BSL", {}).get("rank", ""),
            "phrase_components": "; ".join(f"{t}:{'+'.join(v) or 'none'}" for t, v in comp_hits.items()),
            "wordnet": "yes" if wn_in else "no", "wordnet_pos": "/".join(wn_pos),
            "ets_sample_test": "yes" if ets_s else "no", "ets_handbook": "yes" if ets_h else "no",
            "priority": priority, "verification_status": status,
            "source_name": src_name, "source_url": src_url,
            "frequency_evidence": (f"{best} rank {hit[best]['rank']}" + (f", SFI {hit[best]['sfi']}" if hit[best].get("sfi") else "")) if best else "unverified",
            "wiktionary": ("yes (" + "/".join(wk["pos"]) + ")") if wk else "not checked",
            "notes": " | ".join(notes),
            "origin": "added-2026-12" if w["id"] in added else "original",
        })
    out = ROOT / "docs/vocab-audit"
    out.mkdir(parents=True, exist_ok=True)
    with open(out / "vocab_source_audit.csv", "w", newline="", encoding="utf-8") as f:
        wr = csv.DictWriter(f, fieldnames=list(rows[0].keys()))
        wr.writeheader()
        wr.writerows(rows)
    json.dump(rows, open(ROOT / "tools/vocab-audit/audit.json", "w"), ensure_ascii=False)
    write_ts(rows)
    from collections import Counter
    print(len(rows), "words")
    for k in ("priority", "verification_status", "tsl", "ngsl", "bsl", "wordnet", "ets_sample_test", "ets_handbook"):
        print(k, dict(Counter(r[k] for r in rows)))


if __name__ == "__main__":
    main()
