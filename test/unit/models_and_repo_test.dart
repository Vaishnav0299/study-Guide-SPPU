import 'dart:convert';
import 'dart:io';

import 'package:flutter/services.dart';
import 'package:flutter_test/flutter_test.dart';
import 'package:study_guide_sppu/core/errors/app_failure.dart';
import 'package:study_guide_sppu/core/utils/roman.dart';
import 'package:study_guide_sppu/features/study_guide/data/study_repository.dart';
import 'package:study_guide_sppu/features/study_guide/domain/models.dart';

class _FakeAssetBundle extends CachingAssetBundle {
  _FakeAssetBundle(this.content);
  final String content;

  @override
  Future<ByteData> load(String key) async => ByteData(0);

  @override
  Future<String> loadString(String key, {bool cache = true}) async => content;
}

void main() {
  test('toRoman converts units 1..6 and falls back outside range', () {
    expect([1, 2, 3, 4, 5, 6].map(toRoman), ['I', 'II', 'III', 'IV', 'V', 'VI']);
    expect(toRoman(7), '7');
  });

  test('StudyRepository parses the extracted study_data.json with expected counts', () async {
    final jsonText = await File('assets/data/study_data.json').readAsString();
    final repo = StudyRepository(bundle: _FakeAssetBundle(jsonText));
    final data = await repo.load();

    expect(data.schemaVersion, 1);
    expect(data.subjects.length, 12);
    expect(data.subjects.fold(0, (a, s) => a + s.units.length), 72);
    expect(
      data.subjects.fold(0, (a, s) => a + s.units.fold(0, (b, u) => b + u.topics.length)),
      338,
    );
    expect(
      data.subjects.fold(
        0,
        (a, s) => a + s.units.fold(0, (b, u) => b + u.topics.fold(0, (c, t) => c + t.leaves.length)),
      ),
      1020,
    );
    expect(data.subjects.fold(0, (a, s) => a + s.concepts.length), 36);
    expect(data.subjects.fold(0, (a, s) => a + s.questions.length), 293);
    expect(data.subjects.fold(0, (a, s) => a + s.inSemPapers.length), 10);
    expect(data.subjects.fold(0, (a, s) => a + s.endSemPapers.length), 18);

    expect(data.subjectById('unknown').id, 'ci');
    expect(data.subjectById('overview').hasNotes, isFalse);
    expect(data.subjectById('ci').hasNotes, isTrue);
    expect(
      data.subjectById('dc').endSemPapers.firstWhere((p) => p.id == 'May 2025').warning,
      isNotNull,
    );
  });

  test('StudyRepository wraps bad schemaVersion and malformed JSON in AppFailure', () async {
    final badVersionRepo = StudyRepository(
      bundle: _FakeAssetBundle(jsonEncode({'schemaVersion': 99})),
    );
    await expectLater(badVersionRepo.load(), throwsA(isA<AppFailure>()));

    final badJsonRepo = StudyRepository(bundle: _FakeAssetBundle('{broken'));
    await expectLater(badJsonRepo.load(), throwsA(isA<AppFailure>()));
  });

  test('ContentBlock rejects unknown type', () {
    expect(() => ContentBlock.fromJson({'type': 'video'}), throwsFormatException);
  });
}
