const List<String> _roman = ['I', 'II', 'III', 'IV', 'V', 'VI'];

String toRoman(int unitIndex) {
  if (unitIndex >= 1 && unitIndex <= _roman.length) {
    return _roman[unitIndex - 1];
  }
  return '$unitIndex';
}
