import 'package:dio/dio.dart';

import '../../core/constants/api_constants.dart';
import 'auth_remote_datasource.dart';

class PostsRemoteDataSource {
  final Dio _dio;
  final AuthRemoteDataSource _authDataSource;

  PostsRemoteDataSource(this._dio, this._authDataSource);

  Future<List<Map<String, dynamic>>> getPosts({
    int limit = 20,
    int offset = 0,
    String? sort,
    String? tag,
  }) async {
    final response = await _dio.get(
      ApiConstants.posts,
      queryParameters: {
        'limit': limit,
        'offset': offset,
        'sort': ?sort,
        'tag': ?tag,
      },
    );
    final data = response.data;
    if (data is List) {
      return data.cast<Map<String, dynamic>>();
    }
    return [];
  }

  Future<Map<String, dynamic>> getPostById(int id) async {
    final response = await _dio.get(ApiConstants.postById(id));
    return response.data as Map<String, dynamic>;
  }

  Future<List<Map<String, dynamic>>> searchPosts(
    String query, {
    int limit = 20,
    int offset = 0,
  }) async {
    final response = await _dio.get(
      ApiConstants.postSearch,
      queryParameters: {'q': query, 'limit': limit, 'offset': offset},
    );
    final data = response.data;
    if (data is List) {
      return data.cast<Map<String, dynamic>>();
    }
    return [];
  }

  Future<Map<String, dynamic>> createPost({
    required String title,
    required String content,
    List<String>? tags,
  }) async {
    final authorId = await _authDataSource.getUserId() ?? '';
    final response = await _dio.post(
      ApiConstants.posts,
      data: {
        'title': title,
        'content': content,
        'author_id': authorId,
        if (tags != null) 'tags': tags,
      },
    );
    return response.data as Map<String, dynamic>;
  }

  Future<Map<String, dynamic>> updatePost(
    int id, {
    String? title,
    String? content,
    List<String>? tags,
  }) async {
    final response = await _dio.patch(
      ApiConstants.postById(id),
      data: {'title': ?title, 'content': ?content, 'tags': ?tags},
    );
    return response.data as Map<String, dynamic>;
  }

  Future<void> deletePost(int id) async {
    await _dio.delete(ApiConstants.postById(id));
  }

  Future<void> likePost(int id) async {
    await _dio.post(ApiConstants.postLike(id));
  }

  Future<void> unlikePost(int id) async {
    await _dio.delete(ApiConstants.postLike(id));
  }
}
