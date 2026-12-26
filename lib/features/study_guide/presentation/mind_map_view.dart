import 'dart:math' as math;

import 'package:flutter/material.dart';
import 'package:flutter_riverpod/flutter_riverpod.dart';

import '../../../app/theme/app_theme.dart';
import '../../../app/theme/app_typography.dart';
import '../../../core/utils/breakpoints.dart';
import '../../../core/utils/roman.dart';
import '../domain/models.dart';
import 'study_providers.dart';

enum _MapMode { two, one, tall }

class MindMapView extends ConsumerStatefulWidget {
  const MindMapView({super.key, required this.subject});

  final Subject subject;

  @override
  ConsumerState<MindMapView> createState() => _MindMapViewState();
}

class _MindMapViewState extends ConsumerState<MindMapView> {
  final _stackKey = GlobalKey();
  final _rootKey = GlobalKey();
  final Map<String, GlobalKey> _keys = {};
  final ValueNotifier<List<_LinkSegment>> _links = ValueNotifier(const []);
  bool _measureScheduled = false;

  GlobalKey _keyFor(String id) => _keys.putIfAbsent(id, GlobalKey.new);

  @override
  void didUpdateWidget(covariant MindMapView oldWidget) {
    super.didUpdateWidget(oldWidget);
    if (oldWidget.subject.id != widget.subject.id) {
      _keys.clear();
      _links.value = const [];
    }
    _scheduleMeasure();
  }

  @override
  void dispose() {
    _links.dispose();
    super.dispose();
  }

  void _scheduleMeasure() {
    if (_measureScheduled) return;
    _measureScheduled = true;
    WidgetsBinding.instance.addPostFrameCallback((_) {
      _measureScheduled = false;
      if (!mounted) return;
      _measure();
    });
  }

  Rect? _rectOf(GlobalKey key, RenderBox origin) {
    final ctx = key.currentContext;
    if (ctx == null) return null;
    final box = ctx.findRenderObject();
    if (box is! RenderBox || !box.hasSize || !box.attached) return null;
    final topLeft = box.localToGlobal(Offset.zero, ancestor: origin);
    return topLeft & box.size;
  }

  _MapMode _lastMode = _MapMode.two;

  void _measure() {
    final stackCtx = _stackKey.currentContext;
    if (stackCtx == null) return;
    final origin = stackCtx.findRenderObject();
    if (origin is! RenderBox || !origin.hasSize || !origin.attached) return;

    final rootRect = _rectOf(_rootKey, origin);
    if (rootRect == null) return;

    final p = context.palette;
    final expanded = ref.read(expandedTopicsProvider);
    final units = widget.subject.units;
    final half = (units.length / 2).ceil();
    final mode = _lastMode;
    final next = <_LinkSegment>[];

    for (var ui = 0; ui < units.length; ui++) {
      final unit = units[ui];
      final unitRect = _rectOf(_keyFor('u:${unit.index}'), origin);
      if (unitRect == null) continue;
      final color = p.unitColor(unit.index);
      final isLeft = mode == _MapMode.two && ui >= half;
      final down = mode == _MapMode.tall;

      next.add(
        _LinkSegment(
          from: rootRect,
          to: unitRect,
          color: color,
          strokeWidth: 6,
          left: isLeft,
          down: mode != _MapMode.two,
        ),
      );

      for (var ti = 0; ti < unit.topics.length; ti++) {
        final topic = unit.topics[ti];
        final tKey = ExpandedTopicsController.keyFor(widget.subject.id, unit.index, ti);
        final topicRect = _rectOf(_keyFor('t:${unit.index}:$ti'), origin);
        if (topicRect == null) continue;

        next.add(
          _LinkSegment(
            from: unitRect,
            to: topicRect,
            color: color,
            strokeWidth: 3.5,
            left: isLeft,
            down: down,
          ),
        );

        if (topic.leaves.isNotEmpty && expanded.contains(tKey)) {
          for (var li = 0; li < topic.leaves.length; li++) {
            final leafRect = _rectOf(_keyFor('l:${unit.index}:$ti:$li'), origin);
            if (leafRect == null) continue;
            next.add(
              _LinkSegment(
                from: topicRect,
                to: leafRect,
                color: color,
                strokeWidth: 2,
                left: isLeft,
                down: down,
              ),
            );
          }
        }
      }
    }

    if (!_sameLinks(_links.value, next)) {
      _links.value = next;
    }
  }

  static bool _sameLinks(List<_LinkSegment> a, List<_LinkSegment> b) {
    if (a.length != b.length) return false;
    for (var i = 0; i < a.length; i++) {
      if (!a[i].approxEquals(b[i])) return false;
    }
    return true;
  }

  @override
  Widget build(BuildContext context) {
    final expanded = ref.watch(expandedTopicsProvider);
    final units = widget.subject.units;
    final half = (units.length / 2).ceil();
    final rightUnits = units.sublist(0, half);
    final leftUnits = units.sublist(half);

    return LayoutBuilder(
      builder: (context, constraints) {
        final w = constraints.maxWidth;
        final mode = w >= Breakpoints.mindMapTwo
            ? _MapMode.two
            : (w >= Breakpoints.mindMapOne ? _MapMode.one : _MapMode.tall);
        _lastMode = mode;
        _scheduleMeasure();

        final content = switch (mode) {
          _MapMode.two => ConstrainedBox(
              constraints: const BoxConstraints(minHeight: 560),
              child: Row(
                crossAxisAlignment: CrossAxisAlignment.center,
                children: [
                  Expanded(
                    child: _buildSide(leftUnits, expanded, mode: mode, left: true),
                  ),
                  const SizedBox(width: 36),
                  SizedBox(width: 164, child: _RootNode(key: _rootKey, title: widget.subject.fullTitle)),
                  const SizedBox(width: 36),
                  Expanded(
                    child: _buildSide(rightUnits, expanded, mode: mode, left: false),
                  ),
                ],
              ),
            ),
          _MapMode.one => Column(
              crossAxisAlignment: CrossAxisAlignment.start,
              children: [
                ConstrainedBox(
                  constraints: const BoxConstraints(maxWidth: 260),
                  child: _RootNode(key: _rootKey, title: widget.subject.fullTitle),
                ),
                const SizedBox(height: 22),
                Padding(
                  padding: const EdgeInsets.only(left: 30),
                  child: _buildSide(units, expanded, mode: mode, left: false),
                ),
              ],
            ),
          _MapMode.tall => Column(
              crossAxisAlignment: CrossAxisAlignment.stretch,
              children: [
                Align(
                  alignment: Alignment.centerLeft,
                  child: ConstrainedBox(
                    constraints: const BoxConstraints(maxWidth: 260),
                    child: _RootNode(key: _rootKey, title: widget.subject.fullTitle),
                  ),
                ),
                const SizedBox(height: 22),
                Padding(
                  padding: const EdgeInsets.only(left: 26),
                  child: _buildSide(units, expanded, mode: mode, left: false),
                ),
              ],
            ),
        };

        return Padding(
          padding: const EdgeInsets.fromLTRB(0, 26, 0, 60),
          child: Stack(
            key: _stackKey,
            children: [
              Positioned.fill(
                child: IgnorePointer(
                  child: CustomPaint(painter: _MindMapPainter(_links)),
                ),
              ),
              content,
            ],
          ),
        );
      },
    );
  }

  Widget _buildSide(
    List<SyllabusUnit> units,
    Set<String> expanded, {
    required _MapMode mode,
    required bool left,
  }) {
    return Column(
      crossAxisAlignment:
          mode == _MapMode.tall ? CrossAxisAlignment.stretch : (left ? CrossAxisAlignment.end : CrossAxisAlignment.start),
      children: [
        for (var i = 0; i < units.length; i++) ...[
          if (i > 0) const SizedBox(height: 24),
          _buildUnitRow(units[i], expanded, mode: mode, left: left),
        ],
      ],
    );
  }

  Widget _buildUnitRow(
    SyllabusUnit unit,
    Set<String> expanded, {
    required _MapMode mode,
    required bool left,
  }) {
    final p = context.palette;
    final color = p.unitColor(unit.index);
    final toggleableKeys = [
      for (var ti = 0; ti < unit.topics.length; ti++)
        if (unit.topics[ti].leaves.isNotEmpty)
          ExpandedTopicsController.keyFor(widget.subject.id, unit.index, ti),
    ];
    final allOpen = toggleableKeys.isNotEmpty && toggleableKeys.every(expanded.contains);

    final unitWidth = mode == _MapMode.two ? 124.0 : (mode == _MapMode.one ? 148.0 : null);
    final unitNode = _UnitNode(
      key: _keyFor('u:${unit.index}'),
      width: unitWidth,
      unit: unit,
      color: color,
      hasToggleable: toggleableKeys.isNotEmpty,
      allExpanded: allOpen,
      onTap: toggleableKeys.isEmpty
          ? null
          : () => ref.read(expandedTopicsProvider.notifier).setAll(toggleableKeys, expanded: !allOpen),
    );

    final topicsCol = Column(
      crossAxisAlignment: mode == _MapMode.tall
          ? CrossAxisAlignment.stretch
          : (left ? CrossAxisAlignment.end : CrossAxisAlignment.start),
      children: [
        for (var ti = 0; ti < unit.topics.length; ti++) ...[
          if (ti > 0) const SizedBox(height: 9),
          _buildTopicRow(unit, ti, unit.topics[ti], expanded, mode: mode, left: left, color: color),
        ],
      ],
    );

    if (mode == _MapMode.tall) {
      return Column(
        crossAxisAlignment: CrossAxisAlignment.stretch,
        children: [
          unitNode,
          const SizedBox(height: 9),
          Padding(padding: const EdgeInsets.only(left: 30), child: topicsCol),
        ],
      );
    }

    final gap = mode == _MapMode.two ? 22.0 : 30.0;
    return Row(
      crossAxisAlignment: mode == _MapMode.one ? CrossAxisAlignment.start : CrossAxisAlignment.center,
      children: left
          ? [Expanded(child: topicsCol), SizedBox(width: gap), unitNode]
          : [unitNode, SizedBox(width: gap), Expanded(child: topicsCol)],
    );
  }

  Widget _buildTopicRow(
    SyllabusUnit unit,
    int ti,
    Topic topic,
    Set<String> expanded, {
    required _MapMode mode,
    required bool left,
    required Color color,
  }) {
    final tKey = ExpandedTopicsController.keyFor(widget.subject.id, unit.index, ti);
    final isOpen = expanded.contains(tKey);
    final topicWidth = mode == _MapMode.two ? 148.0 : (mode == _MapMode.one ? 180.0 : null);

    final topicNode = _TopicNode(
      key: _keyFor('t:${unit.index}:$ti'),
      width: topicWidth,
      topic: topic,
      color: color,
      isOpen: isOpen,
      tall: mode == _MapMode.tall,
      onTap: topic.leaves.isEmpty ? null : () => ref.read(expandedTopicsProvider.notifier).toggle(tKey),
    );

    if (topic.leaves.isEmpty || !isOpen) {
      return topicNode;
    }

    final leavesCol = Column(
      crossAxisAlignment: mode == _MapMode.tall
          ? CrossAxisAlignment.stretch
          : (left ? CrossAxisAlignment.end : CrossAxisAlignment.start),
      children: [
        for (var li = 0; li < topic.leaves.length; li++) ...[
          if (li > 0) const SizedBox(height: 5),
          Padding(
            padding: const EdgeInsets.symmetric(vertical: 1),
            child: Text(
              topic.leaves[li],
              key: _keyFor('l:${unit.index}:$ti:$li'),
              textAlign: left ? TextAlign.right : TextAlign.left,
              style: AppTypography.body(15, color: context.palette.ink, height: 1.3),
            ),
          ),
        ],
      ],
    );

    if (mode == _MapMode.tall) {
      return Column(
        crossAxisAlignment: CrossAxisAlignment.stretch,
        children: [
          topicNode,
          const SizedBox(height: 9),
          Padding(padding: const EdgeInsets.fromLTRB(30, 0, 0, 6), child: leavesCol),
        ],
      );
    }

    final gap = mode == _MapMode.two ? 22.0 : 30.0;
    return Row(
      crossAxisAlignment: CrossAxisAlignment.center,
      children: left
          ? [Expanded(child: leavesCol), SizedBox(width: gap), topicNode]
          : [topicNode, SizedBox(width: gap), Expanded(child: leavesCol)],
    );
  }
}

class _RootNode extends StatelessWidget {
  const _RootNode({super.key, required this.title});

  final String title;

  @override
  Widget build(BuildContext context) {
    final p = context.palette;
    return Container(
      padding: const EdgeInsets.symmetric(horizontal: 18, vertical: 16),
      decoration: BoxDecoration(
        color: p.ink,
        borderRadius: BorderRadius.circular(26),
      ),
      child: Text(
        title,
        textAlign: TextAlign.center,
        style: AppTypography.display(19, weight: FontWeight.w700, color: p.bg, height: 1.15),
      ),
    );
  }
}

class _UnitNode extends StatelessWidget {
  const _UnitNode({
    super.key,
    required this.width,
    required this.unit,
    required this.color,
    required this.hasToggleable,
    required this.allExpanded,
    this.onTap,
  });

  final double? width;
  final SyllabusUnit unit;
  final Color color;
  final bool hasToggleable;
  final bool allExpanded;
  final VoidCallback? onTap;

  @override
  Widget build(BuildContext context) {
    final p = context.palette;
    final label = unit.isTheory ? '${toRoman(unit.index)}. ${unit.name}' : unit.name;
    final meta = unit.isTheory ? '${unit.meta} hours, ${unit.outcome}' : unit.meta;

    final card = Material(
      color: color,
      borderRadius: BorderRadius.circular(16),
      child: InkWell(
        onTap: onTap,
        borderRadius: BorderRadius.circular(16),
        child: Padding(
          padding: const EdgeInsets.symmetric(horizontal: 13, vertical: 10),
          child: Column(
            crossAxisAlignment: CrossAxisAlignment.start,
            children: [
              Text(
                label,
                style: AppTypography.display(16, weight: FontWeight.w700, color: p.bg, height: 1.18),
              ),
              const SizedBox(height: 4),
              Text(
                meta,
                style: AppTypography.body(13, weight: FontWeight.w500, color: p.bg, height: 1.3),
              ),
            ],
          ),
        ),
      ),
    );

    final wrapped = hasToggleable
        ? Semantics(button: true, expanded: allExpanded, child: card)
        : card;
    return width != null ? SizedBox(width: width, child: wrapped) : wrapped;
  }
}

class _TopicNode extends StatelessWidget {
  const _TopicNode({
    super.key,
    required this.width,
    required this.topic,
    required this.color,
    required this.isOpen,
    required this.tall,
    this.onTap,
  });

  final double? width;
  final Topic topic;
  final Color color;
  final bool isOpen;
  final bool tall;
  final VoidCallback? onTap;

  @override
  Widget build(BuildContext context) {
    final p = context.palette;
    final hasLeaves = topic.leaves.isNotEmpty;
    final fill = isOpen ? Color.alphaBlend(color.withValues(alpha: 0.15), p.bg) : p.bg;

    final card = Material(
      color: fill,
      shape: RoundedRectangleBorder(
        borderRadius: BorderRadius.circular(16),
        side: BorderSide(color: color, width: 2),
      ),
      child: InkWell(
        onTap: onTap,
        borderRadius: BorderRadius.circular(16),
        child: ConstrainedBox(
          constraints: BoxConstraints(minHeight: tall ? 44 : 36),
          child: Padding(
            padding: const EdgeInsets.symmetric(horizontal: 11, vertical: 6),
            child: Align(
              alignment: Alignment.centerLeft,
              child: Text.rich(
                TextSpan(
                  style: AppTypography.body(15, weight: FontWeight.w500, color: p.ink, height: 1.2),
                  children: [
                    TextSpan(text: topic.title),
                    if (hasLeaves && !isOpen)
                      TextSpan(
                        text: ' +${topic.leaves.length}',
                        style: TextStyle(color: color, fontWeight: FontWeight.w700),
                      ),
                  ],
                ),
              ),
            ),
          ),
        ),
      ),
    );

    final wrapped = hasLeaves ? Semantics(button: true, expanded: isOpen, child: card) : card;
    return width != null ? SizedBox(width: width, child: wrapped) : wrapped;
  }
}

@immutable
class _LinkSegment {
  const _LinkSegment({
    required this.from,
    required this.to,
    required this.color,
    required this.strokeWidth,
    required this.left,
    required this.down,
  });

  final Rect from;
  final Rect to;
  final Color color;
  final double strokeWidth;
  final bool left;
  final bool down;

  bool approxEquals(_LinkSegment other) =>
      color == other.color &&
      strokeWidth == other.strokeWidth &&
      left == other.left &&
      down == other.down &&
      (from.left - other.from.left).abs() < 0.5 &&
      (from.top - other.from.top).abs() < 0.5 &&
      (from.width - other.from.width).abs() < 0.5 &&
      (from.height - other.from.height).abs() < 0.5 &&
      (to.left - other.to.left).abs() < 0.5 &&
      (to.top - other.to.top).abs() < 0.5 &&
      (to.width - other.to.width).abs() < 0.5 &&
      (to.height - other.to.height).abs() < 0.5;
}

class _MindMapPainter extends CustomPainter {
  _MindMapPainter(this.links) : super(repaint: links);

  final ValueNotifier<List<_LinkSegment>> links;

  @override
  void paint(Canvas canvas, Size size) {
    for (final s in links.value) {
      final paint = Paint()
        ..color = s.color
        ..strokeWidth = s.strokeWidth
        ..style = PaintingStyle.stroke
        ..strokeCap = StrokeCap.round;
      final path = Path();

      if (s.down) {
        final x = s.from.left + 12;
        final by = s.to.center.dy;
        final endX = s.to.left - (s.strokeWidth < 3 ? 4 : 0);
        path
          ..moveTo(x, s.from.bottom - 4)
          ..lineTo(x, by - 10)
          ..quadraticBezierTo(x, by, math.min(x + 10, s.to.left), by)
          ..lineTo(endX, by);
      } else {
        final gap = s.strokeWidth < 3 ? 5.0 : 0.0;
        final x1 = s.left ? s.from.left : s.from.right;
        final x2 = s.left ? s.to.right + gap : s.to.left - gap;
        final mid = (x1 + x2) / 2;
        path
          ..moveTo(x1, s.from.center.dy)
          ..cubicTo(mid, s.from.center.dy, mid, s.to.center.dy, x2, s.to.center.dy);
      }

      canvas.drawPath(path, paint);
    }
  }

  @override
  bool shouldRepaint(covariant _MindMapPainter oldDelegate) => oldDelegate.links != links;
}
