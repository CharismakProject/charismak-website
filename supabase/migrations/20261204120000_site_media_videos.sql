-- Site Pictures: allow short compressed videos alongside photographs in the
-- homepage header slider. Additive and reversible; existing rows become
-- media_type 'image' and behave exactly as before.
--
-- For a video row, image_url holds the poster frame (a JPEG taken from the
-- video) and video_url holds the compressed MP4. Both files live in the
-- existing public `content-media` bucket under `site-pictures/`.
--
-- Rollback:
--   alter table public.website_project_updates
--     drop constraint if exists website_project_updates_video_has_file,
--     drop column if exists media_type, drop column if exists video_url,
--     drop column if exists video_storage_path;

alter table public.website_project_updates
  add column if not exists media_type text not null default 'image',
  add column if not exists video_url text,
  add column if not exists video_storage_path text;

alter table public.website_project_updates
  drop constraint if exists website_project_updates_media_type_check;
alter table public.website_project_updates
  add constraint website_project_updates_media_type_check check (media_type in ('image', 'video'));

-- A video row must point at a video file.
alter table public.website_project_updates
  drop constraint if exists website_project_updates_video_has_file;
alter table public.website_project_updates
  add constraint website_project_updates_video_has_file check (media_type <> 'video' or video_url is not null);
