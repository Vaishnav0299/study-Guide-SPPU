import 'package:flutter/material.dart';

import '../../../app/theme/app_theme.dart';
import '../../../app/theme/app_typography.dart';
import '../../../core/utils/breakpoints.dart';
import '../../../core/utils/roman.dart';
import '../../../core/widgets/rich_block_renderer.dart';
import '../domain/models.dart';

class ConceptsView extends StatelessWidget {
  const ConceptsView({super.key, required this.subject});

  final Subject subject;

  @override
  Widget build(BuildContext context) {
    return Padding(
      padding: const EdgeInsets.fromLTRB(0, 22, 0, 70),
      child: LayoutBuilder(
        builder: (context, constraints) {
          final twoCol = constraints.maxWidth > Breakpoints.conceptTwoCol;
          final p = context.palette;

          return Column(
            crossAxisAlignment: CrossAxisAlignment.stretch,
            children: [
              for (var i = 0; i < subject.concepts.length; i++) ...[
                Builder(
                  builder: (context) {
                    final section = subject.concepts[i];
                    final unit = subject.units.firstWhere(
                      (u) => u.index == section.unit,
                      orElse: () => subject.units.first,
                    );
                    final accent = p.unitColor(section.unit);
                    final heading = Text(
                      '${toRoman(section.unit)}. ${unit.name}',
                      style: AppTypography.display(
                        22,
                        weight: FontWeight.w800,
                        color: accent,
                        height: 1.15,
                      ),
                    );
                    final content = RichBlockRenderer(
                      blocks: section.blocks,
                      accentColor: accent,
                    );

                    return Container(
                      padding: EdgeInsets.fromLTRB(0, i == 0 ? 0 : 24, 0, 24),
                      decoration: i == 0
                          ? null
                          : BoxDecoration(border: Border(top: BorderSide(color: accent, width: 2))),
                      child: twoCol
                          ? Row(
                              crossAxisAlignment: CrossAxisAlignment.start,
                              children: [
                                SizedBox(width: 230, child: heading),
                                const SizedBox(width: 36),
                                Expanded(child: content),
                              ],
                            )
                          : Column(
                              crossAxisAlignment: CrossAxisAlignment.start,
                              children: [
                                heading,
                                const SizedBox(height: 12),
                                content,
                              ],
                            ),
                    );
                  },
                ),
              ],
            ],
          );
        },
      ),
    );
  }
}
