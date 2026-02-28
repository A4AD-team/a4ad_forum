part of 'comments_bloc.dart';

abstract class CommentsEvent extends Equatable {
  const CommentsEvent();

  @override
  List<Object?> get props => [];
}

class CommentsFetchRequested extends CommentsEvent {
  final String postId;
  final int limit;
  final String? cursor;

  const CommentsFetchRequested({
    required this.postId,
    this.limit = 20,
    this.cursor,
  });

  @override
  List<Object?> get props => [postId, limit, cursor];
}

class CommentCreateRequested extends CommentsEvent {
  final String postId;
  final String? parentCommentId;
  final String content;

  const CommentCreateRequested({
    required this.postId,
    this.parentCommentId,
    required this.content,
  });

  @override
  List<Object?> get props => [postId, parentCommentId, content];
}

class CommentLikeToggled extends CommentsEvent {
  final String commentId;
  final bool isLiked;

  const CommentLikeToggled({required this.commentId, required this.isLiked});

  @override
  List<Object?> get props => [commentId, isLiked];
}

class CommentDeleteRequested extends CommentsEvent {
  final String commentId;

  const CommentDeleteRequested(this.commentId);

  @override
  List<Object?> get props => [commentId];
}
