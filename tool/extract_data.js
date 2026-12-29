'use strict';

// Deterministic extractor: reads the 8 untouched root files and emits assets/data/study_data.json.
// Usage: node tool/extract_data.js [--check]
const assert = require('assert');
const fs = require('fs');
const path = require('path');
const vm = require('vm');

const ROOT = path.resolve(__dirname, '..');
const OUT_FILE = path.join(ROOT, 'assets', 'data', 'study_data.json');
const NOTE_IDS = ['ci', 'dc', 'bda', 'dl', 'bi', 'rl'];
const CHECK_ONLY = process.argv.includes('--check');

function loadSourceData() {
  const ctx = { window: {} };
  vm.createContext(ctx);

  for (const id of NOTE_IDS) {
    const file = path.join(ROOT, `${id}.js`);
    vm.runInContext(fs.readFileSync(file, 'utf8'), ctx, { filename: `${id}.js` });
  }

  const html = fs.readFileSync(path.join(ROOT, 'index.html'), 'utf8');
  const scriptMatches = [...html.matchAll(/<script(?:\s+src="[^"]+")?>([\s\S]*?)<\/script>/gi)];
  const inline = scriptMatches[scriptMatches.length - 1][1];

  const mStart = inline.indexOf('const M=[');
  const mEnd = inline.indexOf('const $=i=>');
  const gStart = inline.indexOf('const G=[');
  const gEnd = inline.indexOf('// In-Sem papers:');
  const pStart = inline.indexOf('const P={');
  const pEnd = inline.indexOf('window.PAPERS={P,E};') + 'window.PAPERS={P,E};'.length;

  assert(mStart >= 0 && mEnd > mStart, 'Could not locate M in index.html');
  assert(gStart >= 0 && gEnd > gStart, 'Could not locate G in index.html');
  assert(pStart >= 0 && pEnd > pStart, 'Could not locate P/E in index.html');

  const dataScript = [
    inline.slice(mStart, mEnd),
    inline.slice(gStart, gEnd),
    inline.slice(pStart, pEnd),
    'window.__OUT = { M, G, P: window.PAPERS.P, E: window.PAPERS.E };',
  ].join('\n');

  vm.runInContext(dataScript, ctx, { filename: 'index.html' });
  return ctx.window.__OUT && { ...ctx.window.__OUT, NOTES: ctx.window.NOTES };
}

// Transliterate the two Devanagari NLP examples so the Flutter bundle needs no Devanagari font.
const DEVANAGARI_REPLACEMENTS = [
  ['मुझे संगीत पसंद है', 'Mujhe sangeet pasand hai'],
  ['आप कैसे हैं?', 'Aap kaise hain?'],
];

function stripDevanagari(text) {
  let out = text;
  for (const [src, dst] of DEVANAGARI_REPLACEMENTS) {
    out = out.replaceAll(src, dst);
  }
  return out;
}

function parseInline(text) {
  if (!text) return [];
  const clean = stripDevanagari(text);
  const spans = [];
  const re = /\*\*(.+?)\*\*/g;
  let last = 0;
  let m;
  while ((m = re.exec(clean)) !== null) {
    if (m.index > last) spans.push({ text: clean.slice(last, m.index), bold: false });
    spans.push({ text: m[1], bold: true });
    last = m.index + m[0].length;
  }
  if (last < clean.length) spans.push({ text: clean.slice(last), bold: false });
  return spans;
}

function parseBlocks(lines) {
  const blocks = [];
  let kind = '';
  let buf = [];

  const flush = () => {
    if (!buf.length) return;
    if (kind === '-') {
      blocks.push({ type: 'list', items: buf.map(parseInline) });
    } else if (kind === '|') {
      const [header, ...rows] = buf.map((row) => row.split(' | ').map(parseInline));
      blocks.push({ type: 'table', headers: header, rows });
    } else if (kind === '>') {
      for (const line of buf) {
        blocks.push({ type: 'flow', steps: line.split(' > ').map(parseInline) });
      }
    } else if (kind === '=') {
      for (const line of buf) {
        blocks.push({ type: 'formula', spans: parseInline(line) });
      }
    }
    buf = [];
  };

  for (const line of lines) {
    const c = line[1] === ' ' && '-|>='.includes(line[0]) ? line[0] : '';
    if (c !== kind) {
      flush();
      kind = c;
    }
    if (c) buf.push(line.slice(2));
    else blocks.push({ type: 'paragraph', spans: parseInline(line) });
  }
  flush();
  return blocks;
}

function parseSyllabus(dsl) {
  const units = [];
  for (const rawLine of dsl.trim().split(/\r?\n/)) {
    if (rawLine.startsWith('#')) {
      const [name, meta, outcome] = rawLine.slice(2).split(' | ');
      units.push({
        index: units.length + 1,
        name,
        meta,
        outcome: outcome || null,
        topics: [],
      });
    } else {
      const [title, leavesRaw] = rawLine.split(' :: ');
      units.at(-1).topics.push({
        title,
        leaves: leavesRaw ? leavesRaw.split('; ') : [],
      });
    }
  }
  return units;
}

function parseNotes(raw) {
  const concepts = [];
  const questions = [];
  let cur = null;

  for (const line of raw.trim().split(/\r?\n/)) {
    if (line.startsWith('@ ')) {
      cur = { type: 'c', unit: +line.slice(2), lines: [] };
      concepts.push(cur);
    } else if (line.startsWith('? ')) {
      const [marks, unit, asked, ...titleParts] = line.slice(2).split(' | ');
      cur = {
        type: 'q',
        index: questions.length,
        marks: +marks,
        unit: +unit,
        askedRaw: asked.trim() ? asked.split(', ').map((s) => s.trim()) : [],
        text: titleParts.join(' | '),
        lines: [],
      };
      questions.push(cur);
    } else if (line) {
      assert(cur, `Note line before @ or ?: ${line}`);
      cur.lines.push(line);
    }
  }

  return {
    concepts: concepts.map(({ unit, lines }) => ({ unit, blocks: parseBlocks(lines) })),
    questions: questions.map(({ index, marks, unit, askedRaw, text, lines }) => ({
      index,
      marks,
      unit,
      askedRaw,
      text,
      blocks: parseBlocks(lines),
    })),
  };
}

function parsePapers(paperMap, { sortDescYears = false, warningsById = {} } = {}) {
  if (!paperMap) return [];
  const keys = sortDescYears ? Object.keys(paperMap).sort().reverse() : Object.keys(paperMap);
  return keys.map((id) => ({
    id,
    warning: warningsById[id] || null,
    groups: paperMap[id].split('/').map((groupStr, i) => ({
      questionNo: i + 1,
      parts: groupStr.split(' ').map((part) => {
        const [qIdx, marks] = part.split(':');
        return { questionIndex: +qIdx, marks: +marks };
      }),
    })),
  }));
}

function checkNoUnparsedBold(spans, where) {
  for (const span of spans) {
    assert(!span.text.includes('**'), `Unparsed '**' in ${where}: ${span.text}`);
  }
}

function validateAndCollectWarnings(data) {
  const warnings = [];
  const expectedQ = { ci: 44, dc: 56, bda: 45, dl: 39, bi: 61, rl: 48 };

  assert.strictEqual(data.subjects.length, 12, 'Expected 12 subjects');

  let totalUnits = 0;
  let totalTopics = 0;
  let totalLeaves = 0;
  let totalConcepts = 0;
  let totalQuestions = 0;
  let totalInSem = 0;
  let totalEndSem = 0;
  let emptyAskedCount = 0;

  for (const s of data.subjects) {
    assert.strictEqual(s.units.length, 6, `${s.id}: expected 6 units`);
    totalUnits += s.units.length;
    for (const u of s.units) {
      totalTopics += u.topics.length;
      for (const t of u.topics) totalLeaves += t.leaves.length;
    }

    const hasNotes = NOTE_IDS.includes(s.id);
    if (!hasNotes) {
      assert.strictEqual(s.concepts.length, 0, `${s.id}: unexpected concepts`);
      assert.strictEqual(s.questions.length, 0, `${s.id}: unexpected questions`);
      continue;
    }

    assert.strictEqual(s.concepts.length, 6, `${s.id}: expected 6 concepts`);
    assert.strictEqual(s.questions.length, expectedQ[s.id], `${s.id}: question count mismatch`);
    totalConcepts += s.concepts.length;
    totalQuestions += s.questions.length;
    totalInSem += s.inSemPapers.length;
    totalEndSem += s.endSemPapers.length;

    const validateBlocks = (blocks, where) => {
      for (const b of blocks) {
        if (b.type === 'paragraph' || b.type === 'formula') checkNoUnparsedBold(b.spans, where);
        else if (b.type === 'list') b.items.forEach((it) => checkNoUnparsedBold(it, where));
        else if (b.type === 'flow') b.steps.forEach((st) => checkNoUnparsedBold(st, where));
        else if (b.type === 'table') {
          b.headers.forEach((cell) => checkNoUnparsedBold(cell, where));
          b.rows.forEach((row) => row.forEach((cell) => checkNoUnparsedBold(cell, where)));
        } else {
          assert.fail(`Unknown block type ${b.type} in ${where}`);
        }
      }
    };

    s.concepts.forEach((c) => validateBlocks(c.blocks, `${s.id} concept u${c.unit}`));

    const inSemRefs = new Set();
    const endSemRefs = new Set();

    const checkPapers = (papers, label, validSums, refSet) => {
      const seenSpecs = new Map();
      for (const p of papers) {
        const specSig = JSON.stringify(p.groups);
        if (seenSpecs.has(specSig)) {
          warnings.push(`${s.id} ${label} '${p.id}' duplicates '${seenSpecs.get(specSig)}'`);
        }
        seenSpecs.set(specSig, p.id);

        for (const g of p.groups) {
          const sum = g.parts.reduce((acc, part) => acc + part.marks, 0);
          assert(validSums.includes(sum), `${s.id} ${label} '${p.id}' Q${g.questionNo} sum=${sum}`);
          const usedInGroup = new Set();
          for (const part of g.parts) {
            assert(
              Number.isInteger(part.questionIndex) &&
                part.questionIndex >= 0 &&
                part.questionIndex < s.questions.length,
              `${s.id} ${label} '${p.id}' Q${g.questionNo} invalid questionIndex=${part.questionIndex}`
            );
            if (usedInGroup.has(part.questionIndex)) {
              warnings.push(`${s.id} ${label} '${p.id}' Q${g.questionNo} repeats q[${part.questionIndex}]`);
            }
            usedInGroup.add(part.questionIndex);
            refSet.add(part.questionIndex);
          }
        }
      }
    };

    checkPapers(s.inSemPapers, 'In-Sem', [15], inSemRefs);
    checkPapers(s.endSemPapers, 'End-Sem', [17, 18], endSemRefs);

    for (const q of s.questions) {
      validateBlocks(q.blocks, `${s.id} q[${q.index}]`);
      if (q.askedRaw.length === 0) {
        emptyAskedCount++;
        assert(endSemRefs.has(q.index), `${s.id} q[${q.index}] has empty askedRaw and is not in End-Sem`);
      }
      const hasInTag = q.askedRaw.some((a) => a.startsWith('In'));
      const hasEndTag = q.askedRaw.some((a) => a.startsWith('End'));
      if (hasInTag && q.unit > 2) {
        warnings.push(`${s.id} q[${q.index}] In-Sem tagged Unit ${q.unit} (clamped to 1 by exam logic)`);
      }
      if ((hasEndTag || endSemRefs.has(q.index)) && q.unit < 3) {
        warnings.push(`${s.id} q[${q.index}] End-Sem ref with Unit ${q.unit} (clamped to 3 by exam logic)`);
      }
      if (!hasEndTag && endSemRefs.has(q.index) && q.askedRaw.length > 0) {
        warnings.push(`${s.id} q[${q.index}] referenced in End-Sem but tagged only: ${q.askedRaw.join(', ')}`);
      }
    }
  }

  assert.strictEqual(totalUnits, 72, `Expected 72 units, got ${totalUnits}`);
  assert.strictEqual(totalTopics, 338, `Expected 338 topics, got ${totalTopics}`);
  assert.strictEqual(totalLeaves, 1020, `Expected 1020 leaves, got ${totalLeaves}`);
  assert.strictEqual(totalConcepts, 36, `Expected 36 concepts, got ${totalConcepts}`);
  assert.strictEqual(totalQuestions, 293, `Expected 293 questions, got ${totalQuestions}`);
  assert.strictEqual(totalInSem, 10, `Expected 10 In-Sem papers, got ${totalInSem}`);
  assert.strictEqual(totalEndSem, 18, `Expected 18 End-Sem paper entries, got ${totalEndSem}`);

  if (emptyAskedCount > 0) {
    warnings.push(`${emptyAskedCount} questions have empty askedRaw (End-Sem membership derived from endSemPapers)`);
  }

  const serialized = JSON.stringify(data);
  assert(!/[\u0900-\u097F]/.test(serialized), 'Unexpected Devanagari text remained in study_data.json');
  assert(serialized.includes('Mujhe sangeet pasand hai'), 'Missing Romanized sample from ci.js');
  assert(serialized.includes('Aap kaise hain?'), 'Missing Romanized sample from dl.js');
  assert(serialized.includes('MITRE ATT&CK'), 'Missing raw ampersand sample from dc.js');
  assert(serialized.includes('<- median'), 'Missing raw angle-bracket R sample from bda.js');

  return warnings;
}

function build() {
  const { M, G, P, E, NOTES } = loadSourceData();
  const data = {
    schemaVersion: 1,
    sourceMeta: {
      title: 'Semester VIII mind maps',
      subtitle: 'SPPU BE Artificial Intelligence and Data Science, 2020 course',
      disclaimer:
        'Model answers written by Claude, not an official SPPU marking scheme. Question wording is condensed.',
      defaultSubjectId: 'ci',
    },
    markBuckets: G.map(([min, max, label], i) => ({ id: i + 1, min, max, label })),
    subjects: M.map(([id, navLabel, group, fullTitle, subtitle, dsl]) => {
      const parsed = NOTES[id] ? parseNotes(NOTES[id]) : { concepts: [], questions: [] };
      const endWarnings =
        id === 'dc'
          ? {
              'May 2025':
                'The May 2025 paper mixed units across its last two pairs, so do not skip any unit.',
            }
          : {};
      return {
        id,
        navLabel,
        group: group || 'Semester',
        fullTitle,
        subtitle,
        units: parseSyllabus(dsl),
        concepts: parsed.concepts,
        questions: parsed.questions,
        inSemPapers: parsePapers(P[id], { sortDescYears: true }),
        endSemPapers: parsePapers(E[id], { warningsById: endWarnings }),
      };
    }),
  };

  const warnings = validateAndCollectWarnings(data);
  const output = JSON.stringify(data) + '\n';

  if (CHECK_ONLY) {
    assert(fs.existsSync(OUT_FILE), `Missing ${OUT_FILE}; run without --check first`);
    const existing = fs.readFileSync(OUT_FILE, 'utf8');
    assert.strictEqual(existing, output, 'assets/data/study_data.json is out of date');
    console.log('CHECK PASSED: assets/data/study_data.json matches source files.');
  } else {
    fs.mkdirSync(path.dirname(OUT_FILE), { recursive: true });
    fs.writeFileSync(OUT_FILE, output, 'utf8');
    console.log(`WROTE ${path.relative(ROOT, OUT_FILE)} (${Buffer.byteLength(output, 'utf8')} bytes)`);
  }

  console.log('Validated: 12 subjects, 72 units, 338 topics, 1020 leaves, 36 concepts, 293 questions, 10 In-Sem, 18 End-Sem.');
  console.log(`Preserved anomalies / warnings (${warnings.length}):`);
  for (const w of warnings) console.log(`  - ${w}`);
}

build();
