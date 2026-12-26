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

  Future<void> pumpApp(WidgetTester tester, String location) async {
    tester.view.physicalSize = const Size(1440, 900);
    tester.view.devicePixelRatio = 1.0;
    addTearDown(tester.view.reset);

    final router = createAppRouter(initialLocation: location);
    addTearDown(router.dispose);
    await tester.pumpWidget(
      ProviderScope(
        overrides: [studyDataProvider.overrideWith((ref) async => studyData)],
        child: StudyGuideApp(router: router),
      ),
    );
    await tester.pumpAndSettle();
  }

  testWidgets('Root / redirects to default subject ci', (tester) async {
    await pumpApp(tester, '/');
    expect(find.text('417530. In-Sem 30, End-Sem 70, 3 credits'), findsOneWidget);
    expect(find.text('Mind map'), findsOneWidget);
    expect(find.text('Concepts'), findsOneWidget);
  });

  testWidgets('Legacy #dc route redirects to /subject/dc', (tester) async {
    await pumpApp(tester, '/dc');
    expect(find.text('417531. In-Sem 30, End-Sem 70, 3 credits'), findsOneWidget);
  });

  testWidgets('Deep link query params open End-Sem filtered view', (tester) async {
    await pumpApp(tester, '/subject/rl?tab=end&marks=1&unit=5');
    expect(find.text('417533(D). In-Sem 30, End-Sem 70, 3 credits'), findsOneWidget);
    expect(find.text('8 marks and above'), findsOneWidget);
  });

  testWidgets('Deep link to empty filter shows empty state message', (tester) async {
    await pumpApp(tester, '/subject/dl?tab=end&marks=3&unit=4');
    expect(find.textContaining('No questions of this size in this unit'), findsOneWidget);
  });

  testWidgets('Unknown subject falls back to ci', (tester) async {
    await pumpApp(tester, '/subject/nope');
    expect(find.text('417530. In-Sem 30, End-Sem 70, 3 credits'), findsOneWidget);
  });

  testWidgets('Subject without notes forces mind map and hides tabs', (tester) async {
    await pumpApp(tester, '/subject/overview?tab=end');
    expect(find.text('20 credits, 700 marks. Course structure at a glance'), findsOneWidget);
    expect(find.text('End-Sem'), findsNothing);
  });
}
