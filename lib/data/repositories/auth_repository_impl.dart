import '../../domain/entities/user.dart';
import '../../domain/repositories/auth_repository.dart';
import '../datasources/auth_remote_datasource.dart';

class AuthRepositoryImpl implements AuthRepository {
  final AuthRemoteDataSource _remoteDataSource;

  AuthRepositoryImpl(this._remoteDataSource);

  @override
  bool get isAuthenticated => _remoteDataSource.isAuthenticated;

  @override
  Future<AuthResult> signIn({
    required String email,
    required String password,
  }) async {
    final response = await _remoteDataSource.signIn(
      email: email,
      password: password,
    );
    final tokens = AuthTokens.fromJson(response);
    await _remoteDataSource.saveTokens(
      accessToken: tokens.accessToken,
      refreshToken: tokens.refreshToken,
    );
    final user = User.fromJson(response);
    await _remoteDataSource.saveUserId(user.id);
    return AuthResult(user: user, tokens: tokens);
  }

  @override
  Future<AuthResult> signUp({
    required String email,
    required String password,
    String? fullName,
  }) async {
    final response = await _remoteDataSource.signUp(
      email: email,
      password: password,
      fullName: fullName,
    );
    final tokens = AuthTokens.fromJson(response);
    await _remoteDataSource.saveTokens(
      accessToken: tokens.accessToken,
      refreshToken: tokens.refreshToken,
    );
    final user = User.fromJson(response);
    await _remoteDataSource.saveUserId(user.id);
    return AuthResult(user: user, tokens: tokens);
  }

  @override
  Future<User> getCurrentUser() async {
    final response = await _remoteDataSource.getCurrentUser();
    return User.fromJson(response);
  }

  @override
  Future<void> signOut() async {
    await _remoteDataSource.clearTokens();
  }

  @override
  Future<String?> getAccessToken() async {
    return _remoteDataSource.getAccessToken();
  }

  @override
  Future<void> saveTokens({
    required String accessToken,
    required String refreshToken,
  }) async {
    await _remoteDataSource.saveTokens(
      accessToken: accessToken,
      refreshToken: refreshToken,
    );
  }
}
