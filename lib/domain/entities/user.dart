import 'package:equatable/equatable.dart';

class User extends Equatable {
  final String id;
  final String email;
  final String? fullName;
  final List<String> roles;
  final List<String> permissions;

  const User({
    required this.id,
    required this.email,
    this.fullName,
    this.roles = const [],
    this.permissions = const [],
  });

  factory User.fromJson(Map<String, dynamic> json) {
    return User(
      id: json['id']?.toString() ?? '',
      email: json['email'] ?? '',
      fullName: json['fullName'],
      roles: List<String>.from(json['roles'] ?? []),
      permissions: List<String>.from(json['permissions'] ?? []),
    );
  }

  Map<String, dynamic> toJson() {
    return {
      'id': id,
      'email': email,
      'fullName': fullName,
      'roles': roles,
      'permissions': permissions,
    };
  }

  @override
  List<Object?> get props => [id, email, fullName, roles, permissions];
}

class AuthTokens extends Equatable {
  final String accessToken;
  final String refreshToken;
  final String tokenType;
  final DateTime accessExpiresAt;
  final DateTime refreshExpiresAt;

  const AuthTokens({
    required this.accessToken,
    required this.refreshToken,
    required this.tokenType,
    required this.accessExpiresAt,
    required this.refreshExpiresAt,
  });

  factory AuthTokens.fromJson(Map<String, dynamic> json) {
    return AuthTokens(
      accessToken: json['accessToken'] ?? '',
      refreshToken: json['refreshToken'] ?? '',
      tokenType: json['tokenType'] ?? 'Bearer',
      accessExpiresAt: json['accessExpiresAt'] != null
          ? DateTime.parse(json['accessExpiresAt'])
          : DateTime.now().add(const Duration(hours: 1)),
      refreshExpiresAt: json['refreshExpiresAt'] != null
          ? DateTime.parse(json['refreshExpiresAt'])
          : DateTime.now().add(const Duration(days: 7)),
    );
  }

  @override
  List<Object?> get props => [
    accessToken,
    refreshToken,
    tokenType,
    accessExpiresAt,
    refreshExpiresAt,
  ];
}

class AuthResult extends Equatable {
  final User user;
  final AuthTokens tokens;

  const AuthResult({required this.user, required this.tokens});

  @override
  List<Object?> get props => [user, tokens];
}
