import 'package:flutter/cupertino.dart';
import 'package:flutter/material.dart';
import 'package:flutter_bloc/flutter_bloc.dart';
import 'package:liquid_glass_renderer/liquid_glass_renderer.dart';

import '../../providers/posts/posts_bloc.dart';
import '../../../core/di/injection_container.dart';

class SearchPage extends StatefulWidget {
  const SearchPage({super.key});

  @override
  State<SearchPage> createState() => _SearchPageState();
}

class _SearchPageState extends State<SearchPage> {
  final _searchController = TextEditingController();
  PostsBloc? _postsBloc;
  bool _hasSearched = false;

  @override
  void initState() {
    super.initState();
    _postsBloc = getIt<PostsBloc>();
  }

  @override
  void dispose() {
    _searchController.dispose();
    _postsBloc?.close();
    super.dispose();
  }

  void _performSearch() {
    if (_searchController.text.isNotEmpty) {
      _postsBloc?.add(PostsSearchRequested(query: _searchController.text));
      setState(() => _hasSearched = true);
    }
  }

  @override
  Widget build(BuildContext context) {
    return Scaffold(
      backgroundColor: const Color(0xFFF5F5F7),
      body: SafeArea(
        child: Padding(
          padding: const EdgeInsets.fromLTRB(16, 16, 16, 100),
          child: Column(
            crossAxisAlignment: CrossAxisAlignment.start,
            children: [
              const Text(
                'Search',
                style: TextStyle(
                  fontSize: 28,
                  fontWeight: FontWeight.bold,
                  color: Color(0xFF1C1C1E),
                ),
              ),
              const SizedBox(height: 20),
              LiquidGlassLayer(
                settings: const LiquidGlassSettings(thickness: 15, blur: 8),
                child: LiquidGlass(
                  shape: LiquidRoundedSuperellipse(borderRadius: 16),
                  child: Container(
                    padding: const EdgeInsets.symmetric(horizontal: 16),
                    child: Row(
                      children: [
                        const Icon(
                          CupertinoIcons.search,
                          color: Color(0xFF8E8E93),
                        ),
                        const SizedBox(width: 12),
                        Expanded(
                          child: TextField(
                            controller: _searchController,
                            style: const TextStyle(color: Color(0xFF1C1C1E)),
                            decoration: const InputDecoration(
                              hintText: 'Search posts...',
                              hintStyle: TextStyle(color: Color(0xFF8E8E93)),
                              border: InputBorder.none,
                            ),
                            onSubmitted: (_) => _performSearch(),
                            onChanged: (_) => setState(() {}),
                          ),
                        ),
                        if (_searchController.text.isNotEmpty)
                          GestureDetector(
                            onTap: () {
                              _searchController.clear();
                              setState(() => _hasSearched = false);
                            },
                            child: const Icon(
                              CupertinoIcons.xmark_circle_fill,
                              color: Color(0xFF8E8E93),
                              size: 20,
                            ),
                          ),
                      ],
                    ),
                  ),
                ),
              ),
              const SizedBox(height: 24),
              if (!_hasSearched)
                Expanded(
                  child: Center(
                    child: Column(
                      mainAxisAlignment: MainAxisAlignment.center,
                      children: [
                        Icon(
                          CupertinoIcons.search,
                          size: 64,
                          color: Colors.grey.shade400,
                        ),
                        const SizedBox(height: 16),
                        const Text(
                          'Search for posts',
                          style: TextStyle(
                            color: Color(0xFF8E8E93),
                            fontSize: 16,
                          ),
                        ),
                      ],
                    ),
                  ),
                )
              else
                Expanded(
                  child: BlocProvider.value(
                    value: _postsBloc!,
                    child: BlocBuilder<PostsBloc, PostsState>(
                      builder: (context, state) {
                        if (state is PostsLoading)
                          return const Center(
                            child: CupertinoActivityIndicator(),
                          );
                        if (state is PostsError)
                          return Center(child: Text('Error: ${state.message}'));
                        if (state is PostsLoaded) {
                          if (state.posts.isEmpty) {
                            return Center(
                              child: Column(
                                mainAxisAlignment: MainAxisAlignment.center,
                                children: [
                                  Icon(
                                    CupertinoIcons.doc_text_search,
                                    size: 64,
                                    color: Colors.grey.shade400,
                                  ),
                                  const SizedBox(height: 16),
                                  const Text(
                                    'No results found',
                                    style: TextStyle(
                                      color: Color(0xFF8E8E93),
                                      fontSize: 16,
                                    ),
                                  ),
                                ],
                              ),
                            );
                          }
                          return ListView.builder(
                            itemCount: state.posts.length,
                            itemBuilder: (context, index) {
                              final post = state.posts[index];
                              return Padding(
                                padding: const EdgeInsets.only(bottom: 12),
                                child: _buildSearchResult(post),
                              );
                            },
                          );
                        }
                        return const SizedBox.shrink();
                      },
                    ),
                  ),
                ),
            ],
          ),
        ),
      ),
    );
  }

  Widget _buildSearchResult(dynamic post) {
    return LiquidGlassLayer(
      settings: const LiquidGlassSettings(thickness: 12, blur: 6),
      child: LiquidGlass(
        shape: LiquidRoundedSuperellipse(borderRadius: 16),
        child: Container(
          padding: const EdgeInsets.all(16),
          child: Column(
            crossAxisAlignment: CrossAxisAlignment.start,
            children: [
              Text(
                post.title,
                style: const TextStyle(
                  color: Color(0xFF1C1C1E),
                  fontWeight: FontWeight.bold,
                  fontSize: 16,
                ),
              ),
              const SizedBox(height: 8),
              Text(
                post.content,
                style: const TextStyle(color: Color(0xFF636366), fontSize: 14),
                maxLines: 2,
                overflow: TextOverflow.ellipsis,
              ),
            ],
          ),
        ),
      ),
    );
  }
}
