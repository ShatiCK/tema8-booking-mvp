-- Adds interface-facing profile details.
-- The existing role column is still only for access control: user/admin.
-- person_type, group_name and position describe the user in the interface.

alter table public.profiles
add column display_name text,
add column person_type text not null default 'student',
add column group_name text,
add column position text;

alter table public.profiles
add constraint profiles_person_type_check
check (person_type in ('student', 'teacher', 'staff'));

comment on column public.profiles.role is
'Access-control role. Allowed values are user/admin.';

comment on column public.profiles.display_name is
'Human-readable name shown in the interface.';

comment on column public.profiles.person_type is
'Interface-facing person type: student, teacher or staff.';

comment on column public.profiles.group_name is
'Student group name shown in the interface.';

comment on column public.profiles.position is
'Teacher or staff position shown in the interface.';

update public.profiles
set
  display_name = 'Студент группы ФБИ-33',
  person_type = 'student',
  group_name = 'ФБИ-33',
  position = null
where id = (
  select id
  from auth.users
  where email = 'shatick7975@gmail.com'
);
