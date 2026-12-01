# Third-party notices

The app's words, meanings, examples and questions are written by this project. Some **data files**
record evidence taken from the open sources below. Their licences apply to those files only.

## TOEIC Service List, Business Service List, New General Service List

- Source: NGSL Project, https://www.newgeneralservicelist.com/ (Browne, C. & Culligan, B.)
  - TOEIC Service List (TSL) **version 1.2**: https://www.newgeneralservicelist.com/toeic-service-list.
    The project page describes it as 1,250 words drawn from a corpus of about 1.5 million words of
    **TOEIC preparation materials** (textbooks, practice tests). It is **not** a corpus of official ETS
    tests, and ETS publishes no official word list.
  - Business Service List (BSL) **version 1.20**: https://www.newgeneralservicelist.com/business-service-list
  - New General Service List (NGSL) **version 1.2**: https://www.newgeneralservicelist.com/new-general-service-list
- Files used: `TSL_12_stats.csv`, `TSL_12_lemmatized_for_research.csv`, `BSL_120_stats.csv`,
  `BSL_120_lemmatized_for_research.csv`, `NGSL_12_stats.csv`, `NGSL_12_lemmatized_for_research.csv`
  (downloaded 2026-12-01; not stored in this repository).
- Licence: **Creative Commons Attribution-ShareAlike 4.0 International (CC BY-SA 4.0)**,
  https://creativecommons.org/licenses/by-sa/4.0/
- Used in: `web/src/data/vocabSources.ts`, `docs/vocab-audit/vocab_source_audit.csv` and the review files in `docs/vocab-audit/` (list
  membership and the ranks/SFI printed in the stats files). As adaptations, **these two files are
  shared under CC BY-SA 4.0**.

## Open English WordNet

- Source: Open English WordNet **2025 edition**, https://github.com/globalwordnet/english-wordnet
  (file `english-wordnet-2025.xml.gz`, downloaded 2026-12-01; not stored in this repository).
- Licence: **Creative Commons Attribution 4.0 International (CC BY 4.0)**; derived from Princeton
  WordNet under the WordNet License. Attribution: Princeton WordNet and the Open English WordNet team.
- Used in: the same two files, only to record whether a word and its part of speech are listed.
  No WordNet definitions are copied into the app.

## Wiktionary (checked, not redistributed)

- English Wiktionary, https://en.wiktionary.org/ , queried through the MediaWiki API on 2026-12-01 for 91 words.
- Only whether an English entry exists and its part-of-speech headings were recorded
  (`tools/vocab-audit/wiktionary_check.json`). No definitions or other text were copied.

## ETS documents (checked, not redistributed)

- *TOEIC® Listening and Reading Test Examinee Handbook* and *TOEIC® Listening and Reading Sample Test*,
  https://www.ets.org/pdfs/toeic/ (downloaded 2026-12-01). © ETS, all rights reserved.
- Only searched for whether a word form occurs in them (yes/no in the audit). No questions, passages,
  audio or other ETS text are copied into this repository. TOEIC is a registered trademark of ETS.
