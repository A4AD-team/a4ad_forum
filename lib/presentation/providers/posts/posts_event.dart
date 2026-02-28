part of 'posts_bloc.dart';

abstract class PostsEvent extends Equatable {
  const PostsEvent();

  @override
  List<Object?> get props => [];
}

class PostsFetchRequested extends PostsEvent {
  final int limit;
  final int offset;
  final String? sort;
  final String? tag;
  final bool refresh;

  const PostsFetchRequested({
    this.limit = 20,
    this.offset = 0,
    this.sort,
    this.tag,
    this.refresh = false,
  });

  @override
  List<Object?> get props => [limit, offset, sort, tag, refresh];
}

class PostsSearchRequested extends PostsEvent {
  final String query;
  final int limit;
  final int offset;

  const PostsSearchRequested({
    required this.query,
    this.limit = 20,
    this.offset = 0,
  });

  @override
  List<Object?> get props => [query, limit, offset];
}

class PostCreateRequested extends PostsEvent {
  final String title;
  final String content;
  final List<String>? tags;

  const PostCreateRequested({
    required this.title,
    required this.content,
    this.tags,
  });

  @override
  List<Object?> get props => [title, content, tags];
}

class PostLikeToggled extends PostsEvent {
  final int postId;
  final bool isLiked;

  const PostLikeToggled({required this.postId, required this.isLiked});

  @override
  List<Object?> get props => [postId, isLiked];
}
