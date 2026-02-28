import 'package:equatable/equatable.dart';
import 'package:flutter_bloc/flutter_bloc.dart';

import '../../../domain/entities/post.dart';
import '../../../domain/repositories/posts_repository.dart';

part 'posts_event.dart';
part 'posts_state.dart';

class PostsBloc extends Bloc<PostsEvent, PostsState> {
  final PostsRepository _postsRepository;

  PostsBloc(this._postsRepository) : super(PostsInitial()) {
    on<PostsFetchRequested>(_onFetchRequested);
    on<PostsSearchRequested>(_onSearchRequested);
    on<PostCreateRequested>(_onCreateRequested);
    on<PostLikeToggled>(_onLikeToggled);
  }

  Future<void> _onFetchRequested(
    PostsFetchRequested event,
    Emitter<PostsState> emit,
  ) async {
    if (event.refresh) {
      emit(PostsLoading());
    }
    try {
      final posts = await _postsRepository.getPosts(
        limit: event.limit,
        offset: event.offset,
        sort: event.sort,
        tag: event.tag,
      );
      emit(PostsLoaded(posts));
    } catch (e) {
      emit(PostsError(e.toString()));
    }
  }

  Future<void> _onSearchRequested(
    PostsSearchRequested event,
    Emitter<PostsState> emit,
  ) async {
    emit(PostsLoading());
    try {
      final posts = await _postsRepository.searchPosts(
        event.query,
        limit: event.limit,
        offset: event.offset,
      );
      emit(PostsLoaded(posts));
    } catch (e) {
      emit(PostsError(e.toString()));
    }
  }

  Future<void> _onCreateRequested(
    PostCreateRequested event,
    Emitter<PostsState> emit,
  ) async {
    try {
      await _postsRepository.createPost(
        title: event.title,
        content: event.content,
        tags: event.tags,
      );
      add(PostsFetchRequested(refresh: true));
    } catch (e) {
      emit(PostsError(e.toString()));
    }
  }

  Future<void> _onLikeToggled(
    PostLikeToggled event,
    Emitter<PostsState> emit,
  ) async {
    try {
      if (event.isLiked) {
        await _postsRepository.unlikePost(event.postId);
      } else {
        await _postsRepository.likePost(event.postId);
      }
      if (state is PostsLoaded) {
        final currentPosts = (state as PostsLoaded).posts;
        final updatedPosts = currentPosts.map((post) {
          if (post.id == event.postId) {
            return post.copyWith(
              isLiked: !event.isLiked,
              likesCount: event.isLiked
                  ? post.likesCount - 1
                  : post.likesCount + 1,
            );
          }
          return post;
        }).toList();
        emit(PostsLoaded(updatedPosts));
      }
    } catch (e) {
      emit(PostsError(e.toString()));
    }
  }
}
