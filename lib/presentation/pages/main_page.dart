import 'package:flutter/cupertino.dart';
import 'package:flutter/material.dart';
import 'package:flutter_bloc/flutter_bloc.dart';
import 'package:liquid_glass_widgets/liquid_glass_widgets.dart';

import '../providers/auth/auth_bloc.dart';
import 'home/home_page.dart';
import 'notifications/notifications_page.dart';
import 'profile/profile_page.dart';
import 'search/search_page.dart';
import 'auth/login_page.dart';

class MainPage extends StatefulWidget {
  const MainPage({super.key});

  @override
  State<MainPage> createState() => _MainPageState();
}

class _MainPageState extends State<MainPage> {
  int _currentIndex = 0;

  final List<Widget> _pages = [
    const HomePage(),
    const SearchPage(),
    const NotificationsPage(),
    const ProfilePage(),
  ];

  @override
  Widget build(BuildContext context) {
    return BlocBuilder<AuthBloc, AuthState>(
      builder: (context, state) {
        if (state is AuthAuthenticated) {
          return _buildMainScreen();
        }
        return const LoginPage();
      },
    );
  }

  Widget _buildMainScreen() {
    return AdaptiveLiquidGlassLayer(
      settings: const LiquidGlassSettings(
        thickness: 30,
        blur: 3,
        refractiveIndex: 1.59,
      ),
      child: Scaffold(
        backgroundColor: const Color(0xFFF5F5F7),
        body: IndexedStack(index: _currentIndex, children: _pages),
        bottomNavigationBar: GlassBottomBar(
          tabs: [
            GlassBottomBarTab(
              label: 'Home',
              icon: CupertinoIcons.house,
              selectedIcon: CupertinoIcons.house_fill,
              glowColor: const Color(0xFF007AFF),
            ),
            GlassBottomBarTab(
              label: 'Search',
              icon: CupertinoIcons.search,
              selectedIcon: CupertinoIcons.search,
              glowColor: const Color(0xFF5856D6),
            ),
            GlassBottomBarTab(
              label: 'Alerts',
              icon: CupertinoIcons.bell,
              selectedIcon: CupertinoIcons.bell_fill,
              glowColor: const Color(0xFFFF9500),
            ),
            GlassBottomBarTab(
              label: 'Profile',
              icon: CupertinoIcons.person,
              selectedIcon: CupertinoIcons.person_fill,
              glowColor: const Color(0xFFFF2D55),
            ),
          ],
          selectedIndex: _currentIndex,
          onTabSelected: (index) {
            setState(() {
              _currentIndex = index;
            });
          },
          barHeight: 64,
          showIndicator: true,
          maskingQuality: MaskingQuality.high,
          magnification: 1.1,
          innerBlur: 1.0,
        ),
      ),
    );
  }
}
