import '../entities/user.dart';

abstract class AuthRepository {
  Future<AuthResult> signIn({required String email, required String password});
  Future<AuthResult> signUp({
    required String email,
    required String password,
    String? fullName,
  });
  Future<User> getCurrentUser();
  Future<void> signOut();
  Future<String?> getAccessToken();
  Future<void> saveTokens({
    required String accessToken,
    required String refreshToken,
  });
  bool get isAuthenticated;
}
