import 'package:dio/dio.dart';

import '../../core/constants/api_constants.dart';

class CommentsRemoteDataSource {
  final Dio _dio;

  CommentsRemoteDataSource(this._dio);

  Future<Map<String, dynamic>> getComments({
    required String postId,
    int limit = 20,
    String? cursor,
  }) async {
    final response = await _dio.get(
      ApiConstants.comments,
      queryParameters: {
        'postId': postId,
        'limit': limit,
        'cursor': ?cursor,
      },
    );
    return response.data as Map<String, dynamic>;
  }

  Future<Map<String, dynamic>> createComment({
    required String postId,
    String? parentCommentId,
    required String content,
    required String authorId,
  }) async {
    final response = await _dio.post(
      ApiConstants.comments,
      data: {
        'postId': postId,
        'parentCommentId': ?parentCommentId,
        'content': content,
        'authorId': authorId,
      },
    );
    return response.data as Map<String, dynamic>;
  }

  Future<Map<String, dynamic>> updateComment(
    String commentId, {
    String? content,
  }) async {
    final response = await _dio.patch(
      ApiConstants.commentById(commentId),
      data: {'content': ?content},
    );
    return response.data as Map<String, dynamic>;
  }

  Future<void> deleteComment(String commentId) async {
    await _dio.delete(ApiConstants.commentById(commentId));
  }

  Future<void> likeComment(String commentId) async {
    await _dio.post(ApiConstants.commentLike(commentId));
  }

  Future<void> unlikeComment(String commentId) async {
    await _dio.delete(ApiConstants.commentLike(commentId));
  }
}
