class ApiConstants {
  static const String baseUrl = 'http://localhost:8080';
  static const String apiPath = '/api/v1';

  static const String authSignUp = '$apiPath/auth/sign_up';
  static const String authSignIn = '$apiPath/auth/sign_in';
  static const String usersMe = '$apiPath/users/me';

  static const String posts = '$apiPath/posts';
  static String postById(int id) => '$apiPath/posts/$id';
  static String postLike(int id) => '$apiPath/posts/$id/like';
  static String postSearch = '$apiPath/posts/search';

  static const String comments = '$apiPath/comments';
  static String commentById(String id) => '$apiPath/comments/$id';
  static String commentLike(String id) => '$apiPath/comments/$id/like';

  static const String notifications = '$apiPath/notifications';
  static const String notificationsUnread =
      '$apiPath/notifications/unread-count';
  static String notificationRead(String id) =>
      '$apiPath/notifications/$id/read';
  static const String notificationsReadAll = '$apiPath/notifications/read-all';
}

class AppConstants {
  static const String appName = 'A4AD Forum';
  static const int defaultPageSize = 20;
  static const Duration connectionTimeout = Duration(seconds: 30);
  static const Duration receiveTimeout = Duration(seconds: 30);
}
