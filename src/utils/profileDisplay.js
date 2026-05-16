export function getProfileDisplayName(profile, fallback = 'Пользователь') {
  if (!profile) {
    return fallback;
  }

  if (profile.display_name?.trim()) {
    return profile.display_name.trim();
  }

  if (profile.full_name?.trim()) {
    return profile.full_name.trim();
  }

  if (profile.person_type === 'student' && profile.group_name?.trim()) {
    return `Студент группы ${profile.group_name.trim()}`;
  }

  if (profile.person_type === 'teacher') {
    return 'Преподаватель';
  }

  if (profile.person_type === 'staff') {
    return 'Сотрудник';
  }

  return fallback;
}

export function getProfileRoleLabel(profile) {
  return profile?.role === 'admin' ? 'Администратор' : 'Пользователь';
}
