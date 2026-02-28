import '../../domain/entities/comment.dart';
import '../../domain/repositories/comments_repository.dart';
import '../datasources/comments_remote_datasource.dart';

class CommentsRepositoryImpl implements CommentsRepository {
  final CommentsRemoteDataSource _remoteDataSource;
  String _userId = '';

  CommentsRepositoryImpl(this._remoteDataSource);

  void setUserId(String userId) {
    _userId = userId;
  }

  @override
  Future<List<Comment>> getComments({
    required String postId,
    int limit = 20,
    String? cursor,
  }) async {
    final response = await _remoteDataSource.getComments(
      postId: postId,
      limit: limit,
      cursor: cursor,
    );
    final items = response['items'] as List? ?? [];
    return items.map((json) => Comment.fromJson(json)).toList();
  }

  @override
  Future<Comment> createComment({
    required String postId,
    String? parentCommentId,
    required String content,
  }) async {
    final response = await _remoteDataSource.createComment(
      postId: postId,
      parentCommentId: parentCommentId,
      content: content,
      authorId: _userId,
    );
    return Comment.fromJson(response);
  }

  @override
  Future<Comment> updateComment(String commentId, {String? content}) async {
    final response = await _remoteDataSource.updateComment(
      commentId,
      content: content,
    );
    return Comment.fromJson(response);
  }

  @override
  Future<void> deleteComment(String commentId) async {
    await _remoteDataSource.deleteComment(commentId);
  }

  @override
  Future<void> likeComment(String commentId) async {
    await _remoteDataSource.likeComment(commentId);
  }

  @override
  Future<void> unlikeComment(String commentId) async {
    await _remoteDataSource.unlikeComment(commentId);
  }
}
