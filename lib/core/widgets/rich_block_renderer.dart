import 'package:flutter/material.dart';

import '../../app/theme/app_theme.dart';
import '../../features/study_guide/domain/models.dart';

/// Renders typed ContentBlock AST nodes produced by tool/extract_data.js without raw HTML.
class RichBlockRenderer extends StatelessWidget {
  const RichBlockRenderer({
    super.key,
    required this.blocks,
    required this.accentColor,
  });

  final List<ContentBlock> blocks;
  final Color accentColor;

  @override
  Widget build(BuildContext context) {
    final p = context.palette;
    final baseStyle = Theme.of(context).textTheme.bodyLarge ?? TextStyle(fontSize: 16, color: p.ink);

    return ConstrainedBox(
      constraints: const BoxConstraints(maxWidth: 820),
      child: Column(
        crossAxisAlignment: CrossAxisAlignment.start,
        children: [
          for (final block in blocks)
            Padding(
              padding: const EdgeInsets.only(bottom: 12),
              child: switch (block) {
                ParagraphBlock(:final spans) => ConstrainedBox(
                    constraints: const BoxConstraints(maxWidth: 680),
                    child: _RichSpans(spans: spans, style: baseStyle),
                  ),
                FormulaBlock(:final spans) => Container(
                    width: double.infinity,
                    padding: const EdgeInsets.symmetric(horizontal: 13, vertical: 9),
                    decoration: BoxDecoration(
                      color: Color.alphaBlend(accentColor.withValues(alpha: 0.11), p.bg),
                      borderRadius: BorderRadius.circular(10),
                    ),
                    child: SingleChildScrollView(
                      scrollDirection: Axis.horizontal,
                      child: _RichSpans(
                        spans: spans,
                        style: baseStyle.copyWith(fontWeight: FontWeight.w600),
                      ),
                    ),
                  ),
                ListBlock(:final items) => Column(
                    crossAxisAlignment: CrossAxisAlignment.start,
                    children: [
                      for (final item in items)
                        Padding(
                          padding: const EdgeInsets.symmetric(vertical: 3),
                          child: Row(
                            crossAxisAlignment: CrossAxisAlignment.start,
                            children: [
                              Padding(
                                padding: const EdgeInsets.only(left: 6, right: 10),
                                child: Text('•', style: baseStyle.copyWith(color: accentColor)),
                              ),
                              Expanded(
                                child: ConstrainedBox(
                                  constraints: const BoxConstraints(maxWidth: 650),
                                  child: _RichSpans(spans: item, style: baseStyle),
                                ),
                              ),
                            ],
                          ),
                        ),
                    ],
                  ),
                FlowBlock(:final steps) => Wrap(
                    crossAxisAlignment: WrapCrossAlignment.center,
                    runSpacing: 8,
                    children: [
                      for (var i = 0; i < steps.length; i++) ...[
                        if (i > 0)
                          Padding(
                            padding: const EdgeInsets.symmetric(horizontal: 7),
                            child: Text(
                              '→',
                              style: baseStyle.copyWith(
                                color: accentColor,
                                fontWeight: FontWeight.w700,
                              ),
                            ),
                          ),
                        Container(
                          padding: const EdgeInsets.symmetric(horizontal: 10, vertical: 6),
                          decoration: BoxDecoration(
                            border: Border.all(color: accentColor, width: 2),
                            borderRadius: BorderRadius.circular(10),
                          ),
                          child: _RichSpans(
                            spans: steps[i],
                            style: baseStyle.copyWith(fontSize: 15, height: 1.25),
                          ),
                        ),
                      ],
                    ],
                  ),
                TableBlock(:final headers, :final rows) => SingleChildScrollView(
                    scrollDirection: Axis.horizontal,
                    child: Table(
                      defaultColumnWidth: const IntrinsicColumnWidth(),
                      border: TableBorder(
                        horizontalInside: BorderSide(color: p.line),
                        bottom: BorderSide(color: p.line),
                      ),
                      children: [
                        TableRow(
                          decoration: BoxDecoration(
                            border: Border(bottom: BorderSide(color: accentColor, width: 2)),
                          ),
                          children: [
                            for (final cell in headers)
                              Padding(
                                padding: const EdgeInsets.fromLTRB(0, 7, 16, 7),
                                child: ConstrainedBox(
                                  constraints: const BoxConstraints(minWidth: 84),
                                  child: _RichSpans(
                                    spans: cell,
                                    style: baseStyle.copyWith(
                                      fontSize: 15,
                                      fontWeight: FontWeight.w600,
                                      height: 1.35,
                                    ),
                                  ),
                                ),
                              ),
                          ],
                        ),
                        for (final row in rows)
                          TableRow(
                            children: [
                              for (final cell in row)
                                Padding(
                                  padding: const EdgeInsets.fromLTRB(0, 7, 16, 7),
                                  child: ConstrainedBox(
                                    constraints: const BoxConstraints(minWidth: 84),
                                    child: _RichSpans(
                                      spans: cell,
                                      style: baseStyle.copyWith(fontSize: 15, height: 1.35),
                                    ),
                                  ),
                                ),
                            ],
                          ),
                      ],
                    ),
                  ),
              },
            ),
        ],
      ),
    );
  }
}

class _RichSpans extends StatelessWidget {
  const _RichSpans({required this.spans, required this.style});

  final List<InlineSpanData> spans;
  final TextStyle style;

  @override
  Widget build(BuildContext context) {
    return SelectableText.rich(
      TextSpan(
        style: style,
        children: [
          for (final s in spans)
            TextSpan(
              text: s.text,
              style: s.bold ? const TextStyle(fontWeight: FontWeight.w700) : null,
            ),
        ],
      ),
    );
  }
}
