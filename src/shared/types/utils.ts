export type WithRequired<T, TFields extends keyof T> = T & { [Property in TFields]-?: T[Property] }

export type NonUndefined<T> = T extends undefined ? never : T

export type WithNonNullable<T, TFields extends keyof T> = {
  [Key in keyof T]: Key extends TFields ? NonNullable<T[Key]> : T[Key]
}

export type WithNullable<T> = {
  [P in keyof T]: T[P] extends object ? WithNullable<T[P]> | null : T[P] | null
}
