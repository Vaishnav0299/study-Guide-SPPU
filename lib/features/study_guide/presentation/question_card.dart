import 'package:flutter/material.dart';

import '../../../app/theme/app_theme.dart';
import '../../../app/theme/app_typography.dart';
import '../../../core/utils/breakpoints.dart';
import '../../../core/widgets/rich_block_renderer.dart';
import '../domain/models.dart';

class QuestionCard extends StatelessWidget {
  const QuestionCard({
    super.key,
    required this.marks,
    required this.unitIndex,
    required this.title,
    required this.caption,
    required this.blocks,
    required this.isExpanded,
    required this.onToggle,
    this.partLabel,
  });

  final int marks;
  final int unitIndex;
  final String title;
  final String caption;
  final List<ContentBlock> blocks;
  final bool isExpanded;
  final VoidCallback onToggle;
  final String? partLabel;

  @override
  Widget build(BuildContext context) {
    final p = context.palette;
    final accent = p.unitColor(unitIndex);
    final wide = MediaQuery.sizeOf(context).width > Breakpoints.conceptTwoCol;
    final marksWidth = wide ? 58.0 : 46.0;
    final gap = wide ? 14.0 : 10.0;
    final reduceMotion = MediaQuery.disableAnimationsOf(context);

    final bodyContent = Padding(
      padding: EdgeInsets.fromLTRB(wide ? marksWidth + gap : 0, 2, 0, 16),
      child: RichBlockRenderer(blocks: blocks, accentColor: accent),
    );

    return DecoratedBox(
      decoration: BoxDecoration(
        border: Border(top: BorderSide(color: p.line)),
      ),
      child: Column(
        crossAxisAlignment: CrossAxisAlignment.start,
        children: [
          Semantics(
            button: true,
            expanded: isExpanded,
            child: InkWell(
              onTap: onToggle,
              child: ConstrainedBox(
                constraints: const BoxConstraints(minHeight: 48),
                child: Padding(
                  padding: const EdgeInsets.symmetric(vertical: 14),
                  child: Row(
                    crossAxisAlignment: CrossAxisAlignment.start,
                    children: [
                      SizedBox(
                        width: marksWidth,
                        child: Column(
                          children: [
                            Text(
                              '$marks',
                              style: AppTypography.display(
                                wide ? 32 : 28,
                                weight: FontWeight.w800,
                                color: accent,
                                height: 1,
                              ),
                            ),
                            Text(
                              'marks',
                              style: AppTypography.body(13, color: accent, height: 1.3),
                            ),
                          ],
                        ),
                      ),
                      SizedBox(width: gap),
                      Expanded(
                        child: Column(
                          crossAxisAlignment: CrossAxisAlignment.start,
                          children: [
                            Text(
                              partLabel != null ? '$partLabel) $title' : title,
                              style: AppTypography.body(
                                17,
                                weight: FontWeight.w600,
                                color: p.ink,
                                height: 1.3,
                              ),
                            ),
                            const SizedBox(height: 3),
                            Text(
                              caption,
                              style: AppTypography.body(14, color: p.soft, height: 1.35),
                            ),
                          ],
                        ),
                      ),
                      const SizedBox(width: 8),
                      SizedBox(
                        width: 24,
                        child: Text(
                          isExpanded ? '−' : '+',
                          textAlign: TextAlign.center,
                          style: AppTypography.display(
                            24,
                            weight: FontWeight.w700,
                            color: accent,
                            height: 1,
                          ),
                        ),
                      ),
                    ],
                  ),
                ),
              ),
            ),
          ),
          if (reduceMotion)
            isExpanded ? bodyContent : const SizedBox.shrink()
          else
            AnimatedSize(
              duration: const Duration(milliseconds: 180),
              curve: Curves.easeOut,
              alignment: Alignment.topLeft,
              child: isExpanded ? bodyContent : const SizedBox.shrink(),
            ),
        ],
      ),
    );
  }
}
