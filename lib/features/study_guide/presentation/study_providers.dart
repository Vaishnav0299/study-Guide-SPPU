import 'package:flutter/material.dart';
import 'package:flutter_riverpod/flutter_riverpod.dart';

import '../data/study_repository.dart';
import '../domain/models.dart';

final studyRepositoryProvider = Provider<StudyRepository>((ref) => StudyRepository());

final studyDataProvider = FutureProvider<StudyGuideData>(
  (ref) => ref.watch(studyRepositoryProvider).load(),
);

class ThemeModeController extends Notifier<ThemeMode> {
  @override
  ThemeMode build() => ThemeMode.system;

  void cycle() {
    state = switch (state) {
      ThemeMode.system => ThemeMode.light,
      ThemeMode.light => ThemeMode.dark,
      ThemeMode.dark => ThemeMode.system,
    };
  }
}

final themeModeProvider = NotifierProvider<ThemeModeController, ThemeMode>(
  ThemeModeController.new,
);

/// Tracks expanded mind-map topics keyed by '$subjectId:$unitIndex:$topicIndex'.
class ExpandedTopicsController extends Notifier<Set<String>> {
  @override
  Set<String> build() => const {};

  static String keyFor(String subjectId, int unitIndex, int topicIndex) =>
      '$subjectId:$unitIndex:$topicIndex';

  void toggle(String key) {
    final next = {...state};
    if (!next.remove(key)) next.add(key);
    state = next;
  }

  void setAll(Iterable<String> keys, {required bool expanded}) {
    final next = {...state};
    if (expanded) {
      next.addAll(keys);
    } else {
      next.removeAll(keys);
    }
    state = next;
  }
}

final expandedTopicsProvider = NotifierProvider<ExpandedTopicsController, Set<String>>(
  ExpandedTopicsController.new,
);
