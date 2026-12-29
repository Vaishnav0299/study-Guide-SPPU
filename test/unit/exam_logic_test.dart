import 'dart:convert';
import 'dart:io';

import 'package:flutter_test/flutter_test.dart';
import 'package:study_guide_sppu/features/study_guide/domain/exam_logic.dart';
import 'package:study_guide_sppu/features/study_guide/domain/models.dart';

void main() {
  final raw = File('assets/data/study_data.json').readAsStringSync();
  final data = StudyGuideData.fromJson(jsonDecode(raw) as Map<String, dynamic>);

  test('buildExamQuestions matches index.html counts without -Infinity', () {
    final expected = {
      'ci': (13, 32),
      'dc': (19, 37),
      'bda': (11, 34),
      'dl': (14, 25),
      'bi': (12, 49),
      'rl': (15, 35),
    };
    for (final entry in expected.entries) {
      final s = data.subjectById(entry.key);
      final inQ = buildExamQuestions(s, ExamType.inSem);
      final endQ = buildExamQuestions(s, ExamType.endSem);
      expect(inQ.length, entry.value.$1, reason: '${entry.key} inSem');
      expect(endQ.length, entry.value.$2, reason: '${entry.key} endSem');
      expect(inQ.every((q) => q.maxMarks > 0), isTrue);
      expect(endQ.every((q) => q.maxMarks > 0), isTrue);
    }
  });

  test('Preserves cross-exam unit clamping for ci q[4] and rl q[8]/q[12]', () {
    final ciIn = buildExamQuestions(data.subjectById('ci'), ExamType.inSem);
    expect(ciIn.firstWhere((x) => x.question.index == 4).displayUnit, 1);

    final rlEnd = buildExamQuestions(data.subjectById('rl'), ExamType.endSem);
    expect(rlEnd.firstWhere((x) => x.question.index == 8).displayUnit, 3);
    expect(rlEnd.firstWhere((x) => x.question.index == 12).displayUnit, 3);
  });

  test('filterAndGroupQuestions filters by mark bucket and unit, sorted by freq then unit', () {
    final ci = data.subjectById('ci');
    final endQ = buildExamQuestions(ci, ExamType.endSem);
    final filtered = filterAndGroupQuestions(
      endQ,
      data.markBuckets,
      type: ExamType.endSem,
      bucketId: 1,
      unitFilter: 5,
    );
    expect(filtered.length, 1);
    expect(filtered.first.label, '8 marks and above');
    expect(filtered.first.items.every((x) => x.displayUnit == 5 && x.maxMarks >= 8), isTrue);
    final freqs = filtered.first.items.map((x) => x.askedLabels.length).toList();
    for (var i = 1; i < freqs.length; i++) {
      expect(freqs[i - 1] >= freqs[i], isTrue);
    }
  });

  test('endSemBannerWarning surfaces dc May 2025 mixed-unit warning only for dc', () {
    expect(endSemBannerWarning(data.subjectById('dc')), contains('mixed units'));
    expect(endSemBannerWarning(data.subjectById('ci')), isNull);
  });

  test('formatAskedCaption formats single and multiple papers', () {
    final ciIn = buildExamQuestions(data.subjectById('ci'), ExamType.inSem);
    final multi = ciIn.firstWhere((x) => x.askedLabels.length > 1);
    expect(formatAskedCaption(multi, unitName: 'Unit One'), contains('Asked in'));

    final single = ciIn.firstWhere((x) => x.askedLabels.length == 1);
    expect(formatAskedCaption(single, unitName: 'Unit One'), contains('Asked: '));
    expect(formatAskedCaption(single, unitName: 'Unit One', includeAsked: false), 'Unit ${single.displayUnit == 1 ? 'I' : 'II'}, Unit One.');
  });

  test('filterAndGroupQuestions supports case-insensitive search across question and answer blocks', () {
    final ci = data.subjectById('ci');
    final endQ = buildExamQuestions(ci, ExamType.endSem);
    final romanized = filterAndGroupQuestions(
      endQ,
      data.markBuckets,
      type: ExamType.endSem,
      query: 'mujhe sangeet',
    );
    expect(romanized.expand((g) => g.items).map((x) => x.question.index), contains(30));

    final none = filterAndGroupQuestions(
      endQ,
      data.markBuckets,
      type: ExamType.endSem,
      query: 'zzz_no_such_term_xyz',
    );
    expect(none, isEmpty);
  });
}
