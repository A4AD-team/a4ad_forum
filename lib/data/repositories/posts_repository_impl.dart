import '../../domain/entities/post.dart';
import '../../domain/repositories/posts_repository.dart';
import '../datasources/posts_remote_datasource.dart';

class PostsRepositoryImpl implements PostsRepository {
  final PostsRemoteDataSource _remoteDataSource;

  PostsRepositoryImpl(this._remoteDataSource);

  @override
  Future<List<Post>> getPosts({
    int limit = 20,
    int offset = 0,
    String? sort,
    String? tag,
  }) async {
    final response = await _remoteDataSource.getPosts(
      limit: limit,
      offset: offset,
      sort: sort,
      tag: tag,
    );
    return response.map((json) => Post.fromJson(json)).toList();
  }

  @override
  Future<Post> getPostById(int id) async {
    final response = await _remoteDataSource.getPostById(id);
    return Post.fromJson(response);
  }

  @override
  Future<List<Post>> searchPosts(
    String query, {
    int limit = 20,
    int offset = 0,
  }) async {
    final response = await _remoteDataSource.searchPosts(
      query,
      limit: limit,
      offset: offset,
    );
    return response.map((json) => Post.fromJson(json)).toList();
  }

  @override
  Future<Post> createPost({
    required String title,
    required String content,
    List<String>? tags,
  }) async {
    final response = await _remoteDataSource.createPost(
      title: title,
      content: content,
      tags: tags,
    );
    return Post.fromJson(response);
  }

  @override
  Future<Post> updatePost(
    int id, {
    String? title,
    String? content,
    List<String>? tags,
  }) async {
    final response = await _remoteDataSource.updatePost(
      id,
      title: title,
      content: content,
      tags: tags,
    );
    return Post.fromJson(response);
  }

  @override
  Future<void> deletePost(int id) async {
    await _remoteDataSource.deletePost(id);
  }

  @override
  Future<void> likePost(int id) async {
    await _remoteDataSource.likePost(id);
  }

  @override
  Future<void> unlikePost(int id) async {
    await _remoteDataSource.unlikePost(id);
  }
}
