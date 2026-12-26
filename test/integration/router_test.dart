import 'dart:convert';
import 'dart:io';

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
    final router = createAppRouter(initialLocation: location);
    addTearDown(router.dispose);
    await tester.pumpWidget(
      ProviderScope(
        overrides: [
          studyDataProvider.overrideWith((ref) async => studyData),
        ],
        child: StudyGuideApp(router: router),
      ),
    );
    await tester.pumpAndSettle();
  }

  testWidgets('Root / redirects to default subject ci', (tester) async {
    await pumpApp(tester, '/');
    expect(find.text('Computational Intelligence'), findsOneWidget);
    expect(find.textContaining('active=ci, tab=map'), findsOneWidget);
  });

  testWidgets('Legacy #dc route redirects to /subject/dc with query params', (tester) async {
    await pumpApp(tester, '/dc');
    expect(find.text('Distributed Computing'), findsOneWidget);
    expect(find.textContaining('active=dc, tab=map'), findsOneWidget);
  });

  testWidgets('Query parameters pass through', (tester) async {
    await pumpApp(tester, '/subject/rl?tab=end&paper=Oct%202025&marks=1&unit=5');
    expect(find.text('Reinforcement Learning'), findsOneWidget);
    expect(find.textContaining('active=rl, tab=end, paper=Oct 2025, marks=1, unit=5'), findsOneWidget);
  });

  testWidgets('Unknown subject falls back to ci', (tester) async {
    await pumpApp(tester, '/subject/nope');
    expect(find.text('Computational Intelligence'), findsOneWidget);
  });

  testWidgets('Subject without notes forces tab=map', (tester) async {
    await pumpApp(tester, '/subject/overview?tab=end');
    expect(find.text('Semester VIII'), findsOneWidget);
    expect(find.textContaining('active=overview, tab=map'), findsOneWidget);
  });
}
