import 'dart:math' as math;

import '../../../core/utils/roman.dart';
import 'models.dart';

enum ExamType {
  inSem('in'),
  endSem('end');

  const ExamType(this.tabKey);
  final String tabKey;
}

class ExamQuestionView {
  const ExamQuestionView({
    required this.question,
    required this.maxMarks,
    required this.displayUnit,
    required this.askedLabels,
  });

  final Question question;
  final int maxMarks;
  final int displayUnit;
  final List<String> askedLabels;
}

class QuestionGroup {
  const QuestionGroup({required this.label, required this.items});

  final String label;
  final List<ExamQuestionView> items;
}

/// Builds exam-scoped question views matching index.html's pick() semantics,
/// without the Math.max(...[]) => -Infinity bug on excluded questions.
List<ExamQuestionView> buildExamQuestions(Subject subject, ExamType type) {
  final endRefs = <int, List<String>>{};
  if (type == ExamType.endSem) {
    for (final paper in subject.endSemPapers) {
      for (final group in paper.groups) {
        for (final part in group.parts) {
          final label = 'End-Sem ${paper.id}: ${part.marks}';
          final list = endRefs.putIfAbsent(part.questionIndex, () => []);
          if (!list.contains(label)) list.add(label);
        }
      }
    }
  }

  final result = <ExamQuestionView>[];
  for (final q in subject.questions) {
    final asked = type == ExamType.inSem
        ? q.askedRaw.where((a) => a.startsWith('In')).toList(growable: false)
        : (endRefs[q.index] ?? const <String>[]);
    if (asked.isEmpty) continue;

    final marks = asked.map(_parseMarks).reduce(math.max);
    // Preserve index.html unit clamping for cross-exam items (ci q[4], rl q[8], rl q[12]).
    final clampedUnit = type == ExamType.inSem && q.unit > 2
        ? 1
        : (type == ExamType.endSem && q.unit < 3 ? 3 : q.unit);

    result.add(
      ExamQuestionView(
        question: q,
        maxMarks: marks,
        displayUnit: clampedUnit,
        askedLabels: asked,
      ),
    );
  }
  return result;
}

List<QuestionGroup> filterAndGroupQuestions(
  List<ExamQuestionView> all,
  List<MarkBucket> buckets, {
  required ExamType type,
  int? bucketId,
  int? unitFilter,
  String query = '',
}) {
  final normalized = query.trim().toLowerCase();
  final groups = <QuestionGroup>[];
  for (final bucket in buckets) {
    if (type == ExamType.endSem && bucketId != null && bucket.id != bucketId) {
      continue;
    }
    final items = all
        .where(
          (x) =>
              x.maxMarks >= bucket.min &&
              x.maxMarks <= bucket.max &&
              (unitFilter == null || x.displayUnit == unitFilter) &&
              (normalized.isEmpty || matchesQuestionQuery(x, normalized)),
        )
        .toList()
      ..sort((a, b) {
        final byFreq = b.askedLabels.length.compareTo(a.askedLabels.length);
        return byFreq != 0 ? byFreq : a.displayUnit.compareTo(b.displayUnit);
      });
    if (items.isNotEmpty) {
      groups.add(QuestionGroup(label: bucket.label, items: items));
    }
  }
  return groups;
}

bool matchesQuestionQuery(ExamQuestionView item, String normalizedQuery) {
  if (item.question.text.toLowerCase().contains(normalizedQuery)) return true;
  if (item.askedLabels.any((l) => l.toLowerCase().contains(normalizedQuery))) return true;
  for (final block in item.question.blocks) {
    if (_blockContains(block, normalizedQuery)) return true;
  }
  return false;
}

bool _spansContain(List<InlineSpanData> spans, String query) =>
    spans.any((s) => s.text.toLowerCase().contains(query));

bool _blockContains(ContentBlock block, String query) => switch (block) {
      ParagraphBlock(:final spans) || FormulaBlock(:final spans) => _spansContain(spans, query),
      ListBlock(:final items) => items.any((it) => _spansContain(it, query)),
      FlowBlock(:final steps) => steps.any((st) => _spansContain(st, query)),
      TableBlock(:final headers, :final rows) =>
        headers.any((c) => _spansContain(c, query)) ||
            rows.any((r) => r.any((c) => _spansContain(c, query))),
    };

String formatAskedCaption(
  ExamQuestionView item, {
  required String unitName,
  bool includeAsked = true,
}) {
  final prefix = 'Unit ${toRoman(item.displayUnit)}, $unitName.';
  if (!includeAsked) return prefix;

  final paperCount = item.askedLabels.map((s) => s.split(':').first).toSet().length;
  final head = paperCount > 1 ? 'Asked in $paperCount papers: ' : 'Asked: ';
  final details = item.askedLabels.map((s) => '${s.replaceAll(': ', ', ')} marks').join('; ');
  return '$prefix $head$details';
}

List<SyllabusUnit> availableUnitFilters(Subject subject, ExamType type) =>
    subject.units.where((u) => type == ExamType.inSem ? u.index <= 2 : u.index >= 3).toList();

String? endSemBannerWarning(Subject subject) {
  for (final p in subject.endSemPapers) {
    if (p.warning != null) return p.warning;
  }
  return null;
}

int _parseMarks(String askedLabel) {
  final parts = askedLabel.split(': ');
  if (parts.length < 2) return 0;
  return int.tryParse(parts.last.trim()) ?? 0;
}
