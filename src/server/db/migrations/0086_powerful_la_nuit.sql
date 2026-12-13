PRAGMA foreign_keys=OFF;--> statement-breakpoint
BEGIN TRANSACTION;

CREATE TABLE `__new_media` (
    `id` text NOT NULL PRIMARY KEY,
    `title` text NOT NULL,
	`media_type` text NOT NULL,
    `original_title` text NOT NULL,
    `overview` text NOT NULL,
    `poster_path` text,
	`in_production` text,
	`status` text,
    `rating` integer,
    `seasons` integer,
    `episodes` integer,
    `episode_run_time` integer,
    `runtime` integer,
    `release_date` text,
    `finished_date` text,
    `origin_country` text,
    `creators` text,
    `backdrop_path` text,
    `characters` text,
    `created_at` timestamp NOT NULL,
    `updated_at` timestamp NOT NULL
);

INSERT INTO `__new_media` (
	`id`, `title`, `media_type`, `original_title`, `overview`, `poster_path`, `in_production`, `status`, 
	`rating`, `seasons`, `episodes`, `episode_run_time`, `runtime`, `release_date`, `finished_date`, 
	`origin_country`, `creators`, `backdrop_path`, `characters`, `created_at`, `updated_at` 
)
SELECT 
    CAST(`id` AS TEXT) || '_series', 
    `title`, 'series', `original_title`, `overview`, `poster_path`, `in_production`, `status`, 
	`rating`, `seasons`, `episodes`, `episode_run_time`, `runtime`, `release_date`, `finished_date`, 
	`origin_country`, `creators`, `backdrop_path`, `characters`, `created_at`, `updated_at` 
FROM `media`;


CREATE TABLE `__new_media_user` (
    `media_id` text NOT NULL,
    `user_id` integer NOT NULL,
    `user_rating` integer,
    `user_review` text,
    `status` text NOT NULL,
    PRIMARY KEY(`media_id`, `user_id`)
);

INSERT INTO `__new_media_user` (`media_id`, `user_id`, `user_rating`, `user_review`, `status`)
SELECT 
    CAST(`media_id` AS TEXT) || '_series', 
    `user_id`, `user_rating`, `user_review`, `status` 
FROM `media_user`;


CREATE TABLE `__new_media_genres` (
    `media_id` text NOT NULL,
    `genre_id` integer NOT NULL,
    PRIMARY KEY(`media_id`, `genre_id`)
);

INSERT INTO `__new_media_genres` (`media_id`, `genre_id`)
SELECT 
    CAST(`media_id` AS TEXT) || '_series', 
    `genre_id` 
FROM `media_genres`;


DROP TABLE `media_genres`;
DROP TABLE `media_user`;
DROP TABLE `media`;

ALTER TABLE `__new_media` RENAME TO `media`;
ALTER TABLE `__new_media_user` RENAME TO `media_user`;
ALTER TABLE `__new_media_genres` RENAME TO `media_genres`;

COMMIT;