import 'package:equatable/equatable.dart';
import 'package:flutter_bloc/flutter_bloc.dart';

import '../../../domain/entities/notification.dart';
import '../../../domain/repositories/notifications_repository.dart';

part 'notifications_event.dart';
part 'notifications_state.dart';

class NotificationsBloc extends Bloc<NotificationsEvent, NotificationsState> {
  final NotificationsRepository _notificationsRepository;

  NotificationsBloc(this._notificationsRepository)
    : super(NotificationsInitial()) {
    on<NotificationsFetchRequested>(_onFetchRequested);
    on<NotificationMarkAsReadRequested>(_onMarkAsReadRequested);
    on<NotificationsMarkAllReadRequested>(_onMarkAllReadRequested);
  }

  Future<void> _onFetchRequested(
    NotificationsFetchRequested event,
    Emitter<NotificationsState> emit,
  ) async {
    emit(NotificationsLoading());
    try {
      final notifications = await _notificationsRepository.getNotifications(
        limit: event.limit,
        cursor: event.cursor,
      );
      final unreadCount = await _notificationsRepository.getUnreadCount();
      emit(NotificationsLoaded(notifications, unreadCount));
    } catch (e) {
      emit(NotificationsError(e.toString()));
    }
  }

  Future<void> _onMarkAsReadRequested(
    NotificationMarkAsReadRequested event,
    Emitter<NotificationsState> emit,
  ) async {
    try {
      await _notificationsRepository.markAsRead(event.notificationId);
      if (state is NotificationsLoaded) {
        final currentNotifications =
            (state as NotificationsLoaded).notifications;
        final updatedNotifications = currentNotifications.map((n) {
          if (n.id == event.notificationId) {
            return n.copyWith(isRead: true);
          }
          return n;
        }).toList();
        final newUnreadCount = (state as NotificationsLoaded).unreadCount - 1;
        emit(NotificationsLoaded(updatedNotifications, newUnreadCount));
      }
    } catch (e) {
      emit(NotificationsError(e.toString()));
    }
  }

  Future<void> _onMarkAllReadRequested(
    NotificationsMarkAllReadRequested event,
    Emitter<NotificationsState> emit,
  ) async {
    try {
      await _notificationsRepository.markAllAsRead();
      if (state is NotificationsLoaded) {
        final currentNotifications =
            (state as NotificationsLoaded).notifications;
        final updatedNotifications = currentNotifications
            .map((n) => n.copyWith(isRead: true))
            .toList();
        emit(NotificationsLoaded(updatedNotifications, 0));
      }
    } catch (e) {
      emit(NotificationsError(e.toString()));
    }
  }
}
