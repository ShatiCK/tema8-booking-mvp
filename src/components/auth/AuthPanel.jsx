import { useEffect, useState } from 'react';
import { getProfileDisplayName, getProfileRoleLabel } from '../../utils/profileDisplay';

const initialProfileForm = {
  display_name: '',
  person_type: 'student',
  group_name: '',
  position: '',
};

export default function AuthPanel({
  user,
  profile,
  loading,
  error,
  profileError,
  onSignIn,
  onSignUp,
  onSignOut,
  onUpdateProfile,
}) {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [profileForm, setProfileForm] = useState(initialProfileForm);
  const [isProfileModalOpen, setIsProfileModalOpen] = useState(false);
  const [saveError, setSaveError] = useState('');
  const [saveMessage, setSaveMessage] = useState('');

  useEffect(() => {
    if (!profile) {
      setProfileForm(initialProfileForm);
      return;
    }

    setProfileForm({
      display_name: profile.display_name ?? '',
      person_type: profile.person_type ?? 'student',
      group_name: profile.group_name ?? '',
      position: profile.position ?? '',
    });
  }, [profile]);

  function handleSignIn(event) {
    event.preventDefault();
    onSignIn(email, password);
  }

  function handleSignUp() {
    onSignUp(email, password);
  }

  function updateProfileField(field, value) {
    setProfileForm((current) => ({ ...current, [field]: value }));
  }

  function resetProfileForm() {
    setProfileForm({
      display_name: profile?.display_name ?? '',
      person_type: profile?.person_type ?? 'student',
      group_name: profile?.group_name ?? '',
      position: profile?.position ?? '',
    });
  }

  function openProfileModal() {
    setSaveError('');
    setSaveMessage('');
    resetProfileForm();
    setIsProfileModalOpen(true);
  }

  function closeProfileModal() {
    setSaveError('');
    resetProfileForm();
    setIsProfileModalOpen(false);
  }

  async function handleProfileSubmit(event) {
    event.preventDefault();
    setSaveError('');
    setSaveMessage('');

    const isStudent = profileForm.person_type === 'student';
    const isWorker = profileForm.person_type === 'teacher' || profileForm.person_type === 'staff';
    const { error: updateError } = await onUpdateProfile({
      display_name: profileForm.display_name,
      person_type: profileForm.person_type,
      group_name: isStudent ? profileForm.group_name : '',
      position: isWorker ? profileForm.position : '',
    });

    if (updateError) {
      setSaveError('Не удалось сохранить профиль.');
      return;
    }

    setSaveMessage('Профиль сохранен.');
    setIsProfileModalOpen(false);
  }

  return (
    <section className="panel form-panel">
      <div className="panel-title">
        <div>
          <p className="eyebrow">Аккаунт</p>
          <h2>{user ? getProfileDisplayName(profile) : 'Вход'}</h2>
        </div>
      </div>

      {user ? (
        <>
          <p>Пользователь: {getProfileDisplayName(profile)}</p>
          <p>Права: {getProfileRoleLabel(profile)}</p>
          {(profileError || saveError) && <p>{profileError || saveError}</p>}
          {saveMessage && <p>{saveMessage}</p>}
          <div className="account-actions">
            <button className="primary-action" type="button" onClick={openProfileModal} disabled={loading}>
              Редактировать профиль
            </button>
            <button className="primary-action" onClick={onSignOut} disabled={loading}>
              Выйти
            </button>
          </div>
          {isProfileModalOpen && (
            <div className="modal-backdrop" onClick={closeProfileModal}>
              <div
                className="modal-card"
                role="dialog"
                aria-modal="true"
                aria-labelledby="profile-modal-title"
                onClick={(event) => event.stopPropagation()}
              >
                <button className="modal-close" type="button" onClick={closeProfileModal} aria-label="Закрыть">
                  ×
                </button>
                <div className="panel-title">
                  <div>
                    <p className="eyebrow">Профиль пользователя</p>
                    <h2 id="profile-modal-title">Редактирование профиля</h2>
                  </div>
                </div>
                <form className="booking-form" onSubmit={handleProfileSubmit}>
                  <label>
                    Имя / отображаемое имя
                    <input
                      value={profileForm.display_name}
                      onChange={(event) => updateProfileField('display_name', event.target.value)}
                    />
                  </label>

                  <label>
                    Тип пользователя
                    <select
                      value={profileForm.person_type}
                      onChange={(event) => updateProfileField('person_type', event.target.value)}
                    >
                      <option value="student">Студент</option>
                      <option value="teacher">Преподаватель</option>
                      <option value="staff">Сотрудник</option>
                    </select>
                  </label>

                  {profileForm.person_type === 'student' && (
                    <label>
                      Группа
                      <input
                        value={profileForm.group_name}
                        onChange={(event) => updateProfileField('group_name', event.target.value)}
                      />
                    </label>
                  )}

                  {(profileForm.person_type === 'teacher' || profileForm.person_type === 'staff') && (
                    <label>
                      Должность
                      <input
                        value={profileForm.position}
                        onChange={(event) => updateProfileField('position', event.target.value)}
                      />
                    </label>
                  )}

                  {saveError && <p>{saveError}</p>}
                  <div className="modal-actions">
                    <button className="secondary-action" type="button" onClick={closeProfileModal}>
                      Отмена
                    </button>
                    <button className="primary-action" disabled={loading}>
                      Сохранить
                    </button>
                  </div>
                </form>
              </div>
            </div>
          )}
        </>
      ) : (
        <form className="booking-form" onSubmit={handleSignIn}>
          <label>
            Электронная почта
            <input
              value={email}
              onChange={(event) => setEmail(event.target.value)}
              type="email"
              autoComplete="email"
            />
          </label>

          <label>
            Пароль
            <input
              value={password}
              onChange={(event) => setPassword(event.target.value)}
              type="password"
              autoComplete="current-password"
            />
          </label>

          <button className="primary-action" disabled={loading || !email.trim() || !password.trim()}>
            Войти
          </button>
          <button
            className="primary-action"
            type="button"
            onClick={handleSignUp}
            disabled={loading || !email.trim() || !password.trim()}
          >
            Зарегистрироваться
          </button>
        </form>
      )}

      {error && <p>{error}</p>}
    </section>
  );
}
