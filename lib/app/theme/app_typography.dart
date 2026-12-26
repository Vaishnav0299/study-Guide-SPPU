import 'package:flutter/material.dart';

abstract final class AppTypography {
  static const String displayFamily = 'Gabarito';
  static const String bodyFamily = 'Figtree';
  static const List<String> fallback = ['NotoSansDevanagari', 'NotoSansMath'];

  static TextStyle display(double size, {FontWeight weight = FontWeight.w700, Color? color, double? height}) =>
      TextStyle(
        fontFamily: displayFamily,
        fontFamilyFallback: fallback,
        fontSize: size,
        fontWeight: weight,
        color: color,
        height: height,
      );

  static TextStyle body(double size, {FontWeight weight = FontWeight.w400, Color? color, double? height}) =>
      TextStyle(
        fontFamily: bodyFamily,
        fontFamilyFallback: fallback,
        fontSize: size,
        fontWeight: weight,
        color: color,
        height: height,
      );
}
