import 'dart:convert';
import 'dart:io';

import 'package:flutter/material.dart';
import 'package:flutter_riverpod/flutter_riverpod.dart';
import 'package:flutter_test/flutter_test.dart';
import 'package:study_guide_sppu/app/app.dart';
import 'package:study_guide_sppu/app/router/app_router.dart';
import 'package:study_guide_sppu/features/study_guide/domain/models.dart';
import 'package:study_guide_sppu/features/study_guide/presentation/study_providers.dart';

void main() {
  final raw = File('assets/data/study_data.json').readAsStringSync();
  final studyData = StudyGuideData.fromJson(jsonDecode(raw) as Map<String, dynamic>);

  Future<void> pumpAt(
    WidgetTester tester,
    String location, {
    Size size = const Size(1440, 900),
  }) async {
    tester.view.physicalSize = size;
    tester.view.devicePixelRatio = 1.0;
    addTearDown(tester.view.reset);

    final router = createAppRouter(initialLocation: location);
    addTearDown(router.dispose);
    await tester.pumpWidget(
      ProviderScope(
        key: ValueKey(location),
        overrides: [studyDataProvider.overrideWith((ref) async => studyData)],
        child: StudyGuideApp(router: router),
      ),
    );
    await tester.pumpAndSettle();
  }

  testWidgets('MindMap toggles branches and Open/Close all without overflow across breakpoints', (tester) async {
    for (final width in [390.0, 640.0, 768.0, 1024.0, 1120.0, 1440.0]) {
      await pumpAt(tester, '/subject/ci', size: Size(width, 900));
      expect(tester.takeException(), isNull, reason: 'Collapsed overflow at width=$width');
      expect(find.text('Open all branches'), findsOneWidget);

      await tester.tap(find.text('Open all branches'));
      await tester.pumpAndSettle();
      expect(tester.takeException(), isNull, reason: 'Expanded overflow at width=$width');
      expect(find.text('Close all branches'), findsOneWidget);
      if (width == 1440.0) {
        expect(find.text('Intelligent waste classification system'), findsOneWidget);
      }

      await tester.tap(find.text('Close all branches'));
      await tester.pumpAndSettle();
      expect(find.text('Open all branches'), findsOneWidget);
    }
  });

  testWidgets('Concepts and Exam views render without overflow on mobile and tablet', (tester) async {
    final checks = {
      '/subject/ci?tab=con': 'I. Introduction to CI',
      '/subject/dc?tab=end': 'Open all answers',
      '/subject/dc?tab=end&paper=May%202025': 'Answer Q1 or Q2, 18 marks',
    };
    for (final entry in checks.entries) {
      for (final size in [const Size(390, 844), const Size(768, 1024)]) {
        await pumpAt(tester, entry.key, size: size);
        expect(find.text(entry.value), findsOneWidget, reason: 'Missing content at ${entry.key}');
        expect(tester.takeException(), isNull, reason: 'Overflow at ${entry.key} size=$size');
      }
    }
  });

  testWidgets('Concepts tab displays all 6 units', (tester) async {
    await pumpAt(tester, '/subject/ci?tab=con');
    expect(find.text('I. Introduction to CI'), findsOneWidget);
    expect(find.text('II. Fuzzy Logic'), findsOneWidget);
    expect(find.text('III. Evolutionary Computing'), findsOneWidget);
    expect(find.text('IV. Genetic Algorithm'), findsOneWidget);
    expect(find.text('V. CI and NLP'), findsOneWidget);
    expect(find.text('VI. Artificial Immune Systems'), findsOneWidget);
    expect(find.textContaining('Computational Intelligence (CI) builds systems'), findsOneWidget);
  });

  testWidgets('ci End-Sem Unit V renders Romanized translation example', (tester) async {
    await pumpAt(tester, '/subject/ci?tab=end&unit=5');
    final qText = studyData.subjectById('ci').questions[30].text;
    final finder = find.text(qText);
    await tester.ensureVisible(finder);
    await tester.pumpAndSettle();
    await tester.tap(finder);
    await tester.pumpAndSettle();
    expect(find.textContaining('Mujhe sangeet pasand hai'), findsOneWidget);
  });

  testWidgets('dc End-Sem shows May 2025 mixed-unit warning and toggles answers', (tester) async {
    await pumpAt(tester, '/subject/dc?tab=end');
    expect(find.textContaining('mixed units across its last two pairs'), findsOneWidget);
    expect(find.text('Open all answers'), findsOneWidget);

    await tester.tap(find.text('Open all answers'));
    await tester.pumpAndSettle();
    expect(find.text('Close all answers'), findsOneWidget);
  });

  testWidgets('ci May 2024 End-Sem Q4 duplicate q[23] toggles independently', (tester) async {
    await pumpAt(tester, '/subject/ci?tab=end&paper=May%202024');
    expect(find.text('Answer Q3 or Q4, 17 marks'), findsOneWidget);
    final dupQuestion = studyData.subjectById('ci').questions[23].text;
    expect(find.text('a) $dupQuestion'), findsOneWidget);
    expect(find.text('b) $dupQuestion'), findsOneWidget);

    final target = find.text('a) $dupQuestion');
    await tester.ensureVisible(target);
    await tester.pumpAndSettle();
    await tester.tap(target);
    await tester.pumpAndSettle();
    expect(find.text('−'), findsOneWidget);
  });

  testWidgets('Theme button defaults to dark and cycles dark -> light -> system', (tester) async {
    await pumpAt(tester, '/subject/ci');
    expect(find.byTooltip('Theme: dark'), findsOneWidget);
    await tester.tap(find.byTooltip('Theme: dark'));
    await tester.pumpAndSettle();
    expect(find.byTooltip('Theme: light'), findsOneWidget);
    await tester.tap(find.byTooltip('Theme: light'));
    await tester.pumpAndSettle();
    expect(find.byTooltip('Theme: system'), findsOneWidget);
  });

  testWidgets('Subject without notes hides tabs and keeps labs credit note', (tester) async {
    await pumpAt(tester, '/subject/labs');
    expect(find.text('Mind map'), findsNothing);
    expect(find.text('Concepts'), findsNothing);
    expect(find.text('In-Sem'), findsNothing);
    expect(find.text('End-Sem'), findsNothing);
    expect(find.text('Computer Laboratories III and IV'), findsWidgets);
  });

  testWidgets('ExamView search filters questions and clears cleanly', (tester) async {
    await pumpAt(tester, '/subject/ci?tab=end');
    await tester.enterText(find.byType(TextField), 'Seq2Seq');
    await tester.pumpAndSettle();
    expect(find.textContaining('Seq2Seq'), findsWidgets);

    await tester.enterText(find.byType(TextField), 'zzz_no_match');
    await tester.pumpAndSettle();
    expect(find.textContaining('No questions match "zzz_no_match"'), findsOneWidget);

    await tester.tap(find.byTooltip('Clear search'));
    await tester.pumpAndSettle();
    expect(find.textContaining('No questions match'), findsNothing);
  });
}
