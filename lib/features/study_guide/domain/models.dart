/// Immutable domain models mirroring assets/data/study_data.json (schemaVersion 1).
class StudyGuideData {
  const StudyGuideData({
    required this.schemaVersion,
    required this.sourceMeta,
    required this.markBuckets,
    required this.subjects,
  });

  final int schemaVersion;
  final SourceMeta sourceMeta;
  final List<MarkBucket> markBuckets;
  final List<Subject> subjects;

  factory StudyGuideData.fromJson(Map<String, dynamic> json) {
    final version = json['schemaVersion'] as int?;
    if (version != 1) {
      throw FormatException('Unsupported schemaVersion: $version');
    }
    return StudyGuideData(
      schemaVersion: version!,
      sourceMeta: SourceMeta.fromJson(json['sourceMeta'] as Map<String, dynamic>),
      markBuckets: (json['markBuckets'] as List<dynamic>)
          .map((e) => MarkBucket.fromJson(e as Map<String, dynamic>))
          .toList(growable: false),
      subjects: (json['subjects'] as List<dynamic>)
          .map((e) => Subject.fromJson(e as Map<String, dynamic>))
          .toList(growable: false),
    );
  }

  Subject subjectById(String id) {
    for (final s in subjects) {
      if (s.id == id) return s;
    }
    for (final s in subjects) {
      if (s.id == sourceMeta.defaultSubjectId) return s;
    }
    return subjects.first;
  }
}

class SourceMeta {
  const SourceMeta({
    required this.title,
    required this.subtitle,
    required this.disclaimer,
    required this.defaultSubjectId,
  });

  final String title;
  final String subtitle;
  final String disclaimer;
  final String defaultSubjectId;

  factory SourceMeta.fromJson(Map<String, dynamic> json) => SourceMeta(
        title: json['title'] as String,
        subtitle: json['subtitle'] as String,
        disclaimer: json['disclaimer'] as String,
        defaultSubjectId: json['defaultSubjectId'] as String,
      );
}

class MarkBucket {
  const MarkBucket({
    required this.id,
    required this.min,
    required this.max,
    required this.label,
  });

  final int id;
  final int min;
  final int max;
  final String label;

  factory MarkBucket.fromJson(Map<String, dynamic> json) => MarkBucket(
        id: json['id'] as int,
        min: json['min'] as int,
        max: json['max'] as int,
        label: json['label'] as String,
      );
}

class Subject {
  const Subject({
    required this.id,
    required this.navLabel,
    required this.group,
    required this.fullTitle,
    required this.subtitle,
    required this.units,
    required this.concepts,
    required this.questions,
    required this.inSemPapers,
    required this.endSemPapers,
  });

  final String id;
  final String navLabel;
  final String group;
  final String fullTitle;
  final String subtitle;
  final List<SyllabusUnit> units;
  final List<ConceptSection> concepts;
  final List<Question> questions;
  final List<ExamPaper> inSemPapers;
  final List<ExamPaper> endSemPapers;

  bool get hasNotes => concepts.isNotEmpty || questions.isNotEmpty;

  factory Subject.fromJson(Map<String, dynamic> json) => Subject(
        id: json['id'] as String,
        navLabel: json['navLabel'] as String,
        group: json['group'] as String,
        fullTitle: json['fullTitle'] as String,
        subtitle: json['subtitle'] as String,
        units: (json['units'] as List<dynamic>)
            .map((e) => SyllabusUnit.fromJson(e as Map<String, dynamic>))
            .toList(growable: false),
        concepts: (json['concepts'] as List<dynamic>)
            .map((e) => ConceptSection.fromJson(e as Map<String, dynamic>))
            .toList(growable: false),
        questions: (json['questions'] as List<dynamic>)
            .map((e) => Question.fromJson(e as Map<String, dynamic>))
            .toList(growable: false),
        inSemPapers: (json['inSemPapers'] as List<dynamic>)
            .map((e) => ExamPaper.fromJson(e as Map<String, dynamic>))
            .toList(growable: false),
        endSemPapers: (json['endSemPapers'] as List<dynamic>)
            .map((e) => ExamPaper.fromJson(e as Map<String, dynamic>))
            .toList(growable: false),
      );
}

class SyllabusUnit {
  const SyllabusUnit({
    required this.index,
    required this.name,
    required this.meta,
    required this.outcome,
    required this.topics,
  });

  final int index;
  final String name;
  final String meta;
  final String? outcome;
  final List<Topic> topics;

  bool get isTheory => outcome != null;

  factory SyllabusUnit.fromJson(Map<String, dynamic> json) => SyllabusUnit(
        index: json['index'] as int,
        name: json['name'] as String,
        meta: json['meta'] as String,
        outcome: json['outcome'] as String?,
        topics: (json['topics'] as List<dynamic>)
            .map((e) => Topic.fromJson(e as Map<String, dynamic>))
            .toList(growable: false),
      );
}

class Topic {
  const Topic({required this.title, required this.leaves});

  final String title;
  final List<String> leaves;

  factory Topic.fromJson(Map<String, dynamic> json) => Topic(
        title: json['title'] as String,
        leaves: (json['leaves'] as List<dynamic>).cast<String>().toList(growable: false),
      );
}

class ConceptSection {
  const ConceptSection({required this.unit, required this.blocks});

  final int unit;
  final List<ContentBlock> blocks;

  factory ConceptSection.fromJson(Map<String, dynamic> json) => ConceptSection(
        unit: json['unit'] as int,
        blocks: (json['blocks'] as List<dynamic>)
            .map((e) => ContentBlock.fromJson(e as Map<String, dynamic>))
            .toList(growable: false),
      );
}

class Question {
  const Question({
    required this.index,
    required this.marks,
    required this.unit,
    required this.askedRaw,
    required this.text,
    required this.blocks,
  });

  final int index;
  final int marks;
  final int unit;
  final List<String> askedRaw;
  final String text;
  final List<ContentBlock> blocks;

  factory Question.fromJson(Map<String, dynamic> json) => Question(
        index: json['index'] as int,
        marks: json['marks'] as int,
        unit: json['unit'] as int,
        askedRaw: (json['askedRaw'] as List<dynamic>).cast<String>().toList(growable: false),
        text: json['text'] as String,
        blocks: (json['blocks'] as List<dynamic>)
            .map((e) => ContentBlock.fromJson(e as Map<String, dynamic>))
            .toList(growable: false),
      );
}

class ExamPaper {
  const ExamPaper({
    required this.id,
    required this.warning,
    required this.groups,
  });

  final String id;
  final String? warning;
  final List<PaperGroup> groups;

  factory ExamPaper.fromJson(Map<String, dynamic> json) => ExamPaper(
        id: json['id'] as String,
        warning: json['warning'] as String?,
        groups: (json['groups'] as List<dynamic>)
            .map((e) => PaperGroup.fromJson(e as Map<String, dynamic>))
            .toList(growable: false),
      );
}

class PaperGroup {
  const PaperGroup({required this.questionNo, required this.parts});

  final int questionNo;
  final List<PaperPart> parts;

  int get totalMarks => parts.fold(0, (sum, p) => sum + p.marks);

  factory PaperGroup.fromJson(Map<String, dynamic> json) => PaperGroup(
        questionNo: json['questionNo'] as int,
        parts: (json['parts'] as List<dynamic>)
            .map((e) => PaperPart.fromJson(e as Map<String, dynamic>))
            .toList(growable: false),
      );
}

class PaperPart {
  const PaperPart({required this.questionIndex, required this.marks});

  final int questionIndex;
  final int marks;

  factory PaperPart.fromJson(Map<String, dynamic> json) => PaperPart(
        questionIndex: json['questionIndex'] as int,
        marks: json['marks'] as int,
      );
}

class InlineSpanData {
  const InlineSpanData({required this.text, required this.bold});

  final String text;
  final bool bold;

  factory InlineSpanData.fromJson(Map<String, dynamic> json) => InlineSpanData(
        text: json['text'] as String,
        bold: json['bold'] as bool,
      );
}

sealed class ContentBlock {
  const ContentBlock();

  factory ContentBlock.fromJson(Map<String, dynamic> json) {
    final type = json['type'] as String;
    return switch (type) {
      'paragraph' => ParagraphBlock(_parseSpans(json['spans'])),
      'formula' => FormulaBlock(_parseSpans(json['spans'])),
      'list' => ListBlock(
          (json['items'] as List<dynamic>).map(_parseSpans).toList(growable: false),
        ),
      'flow' => FlowBlock(
          (json['steps'] as List<dynamic>).map(_parseSpans).toList(growable: false),
        ),
      'table' => TableBlock(
          headers: (json['headers'] as List<dynamic>).map(_parseSpans).toList(growable: false),
          rows: (json['rows'] as List<dynamic>)
              .map(
                (row) => (row as List<dynamic>).map(_parseSpans).toList(growable: false),
              )
              .toList(growable: false),
        ),
      _ => throw FormatException('Unknown ContentBlock type: $type'),
    };
  }
}

List<InlineSpanData> _parseSpans(dynamic raw) => (raw as List<dynamic>)
    .map((e) => InlineSpanData.fromJson(e as Map<String, dynamic>))
    .toList(growable: false);

final class ParagraphBlock extends ContentBlock {
  const ParagraphBlock(this.spans);
  final List<InlineSpanData> spans;
}

final class FormulaBlock extends ContentBlock {
  const FormulaBlock(this.spans);
  final List<InlineSpanData> spans;
}

final class ListBlock extends ContentBlock {
  const ListBlock(this.items);
  final List<List<InlineSpanData>> items;
}

final class FlowBlock extends ContentBlock {
  const FlowBlock(this.steps);
  final List<List<InlineSpanData>> steps;
}

final class TableBlock extends ContentBlock {
  const TableBlock({required this.headers, required this.rows});
  final List<List<InlineSpanData>> headers;
  final List<List<List<InlineSpanData>>> rows;
}
