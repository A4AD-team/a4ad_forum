import 'package:equatable/equatable.dart';

class Comment extends Equatable {
  final String commentId;
  final String postId;
  final String? parentCommentId;
  final String authorId;
  final String? authorName;
  final String content;
  final int likesCount;
  final bool isLiked;
  final bool isDeleted;
  final DateTime createdAt;
  final DateTime updatedAt;
  final List<Comment> replies;

  const Comment({
    required this.commentId,
    required this.postId,
    this.parentCommentId,
    required this.authorId,
    this.authorName,
    required this.content,
    this.likesCount = 0,
    this.isLiked = false,
    this.isDeleted = false,
    required this.createdAt,
    required this.updatedAt,
    this.replies = const [],
  });

  factory Comment.fromJson(Map<String, dynamic> json) {
    return Comment(
      commentId: json['commentId'] ?? '',
      postId: json['postId'] ?? '',
      parentCommentId: json['parentCommentId'],
      authorId: json['authorId'] ?? '',
      authorName: json['authorName'],
      content: json['content'] ?? '',
      likesCount: json['likesCount'] ?? 0,
      isLiked: json['isLiked'] ?? false,
      isDeleted: json['isDeleted'] ?? false,
      createdAt: json['createdAt'] != null
          ? DateTime.parse(json['createdAt'])
          : DateTime.now(),
      updatedAt: json['updatedAt'] != null
          ? DateTime.parse(json['updatedAt'])
          : DateTime.now(),
      replies: json['replies'] != null
          ? (json['replies'] as List).map((e) => Comment.fromJson(e)).toList()
          : [],
    );
  }

  @override
  List<Object?> get props => [
    commentId,
    postId,
    parentCommentId,
    authorId,
    authorName,
    content,
    likesCount,
    isLiked,
    isDeleted,
    createdAt,
    updatedAt,
    replies,
  ];
}
