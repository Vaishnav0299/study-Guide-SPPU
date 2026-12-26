import 'package:flutter/material.dart';

import 'app_typography.dart';

@immutable
class StudyPalette extends ThemeExtension<StudyPalette> {
  const StudyPalette({
    required this.bg,
    required this.ink,
    required this.soft,
    required this.line,
    required this.units,
  });

  final Color bg;
  final Color ink;
  final Color soft;
  final Color line;
  final List<Color> units;

  Color unitColor(int unitIndex) {
    final i = (unitIndex - 1) % units.length;
    return units[i < 0 ? 0 : i];
  }

  static const light = StudyPalette(
    bg: Color(0xFFFFFFFF),
    ink: Color(0xFF17171C),
    soft: Color(0xFF5A5A66),
    line: Color(0xFFD9D9E0),
    units: [
      Color(0xFFD4264C),
      Color(0xFF1F5FD6),
      Color(0xFFB85400),
      Color(0xFF7A3FC9),
      Color(0xFF007A72),
      Color(0xFFB0218F),
    ],
  );

  static const dark = StudyPalette(
    bg: Color(0xFF15151A),
    ink: Color(0xFFF3F2EE),
    soft: Color(0xFFB1B0BA),
    line: Color(0xFF3B3B46),
    units: [
      Color(0xFFFF7D97),
      Color(0xFF82ADFF),
      Color(0xFFFFA65C),
      Color(0xFFC39BFF),
      Color(0xFF4FD0C5),
      Color(0xFFFF8CE0),
    ],
  );

  @override
  StudyPalette copyWith({Color? bg, Color? ink, Color? soft, Color? line, List<Color>? units}) =>
      StudyPalette(
        bg: bg ?? this.bg,
        ink: ink ?? this.ink,
        soft: soft ?? this.soft,
        line: line ?? this.line,
        units: units ?? this.units,
      );

  @override
  StudyPalette lerp(covariant StudyPalette? other, double t) {
    if (other == null) return this;
    return StudyPalette(
      bg: Color.lerp(bg, other.bg, t)!,
      ink: Color.lerp(ink, other.ink, t)!,
      soft: Color.lerp(soft, other.soft, t)!,
      line: Color.lerp(line, other.line, t)!,
      units: List.generate(
        units.length,
        (i) => Color.lerp(units[i], other.units[i], t)!,
      ),
    );
  }
}

extension StudyPaletteContext on BuildContext {
  StudyPalette get palette => Theme.of(this).extension<StudyPalette>()!;
}

abstract final class AppTheme {
  static ThemeData light() => _build(Brightness.light, StudyPalette.light);
  static ThemeData dark() => _build(Brightness.dark, StudyPalette.dark);

  static ThemeData _build(Brightness brightness, StudyPalette p) {
    final scheme = ColorScheme(
      brightness: brightness,
      primary: p.units[1],
      onPrimary: p.bg,
      secondary: p.ink,
      onSecondary: p.bg,
      error: p.units[0],
      onError: p.bg,
      surface: p.bg,
      onSurface: p.ink,
      surfaceContainerHighest: Color.alphaBlend(p.line.withValues(alpha: 0.25), p.bg),
      onSurfaceVariant: p.soft,
      outline: p.line,
      outlineVariant: p.line,
    );

    return ThemeData(
      useMaterial3: true,
      brightness: brightness,
      colorScheme: scheme,
      scaffoldBackgroundColor: p.bg,
      fontFamily: AppTypography.bodyFamily,
      fontFamilyFallback: AppTypography.fallback,
      textTheme: TextTheme(
        headlineLarge: AppTypography.display(36, weight: FontWeight.w800, color: p.ink, height: 1.05),
        headlineMedium: AppTypography.display(24, weight: FontWeight.w800, color: p.ink, height: 1.15),
        titleLarge: AppTypography.display(22, weight: FontWeight.w700, color: p.ink, height: 1.2),
        titleMedium: AppTypography.body(17, weight: FontWeight.w600, color: p.ink, height: 1.3),
        bodyLarge: AppTypography.body(16, color: p.ink, height: 1.45),
        bodyMedium: AppTypography.body(15, color: p.ink, height: 1.4),
        bodySmall: AppTypography.body(14, color: p.soft, height: 1.35),
        labelLarge: AppTypography.body(15, weight: FontWeight.w600, color: p.ink),
      ),
      dividerColor: p.line,
      extensions: [p],
      focusColor: p.units[1].withValues(alpha: 0.16),
    );
  }
}
