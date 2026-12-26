import 'package:flutter/material.dart';
import 'package:go_router/go_router.dart';

import '../../core/widgets/state_views.dart';
import '../../features/study_guide/presentation/study_shell.dart';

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
            return StudyShell(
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
