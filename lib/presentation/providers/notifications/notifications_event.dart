part of 'notifications_bloc.dart';

abstract class NotificationsEvent extends Equatable {
  const NotificationsEvent();

  @override
  List<Object?> get props => [];
}

class NotificationsFetchRequested extends NotificationsEvent {
  final int limit;
  final String? cursor;

  const NotificationsFetchRequested({this.limit = 20, this.cursor});

  @override
  List<Object?> get props => [limit, cursor];
}

class NotificationMarkAsReadRequested extends NotificationsEvent {
  final String notificationId;

  const NotificationMarkAsReadRequested(this.notificationId);

  @override
  List<Object?> get props => [notificationId];
}

class NotificationsMarkAllReadRequested extends NotificationsEvent {}
