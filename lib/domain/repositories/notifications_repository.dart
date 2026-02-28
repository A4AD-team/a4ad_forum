import '../entities/notification.dart';

abstract class NotificationsRepository {
  Future<List<Notification>> getNotifications({int limit = 20, String? cursor});
  Future<int> getUnreadCount();
  Future<void> markAsRead(String notificationId);
  Future<void> markAllAsRead();
}
