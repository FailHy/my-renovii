
import { pgTable, text, timestamp, integer, real, boolean, uuid } from 'drizzle-orm/pg-core'
import { relations } from 'drizzle-orm'

// Table User
export const users = pgTable('user', {
  id: uuid('id').defaultRandom().primaryKey(),
  nama: text('nama').notNull(),
  email: text('email').unique(),
  password: text('password').notNull(),
  alamat: text('alamat'),
  telpon: text('telpon'),
  role: text('role').notNull(), // "admin", "mandor", "pelanggan"
  createdAt: timestamp('created_at').defaultNow().notNull(),
  updatedAt: timestamp('updated_at').defaultNow().notNull(),
})

// Table Projek
export const projeks = pgTable('projek', {
  id: uuid('id').defaultRandom().primaryKey(),
  userId: uuid('user_id').notNull().references(() => users.id, { onDelete: 'cascade' }),
  status: text('status').notNull(), // "Perencanaan", "Dalam Progress", "Selesai", "Dibatalkan"
  nama: text('nama').notNull(),
  deskripsi: text('deskripsi').notNull(),
  gambar: text('gambar'),
  alamat: text('alamat').notNull(),
  telpon: text('telpon'),
  mulai: timestamp('mulai').notNull(),
  selesai: timestamp('selesai'),
  progress: integer('progress').default(0).notNull(),
  lastUpdate: timestamp('last_update').defaultNow().notNull(),
  createdAt: timestamp('created_at').defaultNow().notNull(),
  updatedAt: timestamp('updated_at').defaultNow().notNull(),
})

// Table Milestone
export const milestones = pgTable('milestone', {
  id: uuid('id').defaultRandom().primaryKey(),
  userId: uuid('user_id').notNull().references(() => users.id, { onDelete: 'cascade' }),
  proyekId: uuid('proyek_id').notNull().references(() => projeks.id, { onDelete: 'cascade' }),
  status: text('status').notNull(), // "Selesai", "Dalam Progress", "Belum Dimulai"
  nama: text('nama').notNull(),
  deskripsi: text('deskripsi').notNull(),
  gambar: text('gambar'),
  telpon: text('telpon'),
  progress: integer('progress').default(0).notNull(),
  mulai: timestamp('mulai').notNull(),
  selesai: timestamp('selesai'),
  createdAt: timestamp('created_at').defaultNow().notNull(),
  updatedAt: timestamp('updated_at').defaultNow().notNull(),
})

// Table BahanHarian
export const bahanHarians = pgTable('bahan_harian', {
  id: uuid('id').defaultRandom().primaryKey(),
  userId: uuid('user_id').notNull().references(() => users.id, { onDelete: 'cascade' }),
  proyekId: uuid('proyek_id').notNull().references(() => projeks.id, { onDelete: 'cascade' }),
  milestoneId: uuid('milestone_id').references(() => milestones.id, { onDelete: 'set null' }),
  status: text('status').notNull(), // "Digunakan", "Sisa", "Rusak"
  nama: text('nama').notNull(),
  deskripsi: text('deskripsi'),
  gambar: text('gambar'),
  harga: real('harga').notNull(),
  kuantitas: real('kuantitas').default(1).notNull(),
  satuan: text('satuan').notNull(), // "kg", "meter", "buah", "liter"
  mulai: timestamp('mulai').defaultNow().notNull(),
  selesai: timestamp('selesai'),
  createdAt: timestamp('created_at').defaultNow().notNull(),
  updatedAt: timestamp('updated_at').defaultNow().notNull(),
})

// Table Artikel
export const artikels = pgTable('artikel', {
  id: uuid('id').defaultRandom().primaryKey(),
  judul: text('judul').notNull(),
  konten: text('konten').notNull(),
  author: text('author').notNull(),
  authorId: uuid('author_id').references(() => users.id, { onDelete: 'set null' }),
  alamat: text('alamat'),
  posting: timestamp('posting').defaultNow().notNull(),
  perbarui: timestamp('perbarui').defaultNow().notNull(),
  createdAt: timestamp('created_at').defaultNow().notNull(),
  updatedAt: timestamp('updated_at').defaultNow().notNull(),
})

// Table Portfolio
export const portfolios = pgTable('portfolio', {
  id: uuid('id').defaultRandom().primaryKey(),
  proyekId: uuid('proyek_id').notNull().unique().references(() => projeks.id, { onDelete: 'cascade' }),
  name: text('name').notNull(),
  client: text('client').notNull(),
  location: text('location').notNull(),
  category: text('category').notNull(),
  duration: text('duration').notNull(),
  completedDate: text('completed_date').notNull(),
  description: text('description').notNull(),
  imageUrl: text('image_url'),
  publish: timestamp('publish').defaultNow().notNull(),
  status: boolean('status').default(true).notNull(),
  createdAt: timestamp('created_at').defaultNow().notNull(),
  updatedAt: timestamp('updated_at').defaultNow().notNull(),
})

// Table Testimoni
export const testimonis = pgTable('testimoni', {
  id: uuid('id').defaultRandom().primaryKey(),
  proyekId: uuid('proyek_id').notNull().unique().references(() => projeks.id, { onDelete: 'cascade' }),
  userId: uuid('user_id').notNull().references(() => users.id, { onDelete: 'cascade' }),
  komentar: text('komentar').notNull(),
  rating: integer('rating').notNull(), // 1-5
  posting: timestamp('posting').defaultNow().notNull(),
  createdAt: timestamp('created_at').defaultNow().notNull(),
  updatedAt: timestamp('updated_at').defaultNow().notNull(),
})

// Relations
export const usersRelations = relations(users, ({ many }) => ({
  projeks: many(projeks),
  artikels: many(artikels),
  testimonis: many(testimonis),
  milestones: many(milestones),
  bahanHarians: many(bahanHarians),
}))

export const projeksRelations = relations(projeks, ({ one, many }) => ({
  user: one(users, {
    fields: [projeks.userId],
    references: [users.id],
  }),
  milestones: many(milestones),
  portfolio: one(portfolios),
  testimoni: one(testimonis),
  bahanHarians: many(bahanHarians),
}))

export const milestonesRelations = relations(milestones, ({ one, many }) => ({
  user: one(users, {
    fields: [milestones.userId],
    references: [users.id],
  }),
  projek: one(projeks, {
    fields: [milestones.proyekId],
    references: [projeks.id],
  }),
  bahanHarians: many(bahanHarians),
}))

export const bahanHariansRelations = relations(bahanHarians, ({ one }) => ({
  user: one(users, {
    fields: [bahanHarians.userId],
    references: [users.id],
  }),
  projek: one(projeks, {
    fields: [bahanHarians.proyekId],
    references: [projeks.id],
  }),
  milestone: one(milestones, {
    fields: [bahanHarians.milestoneId],
    references: [milestones.id],
  }),
}))

export const portfoliosRelations = relations(portfolios, ({ one }) => ({
  projek: one(projeks, {
    fields: [portfolios.proyekId],
    references: [projeks.id],
  }),
}))

export const testimonisRelations = relations(testimonis, ({ one }) => ({
  projek: one(projeks, {
    fields: [testimonis.proyekId],
    references: [projeks.id],
  }),
  user: one(users, {
    fields: [testimonis.userId],
    references: [users.id],
  }),
}))

export const artikelsRelations = relations(artikels, ({ one }) => ({
  user: one(users, {
    fields: [artikels.authorId],
    references: [users.id],
  }),
}))