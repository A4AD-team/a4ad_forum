import '../entities/comment.dart';

abstract class CommentsRepository {
  Future<List<Comment>> getComments({
    required String postId,
    int limit = 20,
    String? cursor,
  });
  Future<Comment> createComment({
    required String postId,
    String? parentCommentId,
    required String content,
  });
  Future<Comment> updateComment(String commentId, {String? content});
  Future<void> deleteComment(String commentId);
  Future<void> likeComment(String commentId);
  Future<void> unlikeComment(String commentId);
}
