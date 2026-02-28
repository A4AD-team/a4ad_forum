import '../entities/post.dart';

abstract class PostsRepository {
  Future<List<Post>> getPosts({
    int limit = 20,
    int offset = 0,
    String? sort,
    String? tag,
  });
  Future<Post> getPostById(int id);
  Future<List<Post>> searchPosts(
    String query, {
    int limit = 20,
    int offset = 0,
  });
  Future<Post> createPost({
    required String title,
    required String content,
    List<String>? tags,
  });
  Future<Post> updatePost(
    int id, {
    String? title,
    String? content,
    List<String>? tags,
  });
  Future<void> deletePost(int id);
  Future<void> likePost(int id);
  Future<void> unlikePost(int id);
}
