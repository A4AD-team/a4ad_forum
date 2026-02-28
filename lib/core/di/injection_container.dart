import 'package:dio/dio.dart';
import 'package:get_it/get_it.dart';
import 'package:shared_preferences/shared_preferences.dart';

import '../constants/api_constants.dart';
import '../../data/datasources/auth_remote_datasource.dart';
import '../../data/datasources/posts_remote_datasource.dart';
import '../../data/datasources/comments_remote_datasource.dart';
import '../../data/datasources/notifications_remote_datasource.dart';
import '../../data/repositories/auth_repository_impl.dart';
import '../../data/repositories/posts_repository_impl.dart';
import '../../data/repositories/comments_repository_impl.dart';
import '../../data/repositories/notifications_repository_impl.dart';
import '../../domain/repositories/auth_repository.dart';
import '../../domain/repositories/posts_repository.dart';
import '../../domain/repositories/comments_repository.dart';
import '../../domain/repositories/notifications_repository.dart';
import '../../presentation/providers/auth/auth_bloc.dart';
import '../../presentation/providers/posts/posts_bloc.dart';
import '../../presentation/providers/comments/comments_bloc.dart';
import '../../presentation/providers/notifications/notifications_bloc.dart';

final getIt = GetIt.instance;

class AuthInterceptor extends Interceptor {
  final SharedPreferences _prefs;

  AuthInterceptor(this._prefs);

  @override
  void onRequest(
    RequestOptions options,
    RequestInterceptorHandler handler,
  ) async {
    final token = _prefs.getString('access_token');
    if (token != null && token.isNotEmpty) {
      options.headers['Authorization'] = 'Bearer $token';
    }
    handler.next(options);
  }
}

Future<void> setupDependencies() async {
  final sharedPreferences = await SharedPreferences.getInstance();
  getIt.registerSingleton<SharedPreferences>(sharedPreferences);

  final dio = Dio(
    BaseOptions(
      baseUrl: ApiConstants.baseUrl,
      connectTimeout: AppConstants.connectionTimeout,
      receiveTimeout: AppConstants.receiveTimeout,
      headers: {
        'Content-Type': 'application/json',
        'Accept': 'application/json',
      },
    ),
  );

  dio.interceptors.add(AuthInterceptor(sharedPreferences));

  getIt.registerSingleton<Dio>(dio);

  getIt.registerSingleton<AuthRemoteDataSource>(
    AuthRemoteDataSource(dio, sharedPreferences),
  );
  getIt.registerSingleton<PostsRemoteDataSource>(
    PostsRemoteDataSource(dio, getIt<AuthRemoteDataSource>()),
  );
  getIt.registerSingleton<CommentsRemoteDataSource>(
    CommentsRemoteDataSource(dio),
  );
  getIt.registerSingleton<NotificationsRemoteDataSource>(
    NotificationsRemoteDataSource(dio),
  );

  getIt.registerSingleton<AuthRepository>(
    AuthRepositoryImpl(getIt<AuthRemoteDataSource>()),
  );
  getIt.registerSingleton<PostsRepository>(
    PostsRepositoryImpl(getIt<PostsRemoteDataSource>()),
  );
  getIt.registerSingleton<CommentsRepository>(
    CommentsRepositoryImpl(getIt<CommentsRemoteDataSource>()),
  );
  getIt.registerSingleton<NotificationsRepository>(
    NotificationsRepositoryImpl(getIt<NotificationsRemoteDataSource>()),
  );

  getIt.registerFactory<AuthBloc>(() => AuthBloc(getIt<AuthRepository>()));
  getIt.registerFactory<PostsBloc>(() => PostsBloc(getIt<PostsRepository>()));
  getIt.registerFactory<CommentsBloc>(
    () => CommentsBloc(getIt<CommentsRepository>()),
  );
  getIt.registerFactory<NotificationsBloc>(
    () => NotificationsBloc(getIt<NotificationsRepository>()),
  );
}
