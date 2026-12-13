import { relations, sql } from "drizzle-orm";
import { pgEnum } from "drizzle-orm/pg-core";
import { sqliteTable, text, integer, check, primaryKey } from "drizzle-orm/sqlite-core";


export const user = sqliteTable('user', {
        id: integer('id').primaryKey(),
        email: text('email').notNull().unique(),
        passwordHash: text('password_hash').notNull(),
        createdAt: integer('created_at', { mode: "timestamp" })
            .notNull()
            .default(new Date()),
        updatedAt: integer('updated_at', { mode: "timestamp" })
            .notNull()
            .default(new Date()) 
    }, (table) => check('email', sql`${table.email} LIKE %@%.%`)
)
export const statusEnum = pgEnum('status', ['saved', 'finished', 'dropped'])

export const userMedia = sqliteTable('media_user', {
    mediaId: integer('media_id').notNull().references(() => media.id, {onDelete: 'cascade'}),
    userId: integer('user_id').notNull().references(() => user.id, {onDelete: 'cascade'}),
    userRating: integer('user_rating'),
    userReview: text('user_review'),
    status: statusEnum().notNull().default('saved'),
}, (t) => ({
    pk:primaryKey({columns: [t.mediaId, t.userId]})
}))


export const userMediaRelations = relations(userMedia, ({ one }) => ({
  media: one(media, { fields: [userMedia.mediaId], references: [media.id] }),
}));


export const genres = sqliteTable('genres', {
        id : integer('id').primaryKey(),
        name: text('name').notNull(),
        createdAt: integer('created_at', { mode: "timestamp" })
            .notNull()
            .default(new Date()),
        updatedAt: integer('updated_at', { mode: "timestamp" })
            .notNull()
            .default(new Date()) 
    }
)

export const media = sqliteTable('media', {
        id: text('id').primaryKey(),
        mediaType : text('media_type').notNull().default('series'),
        title: text('title').notNull(),
        originalTitle: text('original_title').notNull(),
        overview: text('overview').notNull(),
        inProduction: text('in_production'),
        status: text('status'),
        posterPath: text('poster_path'),
        rating: integer('rating'),
        seasons: integer('seasons'),
        episodes: integer('episodes'),
        episodeRunTime: integer('episode_run_time'),
        runtime: integer('runtime'),
        releaseDate: text('release_date'),
        finishedDate: text('finished_date'),
        originCountry: text('origin_country'),
        creators: text('creators', {mode: 'json'}),
        backdropPath: text('backdrop_path'),
        characters: text('characters', {mode: 'json'}),
        createdAt: integer('created_at', { mode: "timestamp" })
            .notNull()
            .default(new Date()),
        updatedAt: integer('updated_at', { mode: "timestamp" })
            .notNull()
            .default(new Date()) 
    }
)

export const mediaGenres = sqliteTable('media_genres', {
    mediaId: integer('media_id').notNull().references(() => media.id, {onDelete: 'cascade'}),
    genreId: integer('genre_id').notNull().references(() => genres.id, {onDelete: 'cascade'}),
}, (t) => ({
    pk:primaryKey({columns: [t.mediaId, t.genreId]})
}))

export const mediaRelations = relations(media, ({ many }) => ({
  mediaGenres: many(mediaGenres),
  userMedia: many(userMedia)
}))

export const genresRelations = relations(genres, ({ many }) => ({
  mediaGenres: many(mediaGenres),
}))

export const mediaGenresRelations = relations(mediaGenres, ({ one }) => ({
  media: one(media, { fields: [mediaGenres.mediaId], references: [media.id] }),
  genre: one(genres, { fields: [mediaGenres.genreId], references: [genres.id] }),
}))

export const people = sqliteTable('people', {
        id: integer('id').primaryKey(),
        name: text('name').notNull(),
        originalName: text('original_name'),
        biography: text('biography'),
        profilePath: text('profile_path'),
        alsoKnownAs: text('also_known_as', {mode: 'json'}),
        knownFor: text('known_for'),
        birthplace: text('birthplace'),
        birthday: text('birthday'),
        createdAt: integer('created_at', { mode: "timestamp" })
            .notNull()
            .default(new Date()),
        updatedAt: integer('updated_at', { mode: "timestamp" })
            .notNull()
            .default(new Date()) 
    }
)

