import 'dart:math' as math;

import 'package:flutter/material.dart';
import 'package:flutter_riverpod/flutter_riverpod.dart';
import 'package:go_router/go_router.dart';

import '../../../app/theme/app_theme.dart';
import '../../../app/theme/app_typography.dart';
import '../../../core/utils/breakpoints.dart';
import '../../../core/widgets/state_views.dart';
import '../domain/exam_logic.dart';
import '../domain/models.dart';
import 'concepts_view.dart';
import 'exam_view.dart';
import 'mind_map_view.dart';
import 'study_providers.dart';

const List<String> _groupOrder = ['Semester', 'Compulsory', 'Elective V', 'Elective VI', 'Labs'];

const List<({String key, String label})> _tabs = [
  (key: 'map', label: 'Mind map'),
  (key: 'con', label: 'Concepts'),
  (key: 'in', label: 'In-Sem'),
  (key: 'end', label: 'End-Sem'),
];

String buildStudyLocation(
  String subjectId, {
  String tab = 'map',
  String? paper,
  int? marks,
  int? unit,
}) {
  final params = <String, String>{};
  if (tab != 'map') params['tab'] = tab;
  if (paper != null && paper.isNotEmpty) params['paper'] = paper;
  if (marks != null) params['marks'] = '$marks';
  if (unit != null) params['unit'] = '$unit';
  return Uri(path: '/subject/$subjectId', queryParameters: params.isEmpty ? null : params).toString();
}

class StudyShell extends ConsumerWidget {
  const StudyShell({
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

    return asyncData.when(
      loading: () => const Scaffold(body: LoadingStateView()),
      error: (err, _) => Scaffold(
        body: ErrorStateView(
          message: err.toString(),
          onRetry: () => ref.invalidate(studyDataProvider),
        ),
      ),
      data: (data) {
        final subject = data.subjectById(subjectId);
        final resolvedTab = subject.hasNotes ? tab : 'map';
        final width = MediaQuery.sizeOf(context).width;
        final isDesktop = width >= Breakpoints.desktopNav;

        final themeButton = IconButton(
          tooltip: 'Theme: ${themeMode.name}',
          onPressed: () => ref.read(themeModeProvider.notifier).cycle(),
          icon: Icon(
            switch (themeMode) {
              ThemeMode.system => Icons.brightness_auto,
              ThemeMode.light => Icons.light_mode,
              ThemeMode.dark => Icons.dark_mode,
            },
            color: p.ink,
          ),
        );

        final desktopNavList = _SubjectNavList(
          subjects: data.subjects,
          activeId: subject.id,
          onSelect: (id) => context.go(buildStudyLocation(id, tab: 'map')),
        );

        final content = _MainContent(
          data: data,
          subject: subject,
          resolvedTab: resolvedTab,
          paper: paper,
          marks: marks,
          unit: unit,
          isDesktop: isDesktop,
        );

        if (isDesktop) {
          return Scaffold(
            body: Row(
              children: [
                Container(
                  width: 248,
                  decoration: BoxDecoration(
                    color: p.bg,
                    border: Border(right: BorderSide(color: p.line)),
                  ),
                  child: SafeArea(
                    child: Column(
                      crossAxisAlignment: CrossAxisAlignment.stretch,
                      children: [
                        Padding(
                          padding: const EdgeInsets.fromLTRB(18, 18, 10, 12),
                          child: Row(
                            crossAxisAlignment: CrossAxisAlignment.start,
                            children: [
                              Expanded(
                                child: Column(
                                  crossAxisAlignment: CrossAxisAlignment.start,
                                  children: [
                                    Text(
                                      data.sourceMeta.title,
                                      style: AppTypography.display(20, weight: FontWeight.w800, color: p.ink, height: 1.08),
                                    ),
                                    const SizedBox(height: 4),
                                    Text(
                                      data.sourceMeta.subtitle,
                                      style: AppTypography.body(13, color: p.soft, height: 1.3),
                                    ),
                                  ],
                                ),
                              ),
                              themeButton,
                            ],
                          ),
                        ),
                        Divider(height: 1, color: p.line),
                        Expanded(child: desktopNavList),
                      ],
                    ),
                  ),
                ),
                Expanded(child: SafeArea(child: content)),
              ],
            ),
          );
        }

        return Scaffold(
          appBar: AppBar(
            title: Text(
              data.sourceMeta.title,
              style: AppTypography.display(20, weight: FontWeight.w800, color: p.ink),
            ),
            backgroundColor: p.bg,
            foregroundColor: p.ink,
            surfaceTintColor: Colors.transparent,
            actions: [themeButton],
          ),
          drawer: Drawer(
            backgroundColor: p.bg,
            child: SafeArea(
              child: Column(
                crossAxisAlignment: CrossAxisAlignment.stretch,
                children: [
                  Padding(
                    padding: const EdgeInsets.fromLTRB(18, 16, 18, 12),
                    child: Column(
                      crossAxisAlignment: CrossAxisAlignment.start,
                      children: [
                        Text(
                          data.sourceMeta.title,
                          style: AppTypography.display(22, weight: FontWeight.w800, color: p.ink),
                        ),
                        const SizedBox(height: 4),
                        Text(data.sourceMeta.subtitle, style: AppTypography.body(13, color: p.soft)),
                      ],
                    ),
                  ),
                  Divider(height: 1, color: p.line),
                  Expanded(
                    child: Builder(
                      builder: (drawerCtx) => _SubjectNavList(
                        subjects: data.subjects,
                        activeId: subject.id,
                        onSelect: (id) {
                          Scaffold.of(drawerCtx).closeDrawer();
                          context.go(buildStudyLocation(id, tab: 'map'));
                        },
                      ),
                    ),
                  ),
                ],
              ),
            ),
          ),
          body: content,
        );
      },
    );
  }
}

class _MainContent extends ConsumerWidget {
  const _MainContent({
    required this.data,
    required this.subject,
    required this.resolvedTab,
    required this.paper,
    required this.marks,
    required this.unit,
    required this.isDesktop,
  });

  final StudyGuideData data;
  final Subject subject;
  final String resolvedTab;
  final String? paper;
  final int? marks;
  final int? unit;
  final bool isDesktop;

  @override
  Widget build(BuildContext context, WidgetRef ref) {
    final p = context.palette;
    final expanded = ref.watch(expandedTopicsProvider);
    final allTopicKeys = [
      for (final u in subject.units)
        for (var ti = 0; ti < u.topics.length; ti++)
          if (u.topics[ti].leaves.isNotEmpty)
            ExpandedTopicsController.keyFor(subject.id, u.index, ti),
    ];
    final allOpen = allTopicKeys.isNotEmpty && allTopicKeys.every(expanded.contains);

    return LayoutBuilder(
      builder: (context, constraints) {
        final hPad = math.min(44.0, math.max(16.0, constraints.maxWidth * 0.03));
        return SingleChildScrollView(
          padding: EdgeInsets.symmetric(horizontal: hPad),
          child: Center(
            child: ConstrainedBox(
              constraints: const BoxConstraints(maxWidth: 1560),
              child: Column(
                crossAxisAlignment: CrossAxisAlignment.stretch,
                children: [
                  if (!isDesktop) ...[
                    const SizedBox(height: 8),
                    Text(data.sourceMeta.subtitle, style: AppTypography.body(14, color: p.soft)),
                    const SizedBox(height: 12),
                    _MobileSubjectPicker(
                      subjects: data.subjects,
                      activeId: subject.id,
                      onChanged: (id) => context.go(buildStudyLocation(id, tab: 'map')),
                    ),
                  ],
                  Container(
                    margin: const EdgeInsets.only(top: 22),
                    padding: const EdgeInsets.only(top: 16),
                    decoration: BoxDecoration(
                      border: Border(top: BorderSide(color: p.ink, width: 3)),
                    ),
                    child: Wrap(
                      spacing: 20,
                      runSpacing: 10,
                      alignment: WrapAlignment.spaceBetween,
                      crossAxisAlignment: WrapCrossAlignment.center,
                      children: [
                        ConstrainedBox(
                          constraints: const BoxConstraints(maxWidth: 920),
                          child: Column(
                            crossAxisAlignment: CrossAxisAlignment.start,
                            children: [
                              Text(
                                subject.fullTitle,
                                style: AppTypography.display(24, weight: FontWeight.w800, color: p.ink, height: 1.15),
                              ),
                              const SizedBox(height: 2),
                              Text(
                                subject.subtitle,
                                style: AppTypography.body(15, color: p.soft, height: 1.35),
                              ),
                            ],
                          ),
                        ),
                        if (resolvedTab == 'map' && allTopicKeys.isNotEmpty)
                          FilledButton(
                            onPressed: () => ref
                                .read(expandedTopicsProvider.notifier)
                                .setAll(allTopicKeys, expanded: !allOpen),
                            style: FilledButton.styleFrom(
                              backgroundColor: p.units[1],
                              foregroundColor: p.bg,
                              minimumSize: const Size(0, 44),
                              padding: const EdgeInsets.symmetric(horizontal: 18),
                              shape: const StadiumBorder(),
                            ),
                            child: Text(
                              allOpen ? 'Close all branches' : 'Open all branches',
                              style: AppTypography.body(15, weight: FontWeight.w600, color: p.bg),
                            ),
                          ),
                      ],
                    ),
                  ),
                  if (subject.hasNotes)
                    _ViewTabBar(
                      activeTab: resolvedTab,
                      onSelect: (nextTab) => context.go(buildStudyLocation(subject.id, tab: nextTab)),
                    ),
                  switch (resolvedTab) {
                    'con' => ConceptsView(subject: subject),
                    'in' => ExamView(
                        subject: subject,
                        meta: data.sourceMeta,
                        markBuckets: data.markBuckets,
                        examType: ExamType.inSem,
                        selectedPaper: paper,
                        selectedBucketId: marks,
                        selectedUnit: unit,
                        onFilterChanged: ({paper, marks, unit}) => context.go(
                          buildStudyLocation(subject.id, tab: 'in', paper: paper, marks: marks, unit: unit),
                        ),
                      ),
                    'end' => ExamView(
                        subject: subject,
                        meta: data.sourceMeta,
                        markBuckets: data.markBuckets,
                        examType: ExamType.endSem,
                        selectedPaper: paper,
                        selectedBucketId: marks,
                        selectedUnit: unit,
                        onFilterChanged: ({paper, marks, unit}) => context.go(
                          buildStudyLocation(subject.id, tab: 'end', paper: paper, marks: marks, unit: unit),
                        ),
                      ),
                    _ => MindMapView(subject: subject),
                  },
                ],
              ),
            ),
          ),
        );
      },
    );
  }
}

class _SubjectNavList extends StatelessWidget {
  const _SubjectNavList({
    required this.subjects,
    required this.activeId,
    required this.onSelect,
  });

  final List<Subject> subjects;
  final String activeId;
  final ValueChanged<String> onSelect;

  @override
  Widget build(BuildContext context) {
    final p = context.palette;
    return ListView(
      padding: const EdgeInsets.fromLTRB(12, 12, 12, 24),
      children: [
        for (final group in _groupOrder) ...[
          Padding(
            padding: const EdgeInsets.fromLTRB(8, 14, 8, 6),
            child: Text(
              group,
              style: AppTypography.display(13, weight: FontWeight.w500, color: p.soft),
            ),
          ),
          for (final s in subjects.where((item) => item.group == group))
            Padding(
              padding: const EdgeInsets.only(bottom: 4),
              child: Semantics(
                button: true,
                selected: s.id == activeId,
                child: Material(
                  color: s.id == activeId ? p.ink : Colors.transparent,
                  borderRadius: BorderRadius.circular(12),
                  child: InkWell(
                    onTap: () => onSelect(s.id),
                    borderRadius: BorderRadius.circular(12),
                    child: ConstrainedBox(
                      constraints: const BoxConstraints(minHeight: 44),
                      child: Padding(
                        padding: const EdgeInsets.symmetric(horizontal: 10, vertical: 8),
                        child: Align(
                          alignment: Alignment.centerLeft,
                          child: Text(
                            s.navLabel,
                            style: AppTypography.body(
                              14.5,
                              weight: s.id == activeId ? FontWeight.w600 : FontWeight.w500,
                              color: s.id == activeId ? p.bg : p.ink,
                              height: 1.25,
                            ),
                          ),
                        ),
                      ),
                    ),
                  ),
                ),
              ),
            ),
        ],
      ],
    );
  }
}

class _MobileSubjectPicker extends StatelessWidget {
  const _MobileSubjectPicker({
    required this.subjects,
    required this.activeId,
    required this.onChanged,
  });

  final List<Subject> subjects;
  final String activeId;
  final ValueChanged<String> onChanged;

  @override
  Widget build(BuildContext context) {
    final p = context.palette;
    return Semantics(
      label: 'Choose a subject',
      child: Container(
        constraints: const BoxConstraints(minHeight: 48),
        padding: const EdgeInsets.symmetric(horizontal: 14),
        decoration: BoxDecoration(
          color: p.bg,
          borderRadius: BorderRadius.circular(14),
          border: Border.all(color: p.ink, width: 2),
        ),
        child: DropdownButtonHideUnderline(
          child: DropdownButton<String>(
            value: activeId,
            isExpanded: true,
            dropdownColor: p.bg,
            iconEnabledColor: p.ink,
            borderRadius: BorderRadius.circular(14),
            items: [
              for (final group in _groupOrder)
                for (final s in subjects.where((item) => item.group == group))
                  DropdownMenuItem(
                    value: s.id,
                    child: Text(
                      '$group · ${s.navLabel}',
                      overflow: TextOverflow.ellipsis,
                      style: AppTypography.body(16, weight: FontWeight.w600, color: p.ink),
                    ),
                  ),
            ],
            onChanged: (id) {
              if (id != null) onChanged(id);
            },
          ),
        ),
      ),
    );
  }
}

class _ViewTabBar extends StatelessWidget {
  const _ViewTabBar({required this.activeTab, required this.onSelect});

  final String activeTab;
  final ValueChanged<String> onSelect;

  @override
  Widget build(BuildContext context) {
    final p = context.palette;
    return Container(
      margin: const EdgeInsets.only(top: 12),
      decoration: BoxDecoration(
        border: Border(bottom: BorderSide(color: p.line, width: 2)),
      ),
      child: SingleChildScrollView(
        scrollDirection: Axis.horizontal,
        child: Row(
          children: [
            for (var i = 0; i < _tabs.length; i++) ...[
              if (i > 0) const SizedBox(width: 24),
              Semantics(
                button: true,
                selected: _tabs[i].key == activeTab,
                child: InkWell(
                  onTap: () => onSelect(_tabs[i].key),
                  child: Container(
                    constraints: const BoxConstraints(minHeight: 46),
                    padding: const EdgeInsets.symmetric(horizontal: 2, vertical: 8),
                    decoration: BoxDecoration(
                      border: Border(
                        bottom: BorderSide(
                          color: _tabs[i].key == activeTab ? p.units[1] : Colors.transparent,
                          width: 4,
                        ),
                      ),
                    ),
                    child: Center(
                      child: Text(
                        _tabs[i].label,
                        style: AppTypography.display(
                          17,
                          weight: FontWeight.w700,
                          color: _tabs[i].key == activeTab ? p.ink : p.soft,
                        ),
                      ),
                    ),
                  ),
                ),
              ),
            ],
          ],
        ),
      ),
    );
  }
}
