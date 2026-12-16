import type { Category } from '../api/api'

/** Written out in full, so that the classes are generated; the API keeps a number from 1. */
const SERIES = [
  {
    fill: 'fill-series-1',
    stroke: 'stroke-series-1',
    text: 'text-series-1',
    soft: 'bg-series-1/15',
    solid: 'bg-series-1',
  },
  {
    fill: 'fill-series-2',
    stroke: 'stroke-series-2',
    text: 'text-series-2',
    soft: 'bg-series-2/15',
    solid: 'bg-series-2',
  },
  {
    fill: 'fill-series-3',
    stroke: 'stroke-series-3',
    text: 'text-series-3',
    soft: 'bg-series-3/15',
    solid: 'bg-series-3',
  },
  {
    fill: 'fill-series-4',
    stroke: 'stroke-series-4',
    text: 'text-series-4',
    soft: 'bg-series-4/15',
    solid: 'bg-series-4',
  },
  {
    fill: 'fill-series-5',
    stroke: 'stroke-series-5',
    text: 'text-series-5',
    soft: 'bg-series-5/15',
    solid: 'bg-series-5',
  },
  {
    fill: 'fill-series-6',
    stroke: 'stroke-series-6',
    text: 'text-series-6',
    soft: 'bg-series-6/15',
    solid: 'bg-series-6',
  },
  {
    fill: 'fill-series-7',
    stroke: 'stroke-series-7',
    text: 'text-series-7',
    soft: 'bg-series-7/15',
    solid: 'bg-series-7',
  },
  {
    fill: 'fill-series-8',
    stroke: 'stroke-series-8',
    text: 'text-series-8',
    soft: 'bg-series-8/15',
    solid: 'bg-series-8',
  },
  {
    fill: 'fill-series-9',
    stroke: 'stroke-series-9',
    text: 'text-series-9',
    soft: 'bg-series-9/15',
    solid: 'bg-series-9',
  },
  {
    fill: 'fill-series-10',
    stroke: 'stroke-series-10',
    text: 'text-series-10',
    soft: 'bg-series-10/15',
    solid: 'bg-series-10',
  },
  {
    fill: 'fill-series-11',
    stroke: 'stroke-series-11',
    text: 'text-series-11',
    soft: 'bg-series-11/15',
    solid: 'bg-series-11',
  },
  {
    fill: 'fill-series-12',
    stroke: 'stroke-series-12',
    text: 'text-series-12',
    soft: 'bg-series-12/15',
    solid: 'bg-series-12',
  },
  {
    fill: 'fill-series-13',
    stroke: 'stroke-series-13',
    text: 'text-series-13',
    soft: 'bg-series-13/15',
    solid: 'bg-series-13',
  },
  {
    fill: 'fill-series-14',
    stroke: 'stroke-series-14',
    text: 'text-series-14',
    soft: 'bg-series-14/15',
    solid: 'bg-series-14',
  },
  {
    fill: 'fill-series-15',
    stroke: 'stroke-series-15',
    text: 'text-series-15',
    soft: 'bg-series-15/15',
    solid: 'bg-series-15',
  },
  {
    fill: 'fill-series-16',
    stroke: 'stroke-series-16',
    text: 'text-series-16',
    soft: 'bg-series-16/15',
    solid: 'bg-series-16',
  },
  {
    fill: 'fill-series-17',
    stroke: 'stroke-series-17',
    text: 'text-series-17',
    soft: 'bg-series-17/15',
    solid: 'bg-series-17',
  },
  {
    fill: 'fill-series-18',
    stroke: 'stroke-series-18',
    text: 'text-series-18',
    soft: 'bg-series-18/15',
    solid: 'bg-series-18',
  },
]

const NONE = {
  fill: 'fill-muted-foreground',
  stroke: 'stroke-muted-foreground',
  text: 'text-muted-foreground',
  soft: 'bg-muted',
  solid: 'bg-muted-foreground',
}

/** The colour a category keeps, the same on every page. No category is grey. */
export const getCategoryColor = (category?: Pick<Category, 'color'>) =>
  SERIES[(category?.color ?? 0) - 1] ?? NONE

/** The numbers a person chooses from. */
export const CATEGORY_COLOR_NUMBERS = SERIES.map((_, index) => index + 1)
