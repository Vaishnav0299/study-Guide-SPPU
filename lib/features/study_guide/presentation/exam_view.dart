import 'package:flutter/material.dart';

import '../../../app/theme/app_theme.dart';
import '../../../app/theme/app_typography.dart';
import '../../../core/utils/roman.dart';
import '../../../core/widgets/state_views.dart';
import '../domain/exam_logic.dart';
import '../domain/models.dart';
import 'question_card.dart';

class ExamView extends StatefulWidget {
  const ExamView({
    super.key,
    required this.subject,
    required this.meta,
    required this.markBuckets,
    required this.examType,
    required this.selectedPaper,
    required this.selectedBucketId,
    required this.selectedUnit,
    required this.onFilterChanged,
  });

  final Subject subject;
  final SourceMeta meta;
  final List<MarkBucket> markBuckets;
  final ExamType examType;
  final String? selectedPaper;
  final int? selectedBucketId;
  final int? selectedUnit;
  final void Function({String? paper, int? marks, int? unit}) onFilterChanged;

  @override
  State<ExamView> createState() => _ExamViewState();
}

class _ExamViewState extends State<ExamView> {
  final Set<String> _openCards = {};
  final TextEditingController _searchCtrl = TextEditingController();
  String _query = '';

  @override
  void dispose() {
    _searchCtrl.dispose();
    super.dispose();
  }

  @override
  void didUpdateWidget(covariant ExamView oldWidget) {
    super.didUpdateWidget(oldWidget);
    if (oldWidget.subject.id != widget.subject.id ||
        oldWidget.examType != widget.examType ||
        oldWidget.selectedPaper != widget.selectedPaper) {
      _openCards.clear();
      if (oldWidget.subject.id != widget.subject.id || oldWidget.examType != widget.examType) {
        _searchCtrl.clear();
        _query = '';
      }
    }
  }

  void _toggleCard(String cardKey) {
    setState(() {
      if (!_openCards.remove(cardKey)) _openCards.add(cardKey);
    });
  }

  void _toggleAll(List<String> visibleKeys) {
    setState(() {
      final allOpen = visibleKeys.isNotEmpty && visibleKeys.every(_openCards.contains);
      if (allOpen) {
        _openCards.removeAll(visibleKeys);
      } else {
        _openCards.addAll(visibleKeys);
      }
    });
  }

  String _unitName(int unitIndex) {
    for (final u in widget.subject.units) {
      if (u.index == unitIndex) return u.name;
    }
    return '';
  }

  @override
  Widget build(BuildContext context) {
    final p = context.palette;
    final isInSem = widget.examType == ExamType.inSem;
    final papers = isInSem ? widget.subject.inSemPapers : widget.subject.endSemPapers;
    final validPaper = papers.any((e) => e.id == widget.selectedPaper) ? widget.selectedPaper : null;
    final allViews = buildExamQuestions(widget.subject, widget.examType);
    final unitOptions = availableUnitFilters(widget.subject, widget.examType);
    final effectiveUnit =
        unitOptions.any((u) => u.index == widget.selectedUnit) ? widget.selectedUnit : null;
    final bannerWarning = isInSem ? null : endSemBannerWarning(widget.subject);

    final activePaper = validPaper == null ? null : papers.firstWhere((e) => e.id == validPaper);
    final grouped = activePaper == null
        ? filterAndGroupQuestions(
            allViews,
            widget.markBuckets,
            type: widget.examType,
            bucketId: widget.selectedBucketId,
            unitFilter: effectiveUnit,
            query: _query,
          )
        : const <QuestionGroup>[];

    final visibleKeys = <String>[
      if (activePaper != null)
        for (final g in activePaper.groups)
          for (var j = 0; j < g.parts.length; j++) 'paper:${activePaper.id}:q${g.questionNo}:p$j'
      else
        for (final grp in grouped)
          for (final item in grp.items) 'marks:${widget.examType.tabKey}:q${item.question.index}',
    ];
    final allOpen = visibleKeys.isNotEmpty && visibleKeys.every(_openCards.contains);

    final patternLead = isInSem
        ? 'In-Sem, 30 marks, 1 hour.'
        : 'End-Sem, 70 marks, 2½ hours.';
    final patternBody = isInSem
        ? ' Units I and II. Answer Q1 or Q2, and Q3 or Q4, 15 marks each.'
        : ' Units III to VI. Answer one question from each of four pairs, 17 or 18 marks each.'
            '${bannerWarning != null ? ' $bannerWarning' : ''}';
    final coverage = isInSem
        ? (papers.length > 1 ? 'papers of 2024 and 2025' : 'paper of 2024')
        : 'papers of May 2024, May 2025 and October 2025';

    return Padding(
      padding: const EdgeInsets.fromLTRB(0, 22, 0, 70),
      child: Column(
        crossAxisAlignment: CrossAxisAlignment.stretch,
        children: [
          LayoutBuilder(
            builder: (context, constraints) {
              final twoCol = constraints.maxWidth >= 660;
              final left = Text.rich(
                TextSpan(
                  style: AppTypography.body(15, color: p.ink, height: 1.4),
                  children: [
                    TextSpan(text: patternLead, style: const TextStyle(fontWeight: FontWeight.w700)),
                    TextSpan(text: patternBody),
                  ],
                ),
              );
              final right = Text(
                'Questions come from the ${isInSem ? 'In-Sem' : 'End-Sem'} $coverage, '
                'with wording condensed. ${widget.meta.disclaimer}',
                style: AppTypography.body(15, color: p.soft, height: 1.4),
              );
              return twoCol
                  ? Row(
                      crossAxisAlignment: CrossAxisAlignment.start,
                      children: [
                        Expanded(child: left),
                        const SizedBox(width: 36),
                        Expanded(child: right),
                      ],
                    )
                  : Column(
                      crossAxisAlignment: CrossAxisAlignment.start,
                      children: [left, const SizedBox(height: 12), right],
                    );
            },
          ),
          const SizedBox(height: 18),
          Wrap(
            spacing: 8,
            runSpacing: 8,
            crossAxisAlignment: WrapCrossAlignment.center,
            children: [
              if (isInSem) ...[
                _PillToggle(
                  label: 'By marks',
                  selected: validPaper == null,
                  onTap: () => widget.onFilterChanged(unit: effectiveUnit),
                ),
                for (final paper in papers)
                  _PillToggle(
                    label: '${paper.id} paper',
                    selected: validPaper == paper.id,
                    onTap: () => widget.onFilterChanged(paper: paper.id),
                  ),
              ] else ...[
                _FilterSelect<String?>(
                  label: 'Paper',
                  value: validPaper,
                  items: [
                    const DropdownMenuItem(value: null, child: Text('All papers, by marks')),
                    for (final paper in papers)
                      DropdownMenuItem(value: paper.id, child: Text('${paper.id} paper')),
                  ],
                  onChanged: (v) => widget.onFilterChanged(
                    paper: v,
                    marks: v == null ? widget.selectedBucketId : null,
                    unit: v == null ? effectiveUnit : null,
                  ),
                ),
                if (validPaper == null) ...[
                  _PillToggle(
                    label: 'All marks',
                    selected: widget.selectedBucketId == null,
                    onTap: () => widget.onFilterChanged(unit: effectiveUnit),
                  ),
                  _PillToggle(
                    label: '8 and above',
                    selected: widget.selectedBucketId == 1,
                    onTap: () => widget.onFilterChanged(marks: 1, unit: effectiveUnit),
                  ),
                  _PillToggle(
                    label: '6 to 7',
                    selected: widget.selectedBucketId == 2,
                    onTap: () => widget.onFilterChanged(marks: 2, unit: effectiveUnit),
                  ),
                  _PillToggle(
                    label: 'Up to 5',
                    selected: widget.selectedBucketId == 3,
                    onTap: () => widget.onFilterChanged(marks: 3, unit: effectiveUnit),
                  ),
                ],
              ],
              if (validPaper == null)
                _FilterSelect<int?>(
                  label: 'Unit',
                  value: effectiveUnit,
                  items: [
                    const DropdownMenuItem(value: null, child: Text('All units')),
                    for (final u in unitOptions)
                      DropdownMenuItem(value: u.index, child: Text('Unit ${toRoman(u.index)}')),
                  ],
                  onChanged: (u) => widget.onFilterChanged(
                    marks: widget.selectedBucketId,
                    unit: u,
                  ),
                ),
              _PillToggle(
                label: allOpen ? 'Close all answers' : 'Open all answers',
                selected: false,
                onTap: visibleKeys.isEmpty ? null : () => _toggleAll(visibleKeys),
              ),
            ],
          ),
          if (validPaper == null) ...[
            const SizedBox(height: 12),
            ConstrainedBox(
              constraints: const BoxConstraints(maxWidth: 420),
              child: TextField(
                controller: _searchCtrl,
                onChanged: (value) => setState(() => _query = value),
                style: AppTypography.body(15, color: p.ink),
                decoration: InputDecoration(
                  hintText: 'Search questions or answers',
                  hintStyle: AppTypography.body(15, color: p.soft),
                  prefixIcon: Icon(Icons.search, color: p.soft),
                  suffixIcon: _query.isEmpty
                      ? null
                      : IconButton(
                          tooltip: 'Clear search',
                          onPressed: () {
                            _searchCtrl.clear();
                            setState(() => _query = '');
                          },
                          icon: Icon(Icons.close, color: p.soft),
                        ),
                  isDense: true,
                  contentPadding: const EdgeInsets.symmetric(horizontal: 14, vertical: 12),
                  enabledBorder: OutlineInputBorder(
                    borderRadius: BorderRadius.circular(22),
                    borderSide: BorderSide(color: p.line, width: 2),
                  ),
                  focusedBorder: OutlineInputBorder(
                    borderRadius: BorderRadius.circular(22),
                    borderSide: BorderSide(color: p.units[1], width: 2),
                  ),
                ),
              ),
            ),
          ],
          const SizedBox(height: 12),
          if (activePaper != null) ...[
            for (var i = 0; i < activePaper.groups.length; i++) ...[
              if (i.isEven)
                Padding(
                  padding: const EdgeInsets.fromLTRB(0, 26, 0, 6),
                  child: Text(
                    'Answer Q${i + 1} or Q${i + 2}, ${activePaper.groups[i].totalMarks} marks',
                    style: AppTypography.display(24, weight: FontWeight.w800, color: p.ink, height: 1.15),
                  ),
                )
              else
                Padding(
                  padding: const EdgeInsets.fromLTRB(0, 14, 0, 4),
                  child: Text('or', style: AppTypography.body(16, weight: FontWeight.w600, color: p.soft)),
                ),
              Padding(
                padding: const EdgeInsets.only(bottom: 6),
                child: Text(
                  'Q${activePaper.groups[i].questionNo}',
                  style: AppTypography.body(16, weight: FontWeight.w700, color: p.ink),
                ),
              ),
              for (var j = 0; j < activePaper.groups[i].parts.length; j++)
                Builder(
                  builder: (context) {
                    final part = activePaper.groups[i].parts[j];
                    final view = allViews.firstWhere(
                      (x) => x.question.index == part.questionIndex,
                      orElse: () => ExamQuestionView(
                        question: widget.subject.questions[part.questionIndex],
                        maxMarks: part.marks,
                        displayUnit: widget.subject.questions[part.questionIndex].unit,
                        askedLabels: const [],
                      ),
                    );
                    final cardKey = 'paper:${activePaper.id}:q${activePaper.groups[i].questionNo}:p$j';
                    return QuestionCard(
                      marks: part.marks,
                      unitIndex: view.displayUnit,
                      partLabel: String.fromCharCode(97 + j),
                      title: view.question.text,
                      caption: formatAskedCaption(
                        view,
                        unitName: _unitName(view.displayUnit),
                        includeAsked: false,
                      ),
                      blocks: view.question.blocks,
                      isExpanded: _openCards.contains(cardKey),
                      onToggle: () => _toggleCard(cardKey),
                    );
                  },
                ),
            ],
          ] else if (grouped.isEmpty) ...[
            EmptyStateView(
              message: _query.trim().isNotEmpty
                  ? 'No questions match "${_query.trim()}". Clear search or adjust filters.'
                  : 'No questions of this size in this unit in these papers. Choose another unit or mark range.',
            ),
          ] else ...[
            for (final grp in grouped) ...[
              Padding(
                padding: const EdgeInsets.fromLTRB(0, 26, 0, 6),
                child: Text(
                  grp.label,
                  style: AppTypography.display(24, weight: FontWeight.w800, color: p.ink, height: 1.15),
                ),
              ),
              for (final item in grp.items)
                Builder(
                  builder: (context) {
                    final cardKey = 'marks:${widget.examType.tabKey}:q${item.question.index}';
                    return QuestionCard(
                      marks: item.maxMarks,
                      unitIndex: item.displayUnit,
                      title: item.question.text,
                      caption: formatAskedCaption(
                        item,
                        unitName: _unitName(item.displayUnit),
                      ),
                      blocks: item.question.blocks,
                      isExpanded: _openCards.contains(cardKey),
                      onToggle: () => _toggleCard(cardKey),
                    );
                  },
                ),
            ],
          ],
        ],
      ),
    );
  }
}

class _PillToggle extends StatelessWidget {
  const _PillToggle({required this.label, required this.selected, required this.onTap});

  final String label;
  final bool selected;
  final VoidCallback? onTap;

  @override
  Widget build(BuildContext context) {
    final p = context.palette;
    return Semantics(
      button: true,
      selected: selected,
      child: Material(
        color: selected ? p.ink : p.bg,
        shape: StadiumBorder(
          side: BorderSide(color: selected ? p.ink : p.line, width: 2),
        ),
        child: InkWell(
          onTap: onTap,
          customBorder: const StadiumBorder(),
          child: ConstrainedBox(
            constraints: const BoxConstraints(minHeight: 44),
            child: Padding(
              padding: const EdgeInsets.symmetric(horizontal: 15, vertical: 6),
              child: Center(
                widthFactor: 1,
                child: Text(
                  label,
                  style: AppTypography.body(
                    15,
                    weight: FontWeight.w500,
                    color: selected ? p.bg : p.ink,
                  ),
                ),
              ),
            ),
          ),
        ),
      ),
    );
  }
}

class _FilterSelect<T> extends StatelessWidget {
  const _FilterSelect({
    required this.label,
    required this.value,
    required this.items,
    required this.onChanged,
  });

  final String label;
  final T value;
  final List<DropdownMenuItem<T>> items;
  final ValueChanged<T?> onChanged;

  @override
  Widget build(BuildContext context) {
    final p = context.palette;
    return Semantics(
      label: label,
      child: Container(
        constraints: const BoxConstraints(minHeight: 44),
        padding: const EdgeInsets.symmetric(horizontal: 14),
        decoration: BoxDecoration(
          color: p.bg,
          borderRadius: BorderRadius.circular(22),
          border: Border.all(color: p.line, width: 2),
        ),
        child: DropdownButtonHideUnderline(
          child: DropdownButton<T>(
            value: value,
            items: items,
            onChanged: onChanged,
            dropdownColor: p.bg,
            style: AppTypography.body(15, weight: FontWeight.w500, color: p.ink),
            iconEnabledColor: p.ink,
            borderRadius: BorderRadius.circular(14),
          ),
        ),
      ),
    );
  }
}
