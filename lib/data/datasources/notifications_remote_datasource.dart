import 'package:dio/dio.dart';

import '../../core/constants/api_constants.dart';

class NotificationsRemoteDataSource {
  final Dio _dio;

  NotificationsRemoteDataSource(this._dio);

  Future<Map<String, dynamic>> getNotifications({
    int limit = 20,
    String? cursor,
  }) async {
    final response = await _dio.get(
      ApiConstants.notifications,
      queryParameters: {'limit': limit, 'cursor': ?cursor},
    );
    return response.data as Map<String, dynamic>;
  }

  Future<int> getUnreadCount() async {
    final response = await _dio.get(ApiConstants.notificationsUnread);
    return response.data['count'] as int? ?? 0;
  }

  Future<void> markAsRead(String notificationId) async {
    await _dio.patch(ApiConstants.notificationRead(notificationId));
  }

  Future<void> markAllAsRead() async {
    await _dio.post(ApiConstants.notificationsReadAll);
  }
}
