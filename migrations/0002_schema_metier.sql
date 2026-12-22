-- Schéma métier complet (docs/architecture/05-merise.md §5), généré par Drizzle Kit.
-- Seul ajout à la main : WITHOUT ROWID sur stat_daily, que Drizzle ne sait pas écrire.
CREATE TABLE `account` (
	`id` text PRIMARY KEY NOT NULL,
	`user_id` text NOT NULL,
	`account_id` text NOT NULL,
	`provider_id` text NOT NULL,
	`access_token` text,
	`refresh_token` text,
	`id_token` text,
	`access_token_expires_at` integer,
	`refresh_token_expires_at` integer,
	`scope` text,
	`password` text,
	`created_at` integer NOT NULL,
	`updated_at` integer NOT NULL,
	FOREIGN KEY (`user_id`) REFERENCES `user`(`id`) ON UPDATE no action ON DELETE cascade
);
--> statement-breakpoint
CREATE INDEX `account_user_idx` ON `account` (`user_id`);--> statement-breakpoint
CREATE TABLE `audit_log` (
	`id` text PRIMARY KEY NOT NULL,
	`actor_id` text,
	`organization_id` text,
	`action` text NOT NULL,
	`target_type` text NOT NULL,
	`target_id` text NOT NULL,
	`meta` text,
	`ip` text,
	`created_at` integer NOT NULL,
	FOREIGN KEY (`actor_id`) REFERENCES `user`(`id`) ON UPDATE no action ON DELETE set null,
	FOREIGN KEY (`organization_id`) REFERENCES `organization`(`id`) ON UPDATE no action ON DELETE set null,
	CONSTRAINT "audit_log_meta_ck" CHECK(meta IS NULL OR json_valid(meta))
);
--> statement-breakpoint
CREATE INDEX `audit_org_idx` ON `audit_log` (`organization_id`,`created_at`);--> statement-breakpoint
CREATE TABLE `feature_flag` (
	`key` text PRIMARY KEY NOT NULL,
	`enabled` integer DEFAULT false NOT NULL,
	`rule` text,
	`updated_at` integer NOT NULL,
	CONSTRAINT "feature_flag_rule_ck" CHECK(rule IS NULL OR json_valid(rule))
);
--> statement-breakpoint
CREATE TABLE `invitation` (
	`id` text PRIMARY KEY NOT NULL,
	`organization_id` text NOT NULL,
	`inviter_id` text NOT NULL,
	`email` text NOT NULL,
	`role` text NOT NULL,
	`status` text DEFAULT 'pending' NOT NULL,
	`expires_at` integer NOT NULL,
	`created_at` integer NOT NULL,
	FOREIGN KEY (`organization_id`) REFERENCES `organization`(`id`) ON UPDATE no action ON DELETE cascade,
	FOREIGN KEY (`inviter_id`) REFERENCES `user`(`id`) ON UPDATE no action ON DELETE cascade,
	CONSTRAINT "invitation_role_ck" CHECK(role IN ('admin', 'editor', 'viewer')),
	CONSTRAINT "invitation_status_ck" CHECK(status IN ('pending', 'accepted', 'rejected', 'canceled'))
);
--> statement-breakpoint
CREATE INDEX `invitation_org_idx` ON `invitation` (`organization_id`);--> statement-breakpoint
CREATE INDEX `invitation_email_idx` ON `invitation` (`email`);--> statement-breakpoint
CREATE TABLE `media` (
	`id` text PRIMARY KEY NOT NULL,
	`organization_id` text NOT NULL,
	`uploaded_by` text,
	`r2_key` text NOT NULL,
	`mime` text NOT NULL,
	`bytes` integer NOT NULL,
	`width` integer NOT NULL,
	`height` integer NOT NULL,
	`sha256` text NOT NULL,
	`credit` text DEFAULT '' NOT NULL,
	`created_at` integer NOT NULL,
	FOREIGN KEY (`organization_id`) REFERENCES `organization`(`id`) ON UPDATE no action ON DELETE cascade,
	FOREIGN KEY (`uploaded_by`) REFERENCES `user`(`id`) ON UPDATE no action ON DELETE set null,
	CONSTRAINT "media_mime_ck" CHECK(mime IN ('image/jpeg', 'image/png', 'image/webp', 'image/avif')),
	CONSTRAINT "media_bytes_ck" CHECK(bytes BETWEEN 1 AND 8388608),
	CONSTRAINT "media_width_ck" CHECK(width BETWEEN 1 AND 8000),
	CONSTRAINT "media_height_ck" CHECK(height BETWEEN 1 AND 8000)
);
--> statement-breakpoint
CREATE UNIQUE INDEX `media_r2_key_uq` ON `media` (`r2_key`);--> statement-breakpoint
CREATE UNIQUE INDEX `media_org_sha256_uq` ON `media` (`organization_id`,`sha256`);--> statement-breakpoint
CREATE TABLE `member` (
	`id` text PRIMARY KEY NOT NULL,
	`organization_id` text NOT NULL,
	`user_id` text NOT NULL,
	`role` text NOT NULL,
	`created_at` integer NOT NULL,
	FOREIGN KEY (`organization_id`) REFERENCES `organization`(`id`) ON UPDATE no action ON DELETE cascade,
	FOREIGN KEY (`user_id`) REFERENCES `user`(`id`) ON UPDATE no action ON DELETE cascade,
	CONSTRAINT "member_role_ck" CHECK(role IN ('owner', 'admin', 'editor', 'viewer'))
);
--> statement-breakpoint
CREATE UNIQUE INDEX `member_one_owner_uq` ON `member` (`organization_id`) WHERE role = 'owner';--> statement-breakpoint
CREATE INDEX `member_user_idx` ON `member` (`user_id`);--> statement-breakpoint
CREATE UNIQUE INDEX `member_org_user_uq` ON `member` (`organization_id`,`user_id`);--> statement-breakpoint
CREATE TABLE `organization` (
	`id` text PRIMARY KEY NOT NULL,
	`name` text NOT NULL,
	`slug` text NOT NULL,
	`logo` text,
	`metadata` text,
	`plan_code` text DEFAULT 'free' NOT NULL,
	`created_at` integer NOT NULL,
	`deleted_at` integer,
	FOREIGN KEY (`plan_code`) REFERENCES `plan`(`code`) ON UPDATE no action ON DELETE no action,
	CONSTRAINT "organization_slug_ck" CHECK(slug NOT GLOB '*[^a-z0-9-]*' AND length(slug) BETWEEN 3 AND 48)
);
--> statement-breakpoint
CREATE UNIQUE INDEX `organization_slug_uq` ON `organization` (`slug`);--> statement-breakpoint
CREATE TABLE `page` (
	`id` text PRIMARY KEY NOT NULL,
	`organization_id` text NOT NULL,
	`slug` text NOT NULL,
	`status` text DEFAULT 'draft' NOT NULL,
	`name` text NOT NULL,
	`tagline` text DEFAULT '' NOT NULL,
	`category` text DEFAULT '' NOT NULL,
	`schema_type` text DEFAULT 'LocalBusiness' NOT NULL,
	`description` text DEFAULT '' NOT NULL,
	`city` text DEFAULT '' NOT NULL,
	`neighborhood` text DEFAULT '' NOT NULL,
	`accent` text DEFAULT '#3047b8' NOT NULL,
	`logo_media_id` text,
	`cover_media_id` text,
	`phone` text DEFAULT '' NOT NULL,
	`whatsapp` text DEFAULT '' NOT NULL,
	`whatsapp_message` text DEFAULT '' NOT NULL,
	`email` text DEFAULT '' NOT NULL,
	`website` text DEFAULT '' NOT NULL,
	`address` text DEFAULT '' NOT NULL,
	`map_url` text DEFAULT '' NOT NULL,
	`hours_note` text DEFAULT '' NOT NULL,
	`good_to_know` text DEFAULT '[]' NOT NULL,
	`cta1_label` text DEFAULT '' NOT NULL,
	`cta1_url` text DEFAULT '' NOT NULL,
	`cta2_label` text DEFAULT '' NOT NULL,
	`cta2_url` text DEFAULT '' NOT NULL,
	`review_url` text DEFAULT '' NOT NULL,
	`vcard_name` text DEFAULT '' NOT NULL,
	`vcard_title` text DEFAULT '' NOT NULL,
	`timezone` text DEFAULT 'Africa/Douala' NOT NULL,
	`layout_style` text DEFAULT 'devanture' NOT NULL,
	`services_title` text DEFAULT '' NOT NULL,
	`order_verb` text DEFAULT 'commander' NOT NULL,
	`street` text DEFAULT '' NOT NULL,
	`cross_street` text DEFAULT '' NOT NULL,
	`directions` text DEFAULT '[]' NOT NULL,
	`payments` text DEFAULT '[]' NOT NULL,
	`latitude` real,
	`longitude` real,
	`seo_noindex` integer DEFAULT false NOT NULL,
	`published_at` integer,
	`created_at` integer NOT NULL,
	`updated_at` integer NOT NULL,
	`deleted_at` integer,
	FOREIGN KEY (`organization_id`) REFERENCES `organization`(`id`) ON UPDATE no action ON DELETE cascade,
	FOREIGN KEY (`logo_media_id`) REFERENCES `media`(`id`) ON UPDATE no action ON DELETE set null,
	FOREIGN KEY (`cover_media_id`) REFERENCES `media`(`id`) ON UPDATE no action ON DELETE set null,
	CONSTRAINT "page_slug_ck" CHECK(slug NOT GLOB '*[^a-z0-9-]*' AND length(slug) BETWEEN 3 AND 48),
	CONSTRAINT "page_status_ck" CHECK(status IN ('draft', 'published', 'suspended')),
	CONSTRAINT "page_name_ck" CHECK(length(name) BETWEEN 1 AND 120),
	CONSTRAINT "page_description_ck" CHECK(length(description) <= 2000),
	CONSTRAINT "page_accent_ck" CHECK(accent GLOB '#[0-9a-f][0-9a-f][0-9a-f][0-9a-f][0-9a-f][0-9a-f]'),
	CONSTRAINT "page_layout_style_ck" CHECK(layout_style IN ('devanture', 'comptoir', 'quartier')),
	CONSTRAINT "page_order_verb_ck" CHECK(order_verb IN ('commander', 'reserver')),
	CONSTRAINT "page_good_to_know_ck" CHECK(json_valid(good_to_know)),
	CONSTRAINT "page_directions_ck" CHECK(json_valid(directions)),
	CONSTRAINT "page_payments_ck" CHECK(json_valid(payments)),
	CONSTRAINT "page_latitude_ck" CHECK(latitude BETWEEN -90 AND 90),
	CONSTRAINT "page_longitude_ck" CHECK(longitude BETWEEN -180 AND 180),
	CONSTRAINT "page_position_ck" CHECK((latitude IS NULL) = (longitude IS NULL)),
	CONSTRAINT "page_seo_noindex_ck" CHECK(seo_noindex IN (0, 1))
);
--> statement-breakpoint
CREATE UNIQUE INDEX `page_slug_uq` ON `page` (`slug`);--> statement-breakpoint
CREATE INDEX `page_org_idx` ON `page` (`organization_id`) WHERE deleted_at IS NULL;--> statement-breakpoint
CREATE TABLE `page_gallery` (
	`page_id` text NOT NULL,
	`media_id` text NOT NULL,
	`position` integer NOT NULL,
	`caption` text DEFAULT '' NOT NULL,
	`alt` text DEFAULT '' NOT NULL,
	PRIMARY KEY(`page_id`, `media_id`),
	FOREIGN KEY (`page_id`) REFERENCES `page`(`id`) ON UPDATE no action ON DELETE cascade,
	FOREIGN KEY (`media_id`) REFERENCES `media`(`id`) ON UPDATE no action ON DELETE cascade,
	CONSTRAINT "page_gallery_position_ck" CHECK(position BETWEEN 0 AND 11),
	CONSTRAINT "page_gallery_caption_ck" CHECK(length(caption) <= 140),
	CONSTRAINT "page_gallery_alt_ck" CHECK(length(alt) <= 200)
);
--> statement-breakpoint
CREATE UNIQUE INDEX `page_gallery_position_uq` ON `page_gallery` (`page_id`,`position`);--> statement-breakpoint
CREATE TABLE `page_hours` (
	`page_id` text NOT NULL,
	`day` integer NOT NULL,
	`slot` integer DEFAULT 0 NOT NULL,
	`opens` text NOT NULL,
	`closes` text NOT NULL,
	PRIMARY KEY(`page_id`, `day`, `slot`),
	FOREIGN KEY (`page_id`) REFERENCES `page`(`id`) ON UPDATE no action ON DELETE cascade,
	CONSTRAINT "page_hours_day_ck" CHECK(day BETWEEN 1 AND 7),
	CONSTRAINT "page_hours_slot_ck" CHECK(slot IN (0, 1)),
	CONSTRAINT "page_hours_opens_ck" CHECK(opens GLOB '[0-2][0-9]:[0-5][0-9]'),
	CONSTRAINT "page_hours_closes_ck" CHECK(closes GLOB '[0-2][0-9]:[0-5][0-9]'),
	CONSTRAINT "page_hours_order_ck" CHECK(closes > opens)
);
--> statement-breakpoint
CREATE TABLE `page_landmark` (
	`page_id` text NOT NULL,
	`relation` text NOT NULL,
	`kind` text NOT NULL,
	`name` text NOT NULL,
	`say` text NOT NULL,
	PRIMARY KEY(`page_id`, `relation`),
	FOREIGN KEY (`page_id`) REFERENCES `page`(`id`) ON UPDATE no action ON DELETE cascade,
	CONSTRAINT "page_landmark_relation_ck" CHECK(relation IN ('face', 'gauche', 'droite'))
);
--> statement-breakpoint
CREATE TABLE `page_service` (
	`id` text PRIMARY KEY NOT NULL,
	`page_id` text NOT NULL,
	`position` integer NOT NULL,
	`name` text NOT NULL,
	`detail` text DEFAULT '' NOT NULL,
	`price` integer NOT NULL,
	`minutes` integer,
	`media_id` text,
	FOREIGN KEY (`page_id`) REFERENCES `page`(`id`) ON UPDATE no action ON DELETE cascade,
	FOREIGN KEY (`media_id`) REFERENCES `media`(`id`) ON UPDATE no action ON DELETE set null,
	CONSTRAINT "page_service_position_ck" CHECK(position BETWEEN 0 AND 29),
	CONSTRAINT "page_service_name_ck" CHECK(length(name) BETWEEN 1 AND 80),
	CONSTRAINT "page_service_price_ck" CHECK(price >= 0),
	CONSTRAINT "page_service_minutes_ck" CHECK(minutes > 0)
);
--> statement-breakpoint
CREATE UNIQUE INDEX `page_service_position_uq` ON `page_service` (`page_id`,`position`);--> statement-breakpoint
CREATE TABLE `page_slug_history` (
	`slug` text PRIMARY KEY NOT NULL,
	`page_id` text NOT NULL,
	`replaced_at` integer NOT NULL,
	FOREIGN KEY (`page_id`) REFERENCES `page`(`id`) ON UPDATE no action ON DELETE cascade
);
--> statement-breakpoint
CREATE INDEX `page_slug_history_page_idx` ON `page_slug_history` (`page_id`);--> statement-breakpoint
CREATE TABLE `page_social` (
	`page_id` text NOT NULL,
	`network` text NOT NULL,
	`url` text NOT NULL,
	PRIMARY KEY(`page_id`, `network`),
	FOREIGN KEY (`page_id`) REFERENCES `page`(`id`) ON UPDATE no action ON DELETE cascade,
	CONSTRAINT "page_social_network_ck" CHECK(network IN ('instagram', 'facebook', 'tiktok', 'linkedin', 'x', 'youtube')),
	CONSTRAINT "page_social_url_ck" CHECK(url LIKE 'https://%')
);
--> statement-breakpoint
CREATE TABLE `plan` (
	`code` text PRIMARY KEY NOT NULL,
	`name` text NOT NULL,
	`limits` text NOT NULL,
	CONSTRAINT "plan_limits_ck" CHECK(json_valid(limits))
);
--> statement-breakpoint
CREATE TABLE `report` (
	`id` text PRIMARY KEY NOT NULL,
	`page_id` text NOT NULL,
	`reason` text NOT NULL,
	`detail` text DEFAULT '' NOT NULL,
	`contact_email` text,
	`status` text DEFAULT 'open' NOT NULL,
	`decision` text,
	`handled_by` text,
	`created_at` integer NOT NULL,
	`handled_at` integer,
	FOREIGN KEY (`page_id`) REFERENCES `page`(`id`) ON UPDATE no action ON DELETE cascade,
	FOREIGN KEY (`handled_by`) REFERENCES `user`(`id`) ON UPDATE no action ON DELETE set null,
	CONSTRAINT "report_reason_ck" CHECK(reason IN ('phishing', 'scam', 'illegal', 'impersonation', 'other')),
	CONSTRAINT "report_detail_ck" CHECK(length(detail) <= 2000),
	CONSTRAINT "report_status_ck" CHECK(status IN ('open', 'dismissed', 'actioned'))
);
--> statement-breakpoint
CREATE INDEX `report_open_idx` ON `report` (`created_at`) WHERE status = 'open';--> statement-breakpoint
CREATE INDEX `report_page_idx` ON `report` (`page_id`);--> statement-breakpoint
CREATE TABLE `session` (
	`id` text PRIMARY KEY NOT NULL,
	`user_id` text NOT NULL,
	`token` text NOT NULL,
	`expires_at` integer NOT NULL,
	`ip_address` text,
	`user_agent` text,
	`impersonated_by` text,
	`active_organization_id` text,
	`created_at` integer NOT NULL,
	`updated_at` integer NOT NULL,
	FOREIGN KEY (`user_id`) REFERENCES `user`(`id`) ON UPDATE no action ON DELETE cascade,
	FOREIGN KEY (`impersonated_by`) REFERENCES `user`(`id`) ON UPDATE no action ON DELETE set null
);
--> statement-breakpoint
CREATE UNIQUE INDEX `session_token_uq` ON `session` (`token`);--> statement-breakpoint
CREATE INDEX `session_user_idx` ON `session` (`user_id`);--> statement-breakpoint
CREATE TABLE `short_link` (
	`code` text PRIMARY KEY NOT NULL,
	`page_id` text NOT NULL,
	`created_by` text,
	`channel` text DEFAULT 'link' NOT NULL,
	`utm_source` text,
	`utm_medium` text,
	`utm_campaign` text,
	`utm_content` text,
	`active` integer DEFAULT true NOT NULL,
	`expires_at` integer,
	`qr_style` text,
	`created_at` integer NOT NULL,
	FOREIGN KEY (`page_id`) REFERENCES `page`(`id`) ON UPDATE no action ON DELETE cascade,
	FOREIGN KEY (`created_by`) REFERENCES `user`(`id`) ON UPDATE no action ON DELETE set null,
	CONSTRAINT "short_link_code_ck" CHECK(length(code) BETWEEN 6 AND 12),
	CONSTRAINT "short_link_channel_ck" CHECK(channel IN ('qr', 'link', 'social', 'print', 'other')),
	CONSTRAINT "short_link_qr_style_ck" CHECK(qr_style IS NULL OR json_valid(qr_style))
);
--> statement-breakpoint
CREATE INDEX `short_link_page_idx` ON `short_link` (`page_id`);--> statement-breakpoint
CREATE TABLE `stat_daily` (
	`page_id` text NOT NULL,
	`day` text NOT NULL,
	`metric` text NOT NULL,
	`dimension` text DEFAULT '' NOT NULL,
	`value` integer DEFAULT 0 NOT NULL,
	PRIMARY KEY(`page_id`, `day`, `metric`, `dimension`),
	FOREIGN KEY (`page_id`) REFERENCES `page`(`id`) ON UPDATE no action ON DELETE cascade,
	CONSTRAINT "stat_daily_day_ck" CHECK(day GLOB '[0-9][0-9][0-9][0-9]-[0-9][0-9]-[0-9][0-9]')
) WITHOUT ROWID;
--> statement-breakpoint
CREATE TABLE `two_factor` (
	`id` text PRIMARY KEY NOT NULL,
	`user_id` text NOT NULL,
	`secret` text NOT NULL,
	`backup_codes` text NOT NULL,
	`verified` integer DEFAULT true,
	`failed_verification_count` integer DEFAULT 0,
	`locked_until` integer,
	FOREIGN KEY (`user_id`) REFERENCES `user`(`id`) ON UPDATE no action ON DELETE cascade
);
--> statement-breakpoint
CREATE INDEX `two_factor_user_idx` ON `two_factor` (`user_id`);--> statement-breakpoint
CREATE INDEX `two_factor_secret_idx` ON `two_factor` (`secret`);--> statement-breakpoint
CREATE TABLE `user` (
	`id` text PRIMARY KEY NOT NULL,
	`name` text NOT NULL,
	`email` text NOT NULL,
	`email_verified` integer DEFAULT false NOT NULL,
	`image` text,
	`role` text DEFAULT 'user' NOT NULL,
	`banned` integer DEFAULT false NOT NULL,
	`ban_reason` text,
	`ban_expires` integer,
	`two_factor_enabled` integer DEFAULT false NOT NULL,
	`created_at` integer NOT NULL,
	`updated_at` integer NOT NULL,
	CONSTRAINT "user_role_ck" CHECK(role IN ('user', 'support', 'moderator', 'superadmin'))
);
--> statement-breakpoint
CREATE UNIQUE INDEX `user_email_uq` ON `user` (lower("email"));--> statement-breakpoint
CREATE TABLE `verification` (
	`id` text PRIMARY KEY NOT NULL,
	`identifier` text NOT NULL,
	`value` text NOT NULL,
	`expires_at` integer NOT NULL,
	`created_at` integer NOT NULL,
	`updated_at` integer NOT NULL
);
--> statement-breakpoint
CREATE INDEX `verification_identifier_idx` ON `verification` (`identifier`);