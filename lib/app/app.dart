import 'package:flutter/material.dart';
import 'package:flutter_riverpod/flutter_riverpod.dart';
import 'package:go_router/go_router.dart';

import '../features/study_guide/presentation/study_providers.dart';
import 'router/app_router.dart';
import 'theme/app_theme.dart';

class StudyGuideApp extends ConsumerStatefulWidget {
  const StudyGuideApp({super.key, this.router});

  final GoRouter? router;

  @override
  ConsumerState<StudyGuideApp> createState() => _StudyGuideAppState();
}

class _StudyGuideAppState extends ConsumerState<StudyGuideApp> {
  late final GoRouter _router = widget.router ?? createAppRouter();

  @override
  void dispose() {
    if (widget.router == null) {
      _router.dispose();
    }
    super.dispose();
  }

  @override
  Widget build(BuildContext context) {
    final themeMode = ref.watch(themeModeProvider);
    return MaterialApp.router(
      title: 'Semester VIII mind maps',
      debugShowCheckedModeBanner: false,
      theme: AppTheme.light(),
      darkTheme: AppTheme.dark(),
      themeMode: themeMode,
      routerConfig: _router,
    );
  }
}
