import 'package:flutter/material.dart';
import 'package:flutter_riverpod/flutter_riverpod.dart';
import 'package:go_router/go_router.dart';

import '../../core/widgets/state_views.dart';
import '../../features/study_guide/presentation/study_providers.dart';
import '../theme/app_theme.dart';

const Set<String> validTabs = {'map', 'con', 'in', 'end'};

GoRouter createAppRouter({String initialLocation = '/subject/ci'}) => GoRouter(
      initialLocation: initialLocation,
      redirect: (context, state) {
        final path = state.uri.path;
        if (path == '/' || path.isEmpty) {
          return '/subject/ci';
        }
        // Backward compatibility for legacy index.html hashes like #dc or #overview.
        final legacy = RegExp(r'^/([a-z]+)$').firstMatch(path);
        if (legacy != null) {
          return '/subject/${legacy.group(1)}';
        }
        return null;
      },
      routes: [
        GoRoute(
          path: '/subject/:id',
          builder: (context, state) {
            final id = state.pathParameters['id'] ?? 'ci';
            final rawTab = state.uri.queryParameters['tab'] ?? 'map';
            final tab = validTabs.contains(rawTab) ? rawTab : 'map';
            final paper = state.uri.queryParameters['paper'];
            final marks = int.tryParse(state.uri.queryParameters['marks'] ?? '');
            final unit = int.tryParse(state.uri.queryParameters['unit'] ?? '');
            return FoundationShell(
              subjectId: id,
              tab: tab,
              paper: paper,
              marks: marks,
              unit: unit,
            );
          },
        ),
      ],
      errorBuilder: (context, state) => Scaffold(
        body: ErrorStateView(
          message: 'Page not found: ${state.uri}',
          onRetry: () => context.go('/subject/ci'),
        ),
      ),
    );

/// Phase 3 runnable foundation shell; Phase 4 replaces the body with MindMap/Concepts/Exam views.
class FoundationShell extends ConsumerWidget {
  const FoundationShell({
    super.key,
    required this.subjectId,
    required this.tab,
    this.paper,
    this.marks,
    this.unit,
  });

  final String subjectId;
  final String tab;
  final String? paper;
  final int? marks;
  final int? unit;

  @override
  Widget build(BuildContext context, WidgetRef ref) {
    final asyncData = ref.watch(studyDataProvider);
    final themeMode = ref.watch(themeModeProvider);
    final p = context.palette;

    return Scaffold(
      appBar: AppBar(
        title: const Text('Semester VIII mind maps'),
        backgroundColor: p.bg,
        foregroundColor: p.ink,
        surfaceTintColor: Colors.transparent,
        actions: [
          IconButton(
            tooltip: 'Theme: ${themeMode.name}',
            onPressed: () => ref.read(themeModeProvider.notifier).cycle(),
            icon: Icon(
              switch (themeMode) {
                ThemeMode.system => Icons.brightness_auto,
                ThemeMode.light => Icons.light_mode,
                ThemeMode.dark => Icons.dark_mode,
              },
            ),
          ),
        ],
      ),
      body: asyncData.when(
        loading: () => const LoadingStateView(),
        error: (err, _) => ErrorStateView(
          message: err.toString(),
          onRetry: () => ref.invalidate(studyDataProvider),
        ),
        data: (data) {
          final subject = data.subjectById(subjectId);
          final resolvedTab = subject.hasNotes ? tab : 'map';
          return Padding(
            padding: const EdgeInsets.all(24),
            child: Column(
              crossAxisAlignment: CrossAxisAlignment.start,
              children: [
                Text(subject.fullTitle, style: Theme.of(context).textTheme.headlineMedium),
                const SizedBox(height: 6),
                Text(subject.subtitle, style: Theme.of(context).textTheme.bodySmall),
                const SizedBox(height: 16),
                Text(
                  'Foundation ready: ${data.subjects.length} subjects loaded offline '
                  '(active=${subject.id}, tab=$resolvedTab'
                  '${paper != null ? ', paper=$paper' : ''}'
                  '${marks != null ? ', marks=$marks' : ''}'
                  '${unit != null ? ', unit=$unit' : ''}).',
                  style: Theme.of(context).textTheme.bodyLarge,
                ),
              ],
            ),
          );
        },
      ),
    );
  }
}
