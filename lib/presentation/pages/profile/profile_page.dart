import 'package:flutter/cupertino.dart';
import 'package:flutter/material.dart';
import 'package:flutter_bloc/flutter_bloc.dart';
import 'package:liquid_glass_renderer/liquid_glass_renderer.dart';

import '../../providers/auth/auth_bloc.dart';

class ProfilePage extends StatelessWidget {
  const ProfilePage({super.key});

  @override
  Widget build(BuildContext context) {
    return BlocBuilder<AuthBloc, AuthState>(
      builder: (context, state) {
        if (state is AuthAuthenticated) {
          return Scaffold(
            backgroundColor: const Color(0xFFF5F5F7),
            body: SafeArea(
              child: Padding(
                padding: const EdgeInsets.fromLTRB(16, 16, 16, 100),
                child: Column(
                  children: [
                    const Text(
                      'Profile',
                      style: TextStyle(
                        fontSize: 28,
                        fontWeight: FontWeight.bold,
                        color: Color(0xFF1C1C1E),
                      ),
                    ),
                    const SizedBox(height: 32),
                    LiquidGlassLayer(
                      settings: const LiquidGlassSettings(
                        thickness: 20,
                        blur: 10,
                      ),
                      child: LiquidGlass(
                        shape: LiquidRoundedSuperellipse(borderRadius: 100),
                        child: Container(
                          padding: const EdgeInsets.all(4),
                          child: Container(
                            width: 100,
                            height: 100,
                            decoration: BoxDecoration(
                              color: const Color(0xFF007AFF).withOpacity(0.1),
                              shape: BoxShape.circle,
                            ),
                            child: Center(
                              child: Text(
                                _getInitial(
                                  state.user.fullName ?? state.user.email,
                                ),
                                style: const TextStyle(
                                  fontSize: 40,
                                  fontWeight: FontWeight.bold,
                                  color: Color(0xFF007AFF),
                                ),
                              ),
                            ),
                          ),
                        ),
                      ),
                    ),
                    const SizedBox(height: 16),
                    Text(
                      state.user.fullName ?? 'No name',
                      style: const TextStyle(
                        fontSize: 24,
                        fontWeight: FontWeight.bold,
                        color: Color(0xFF1C1C1E),
                      ),
                    ),
                    const SizedBox(height: 8),
                    Text(
                      state.user.email,
                      style: const TextStyle(
                        fontSize: 16,
                        color: Color(0xFF636366),
                      ),
                    ),
                    const SizedBox(height: 24),
                    if (state.user.roles.isNotEmpty)
                      Wrap(
                        spacing: 8,
                        runSpacing: 8,
                        children: (state.user.roles as List).map<Widget>((
                          role,
                        ) {
                          return LiquidGlassLayer(
                            settings: const LiquidGlassSettings(
                              thickness: 8,
                              blur: 3,
                            ),
                            child: LiquidGlass(
                              shape: LiquidRoundedSuperellipse(
                                borderRadius: 16,
                              ),
                              child: Container(
                                padding: const EdgeInsets.symmetric(
                                  horizontal: 16,
                                  vertical: 8,
                                ),
                                child: Text(
                                  role,
                                  style: const TextStyle(
                                    color: Color(0xFF007AFF),
                                    fontSize: 12,
                                  ),
                                ),
                              ),
                            ),
                          );
                        }).toList(),
                      ),
                    const SizedBox(height: 24),
                    Expanded(
                      child: LiquidGlassLayer(
                        settings: const LiquidGlassSettings(
                          thickness: 20,
                          blur: 10,
                        ),
                        child: LiquidGlass(
                          shape: LiquidRoundedSuperellipse(borderRadius: 20),
                          child: SingleChildScrollView(
                            padding: const EdgeInsets.all(20),
                            child: Column(
                              mainAxisSize: MainAxisSize.min,
                              children: [
                                _buildSettingsItem(
                                  context,
                                  icon: CupertinoIcons.person,
                                  title: 'Edit Profile',
                                  onTap: () {},
                                ),
                                _buildSettingsItem(
                                  context,
                                  icon: CupertinoIcons.settings,
                                  title: 'Settings',
                                  onTap: () {},
                                ),
                                _buildSettingsItem(
                                  context,
                                  icon: CupertinoIcons.question_circle,
                                  title: 'Help & Support',
                                  onTap: () {},
                                ),
                                const SizedBox(height: 16),
                                Container(
                                  height: 1,
                                  color: const Color(0xFFE5E5EA),
                                ),
                                const SizedBox(height: 16),
                                _buildSettingsItem(
                                  context,
                                  icon: CupertinoIcons.square_arrow_right,
                                  title: 'Sign Out',
                                  onTap: () {
                                    context.read<AuthBloc>().add(
                                      AuthSignOutRequested(),
                                    );
                                  },
                                  isDestructive: true,
                                ),
                              ],
                            ),
                          ),
                        ),
                      ),
                    ),
                  ],
                ),
              ),
            ),
          );
        }
        return const SizedBox.shrink();
      },
    );
  }

  String _getInitial(String value) {
    if (value.isEmpty) return '?';
    return value[0].toUpperCase();
  }

  Widget _buildSettingsItem(
    BuildContext context, {
    required IconData icon,
    required String title,
    required VoidCallback onTap,
    bool isDestructive = false,
  }) {
    return GestureDetector(
      onTap: onTap,
      child: Padding(
        padding: const EdgeInsets.symmetric(vertical: 12),
        child: Row(
          children: [
            Icon(
              icon,
              color: isDestructive ? Colors.red : const Color(0xFF1C1C1E),
              size: 24,
            ),
            const SizedBox(width: 16),
            Text(
              title,
              style: TextStyle(
                color: isDestructive ? Colors.red : const Color(0xFF1C1C1E),
                fontSize: 16,
              ),
            ),
            const Spacer(),
            Icon(
              CupertinoIcons.chevron_right,
              color: Colors.grey.shade400,
              size: 18,
            ),
          ],
        ),
      ),
    );
  }
}
