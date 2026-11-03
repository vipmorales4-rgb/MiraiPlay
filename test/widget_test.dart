import 'package:flutter_test/flutter_test.dart';
import 'package:miraiplay/main.dart';
import 'package:miraiplay/services/adblock_engine.dart';

void main() {
  testWidgets('MiraiPlay compiles and initializes correctly', (WidgetTester tester) async {
    expect(AdBlockEngine.allowedDomains.isNotEmpty, true);
    expect(AdBlockEngine.isUrlAllowed('https://jkanime.net/'), true);
    expect(AdBlockEngine.isBlockedUrl('https://adsterra.com/ad.js'), true);
    expect(const MiraiPlayApp(), isNotNull);
  });
}
