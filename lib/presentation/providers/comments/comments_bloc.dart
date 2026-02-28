import 'package:equatable/equatable.dart';
import 'package:flutter_bloc/flutter_bloc.dart';

import '../../../domain/entities/comment.dart';
import '../../../domain/repositories/comments_repository.dart';

part 'comments_event.dart';
part 'comments_state.dart';

class CommentsBloc extends Bloc<CommentsEvent, CommentsState> {
  final CommentsRepository _commentsRepository;

  CommentsBloc(this._commentsRepository) : super(CommentsInitial()) {
    on<CommentsFetchRequested>(_onFetchRequested);
    on<CommentCreateRequested>(_onCreateRequested);
    on<CommentLikeToggled>(_onLikeToggled);
    on<CommentDeleteRequested>(_onDeleteRequested);
  }

  Future<void> _onFetchRequested(
    CommentsFetchRequested event,
    Emitter<CommentsState> emit,
  ) async {
    emit(CommentsLoading());
    try {
      final comments = await _commentsRepository.getComments(
        postId: event.postId,
        limit: event.limit,
        cursor: event.cursor,
      );
      emit(CommentsLoaded(comments));
    } catch (e) {
      emit(CommentsError(e.toString()));
    }
  }

  Future<void> _onCreateRequested(
    CommentCreateRequested event,
    Emitter<CommentsState> emit,
  ) async {
    try {
      await _commentsRepository.createComment(
        postId: event.postId,
        parentCommentId: event.parentCommentId,
        content: event.content,
      );
      add(CommentsFetchRequested(postId: event.postId));
    } catch (e) {
      emit(CommentsError(e.toString()));
    }
  }

  Future<void> _onLikeToggled(
    CommentLikeToggled event,
    Emitter<CommentsState> emit,
  ) async {
    try {
      if (event.isLiked) {
        await _commentsRepository.unlikeComment(event.commentId);
      } else {
        await _commentsRepository.likeComment(event.commentId);
      }
    } catch (e) {
      emit(CommentsError(e.toString()));
    }
  }

  Future<void> _onDeleteRequested(
    CommentDeleteRequested event,
    Emitter<CommentsState> emit,
  ) async {
    try {
      await _commentsRepository.deleteComment(event.commentId);
      if (state is CommentsLoaded) {
        final currentComments = (state as CommentsLoaded).comments;
        final updatedComments = currentComments
            .where((c) => c.commentId != event.commentId)
            .toList();
        emit(CommentsLoaded(updatedComments));
      }
    } catch (e) {
      emit(CommentsError(e.toString()));
    }
  }
}
