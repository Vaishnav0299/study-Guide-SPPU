import 'dart:convert';

import 'package:flutter/services.dart';

import '../../../core/errors/app_failure.dart';
import '../domain/models.dart';

class StudyRepository {
  StudyRepository({AssetBundle? bundle}) : _bundle = bundle ?? rootBundle;

  static const String assetPath = 'assets/data/study_data.json';
  final AssetBundle _bundle;

  Future<StudyGuideData> load() async {
    try {
      final raw = await _bundle.loadString(assetPath);
      final decoded = jsonDecode(raw);
      if (decoded is! Map<String, dynamic>) {
        throw const FormatException('Root JSON value must be an object');
      }
      return StudyGuideData.fromJson(decoded);
    } on FormatException catch (e) {
      throw AppFailure('Study data has an invalid format.', e);
    } catch (e) {
      throw AppFailure('Failed to load offline study data.', e);
    }
  }
}
