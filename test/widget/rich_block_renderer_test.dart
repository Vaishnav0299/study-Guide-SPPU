import 'package:flutter/material.dart';
import 'package:flutter_test/flutter_test.dart';
import 'package:study_guide_sppu/app/theme/app_theme.dart';
import 'package:study_guide_sppu/core/widgets/rich_block_renderer.dart';
import 'package:study_guide_sppu/features/study_guide/domain/models.dart';

void main() {
  testWidgets('RichBlockRenderer renders all 5 block types, raw chars, and Devanagari', (tester) async {
    const blocks = <ContentBlock>[
      ParagraphBlock([
        InlineSpanData(text: 'MITRE ATT&CK ', bold: true),
        InlineSpanData(text: 'and x < 0, आप कैसे हैं?', bold: false),
      ]),
      FormulaBlock([InlineSpanData(text: 'df <- median(x)', bold: false)]),
      ListBlock([
        [InlineSpanData(text: 'First bullet', bold: true)],
      ]),
      FlowBlock([
        [InlineSpanData(text: 'Input', bold: false)],
        [InlineSpanData(text: 'Output', bold: false)],
      ]),
      TableBlock(
        headers: [
          [InlineSpanData(text: 'Col A', bold: false)],
          [InlineSpanData(text: 'Col B', bold: false)],
        ],
        rows: [
          [
            [InlineSpanData(text: 'Val 1', bold: false)],
            [InlineSpanData(text: 'Val 2', bold: false)],
          ],
        ],
      ),
    ];

    await tester.pumpWidget(
      MaterialApp(
        theme: AppTheme.light(),
        home: const Scaffold(
          body: SingleChildScrollView(
            child: RichBlockRenderer(blocks: blocks, accentColor: Color(0xFF1F5FD6)),
          ),
        ),
      ),
    );

    expect(find.textContaining('MITRE ATT&CK'), findsOneWidget);
    expect(find.textContaining('x < 0, आप कैसे हैं?'), findsOneWidget);
    expect(find.text('df <- median(x)'), findsOneWidget);
    expect(find.text('First bullet'), findsOneWidget);
    expect(find.text('Input'), findsOneWidget);
    expect(find.text('Output'), findsOneWidget);
    expect(find.text('→'), findsOneWidget);
    expect(find.text('Col A'), findsOneWidget);
    expect(find.text('Val 2'), findsOneWidget);
  });
}
