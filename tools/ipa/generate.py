"""Build web/src/data/vocabDetails/ipa.ts from the CMU Pronouncing Dictionary.

Usage (from the repo root, after `npm run vocab:export` in web/):
    python3 tools/ipa/generate.py /path/to/cmudict.dict

CMUdict (BSD licence, Carnegie Mellon University) gives American pronunciations in ARPAbet;
this script converts them to IPA in the style of learner dictionaries (US): /əˈkɑːmədeɪt/.
Nothing is guessed: a word that CMUdict does not list must be given in overrides.json, with
the source written next to it. Phrases are built word by word from dictionary entries.
"""
import json, re, sys
from pathlib import Path

ROOT = Path(__file__).resolve().parents[2]
VOWELS = {"AA": "ɑː", "AE": "æ", "AH": "ʌ", "AO": "ɔː", "AW": "aʊ", "AY": "aɪ", "EH": "e", "ER": "ɝː",
          "EY": "eɪ", "IH": "ɪ", "IY": "iː", "OW": "oʊ", "OY": "ɔɪ", "UH": "ʊ", "UW": "uː"}
CONS = {"B": "b", "CH": "tʃ", "D": "d", "DH": "ð", "F": "f", "G": "ɡ", "HH": "h", "JH": "dʒ", "K": "k",
        "L": "l", "M": "m", "N": "n", "NG": "ŋ", "P": "p", "R": "r", "S": "s", "SH": "ʃ", "T": "t",
        "TH": "θ", "V": "v", "W": "w", "Y": "j", "Z": "z", "ZH": "ʒ"}
# Onsets English allows at the start of a syllable (for placing the stress mark).
ONSETS = {tuple(o.split()) for o in """
P|T|K|B|D|G|F|V|TH|DH|S|Z|SH|ZH|HH|CH|JH|M|N|L|R|W|Y
P L|P R|P Y|T R|T W|T Y|K L|K R|K W|K Y|B L|B R|B Y|D R|D W|D Y|G L|G R|G W|F L|F R|F Y|TH R|SH R|V Y|M Y|N Y|HH Y|L Y|S P|S T|S K|S M|S N|S L|S W|S Y
S P L|S P R|S T R|S K L|S K R|S K W|S P Y|S K Y""".replace("\n", "|").split("|") if o.strip()}
# Standard weak forms of function words inside phrases ("close of business" → /əv/).
WEAK = {"a": "ə", "an": "ən", "the": "ðə", "of": "əv", "to": "tə", "for": "fɚ", "and": "ənd", "or": "ɚ",
        "as": "əz", "at": "ət", "from": "frəm", "than": "ðən", "that": "ðət", "your": "jɚ", "be": "bi"}
COMPOUNDS = {"backorder": ("back", "order"), "shortlist": ("short", "list"), "whiteboard": ("white", "board"),
             "barcode": ("bar", "code"), "minibar": ("mini", "bar"), "upsell": ("up", "sell"),
             "touchscreen": ("touch", "screen"), "timesheet": ("time", "sheet"),
             "cybersecurity": ("cyber", "security"), "rebrand": ("re", "brand")}
# Spellings CMUdict lists under another key.
ALIASES = {"en route": "enroute", "entrée": "entree"}


def load_cmu(path):
    d = {}
    for line in open(path, encoding="utf-8"):
        line = line.split("#")[0].strip()
        if not line:
            continue
        head, *ph = line.split()
        base = re.sub(r"\(\d+\)$", "", head)
        d.setdefault(base, []).append(ph)
    return d


def to_ipa(ph, weak=False):
    """ARPAbet phones → IPA with ˈ/ˌ before the stressed syllable's onset."""
    syll_marks = {}
    vowel_idx = [i for i, p in enumerate(ph) if p[:2] in VOWELS]
    out = []
    prev_v = -1
    for vi in vowel_idx:
        stress = ph[vi][2:] if len(ph[vi]) > 2 else "0"
        cons = ph[prev_v + 1:vi]
        # maximal legal onset
        k = 0
        for j in range(len(cons)):
            if tuple(cons[j:]) in ONSETS:
                k = j
                break
        else:
            k = len(cons)
        if prev_v == -1:
            k = 0
        # Only primary stress is marked: secondary stress cannot be placed reliably in compounds.
        syll_marks[prev_v + 1 + k] = "ˈ" if stress == "1" else ""
        prev_v = vi
    for i, p in enumerate(ph):
        if i in syll_marks and syll_marks[i] and not weak:
            out.append(syll_marks[i])
        base, stress = p[:2] if p[:2] in VOWELS else p, p[2:]
        if base in VOWELS:
            if base == "AH" and stress != "1":
                out.append("ə")
            elif base == "ER" and stress not in ("1", "2"):
                out.append("ɚ")
            elif base == "IY" and stress == "0":
                out.append("i")
            elif base == "UW" and stress == "0":
                out.append("u")
            else:
                out.append(VOWELS[base])
        else:
            out.append(CONS[p])
    s = "".join(out)
    # A single-syllable word needs no stress mark.
    if len(vowel_idx) == 1:
        s = s.replace("ˈ", "")
    # Acronyms (ATM) carry a stress per letter in CMUdict: keep only the last, as dictionaries do.
    while s.count("ˈ") > 1:
        s = s.replace("ˈ", "", 1)
    return s


def demote(ph):
    """Primary stress → secondary (for the second part of a compound)."""
    return [p[:-1] + "2" if p.endswith("1") else p for p in ph]


def lookup(t, pos, cmu, review, wid):
    """Phones for one token: dictionary entry, or a form built only from dictionary entries."""
    t = ALIASES.get(t, t)
    if t in cmu:
        ph, rv = pick(cmu[t], pos, t)
        if rv:
            review.append(f"{wid}: {t}")
        return ph
    # hyphenated compound: first part keeps the stress (check-in, e-mail)
    if "-" in t and all(p in cmu for p in t.split("-") if p):
        segs = [pick(cmu[p], pos, p)[0] for p in t.split("-") if p]
        return segs[0] + [x for seg in segs[1:] for x in demote(seg)]
    # inflected or derived forms of a dictionary word
    for suf, add in (("s", ["Z"]), ("ing", ["IH0", "NG"]), ("r", ["ER0"])):
        if t.endswith(suf) and t[: -len(suf)] in cmu:
            base = pick(cmu[t[: -len(suf)]], "n", t[: -len(suf)])[0]
            if suf == "s" and base[-1] in ("P", "T", "K", "F", "TH"):
                add = ["S"]
            return base + add
    if t.endswith("ize") and t[:-3] + "y" in cmu:  # notarize ← notary
        base = cmu[t[:-3] + "y"][0]
        return base[:-1] + ["AY2", "Z"]
    # closed compounds, split by hand into dictionary words; "re-" and "cyber-" stress the second part
    if t in COMPOUNDS:
        a, b = COMPOUNDS[t]
        pa = ["R", "IY0"] if a == "re" else pick(cmu[a], "n", a)[0]
        pb = pick(cmu[b], "n", b)[0]
        if a in ("re", "cyber"):
            return [p[:-1] + "0" if p.endswith("1") else p for p in pa] + pb
        return pa + demote(pb)
    return None


def primary_pos(ph):
    v = [p for p in ph if p[:2] in VOWELS]
    return next((i for i, p in enumerate(v) if p.endswith("1")), 0)


def pick(variants, pos, word=""):
    """Choose the dictionary variant that matches the part of speech used in the app."""
    if len(variants) == 1:
        return variants[0], False
    # -ate words: verb /-eɪt/ (to coordinate), noun/adjective /-ət/ (an affiliate, appropriate).
    ate_v = [v for v in variants if v[-2:] == ["EY2", "T"]]
    ate_n = [v for v in variants if v[-2:] == ["AH0", "T"]]
    if ate_v and ate_n:
        return (ate_v[0] if pos == "v" else ate_n[0]), False
    # close: verb /kloʊz/ (close a deal), noun/adjective /kloʊs/ (close of business).
    if word == "close":
        return next(v for v in variants if v[-1] == ("Z" if pos in ("v", "phr") else "S")), False
    # lead: in this word list always the business sense /liːd/ (a sales lead, lead time), never the metal.
    if word == "lead":
        return next(v for v in variants if "IY1" in v), False
    stresses = {primary_pos(v) for v in variants}
    if len(stresses) > 1 and pos in ("n", "adj", "v"):
        ordered = sorted(variants, key=primary_pos)
        return (ordered[-1] if pos == "v" else ordered[0]), False
    # Same stress, different sounds: take the first (most common) and list it for review.
    differs = len({" ".join(re.sub(r"\d", "", p) for p in v) for v in variants}) > 1
    return variants[0], differs


def main():
    cmu = load_cmu(sys.argv[1])
    words = json.load(open(ROOT / "tools/vocab/words.json"))
    overrides = json.load(open(ROOT / "tools/ipa/overrides.json")) if (ROOT / "tools/ipa/overrides.json").exists() else {}
    out, missing, review = {}, [], []
    for w in words:
        if w["id"] in overrides:
            out[w["id"]] = overrides[w["id"]]["ipa"]
            continue
        parts_out, ok = [], True
        phrase = w["word"].lower().replace("’", "'")
        tokens = [ALIASES[phrase]] if phrase in ALIASES else phrase.split()
        for t in tokens:
            t = t.strip(".,")
            if len(tokens) > 1 and t in WEAK:
                parts_out.append(WEAK[t])
                continue
            ph = lookup(t, w["pos"], cmu, review, w["id"])
            if ph is None:
                ok = False
                break
            parts_out.append(to_ipa(ph))
        if ok:
            out[w["id"]] = "/" + " ".join(parts_out) + "/"
        else:
            missing.append(f'{w["id"]} ({w["word"]})')
    ts = ["// Generated by tools/ipa/generate.py from the CMU Pronouncing Dictionary",
          "// (Copyright 1993-2015 Carnegie Mellon University, BSD licence; see tools/ipa/CMUDICT_LICENSE)",
          "// plus tools/ipa/overrides.json. Do not edit by hand: change overrides.json and re-run.",
          "export const IPA: Record<string, string> = {"]
    for k in sorted(out):
        ts.append(f"  {json.dumps(k)}: {json.dumps(out[k], ensure_ascii=False)},")
    ts.append("};\n")
    dest = ROOT / "web/src/data/vocabDetails/ipa.ts"
    dest.parent.mkdir(parents=True, exist_ok=True)
    dest.write_text("\n".join(ts), encoding="utf-8")
    (ROOT / "tools/ipa/missing.txt").write_text("\n".join(missing) + "\n")
    (ROOT / "tools/ipa/review.txt").write_text("\n".join(sorted(set(review))) + "\n")
    print(f"{len(out)} with IPA, {len(missing)} missing, {len(set(review))} to review")


if __name__ == "__main__":
    main()
