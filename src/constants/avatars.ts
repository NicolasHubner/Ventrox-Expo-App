import {
  Avatar1,
  Avatar2,
  Avatar3,
  Avatar4,
  Avatar5,
  Avatar6,
  Avatar7,
  Avatar8,
} from '@assets';

export type AvatarId = 'A1' | 'A2' | 'A3' | 'A4' | 'A5' | 'A6' | 'A7' | 'A8';

export const AVATAR_NAMES = [
  'avatar-1',
  'avatar-2',
  'avatar-3',
  'avatar-4',
  'avatar-5',
  'avatar-6',
  'avatar-7',
  'avatar-8',
] as const;

export const AVATAR_COMPONENTS = {
  'avatar-1': Avatar1,
  'avatar-2': Avatar2,
  'avatar-3': Avatar3,
  'avatar-4': Avatar4,
  'avatar-5': Avatar5,
  'avatar-6': Avatar6,
  'avatar-7': Avatar7,
  'avatar-8': Avatar8,
};

export const AVATAR_ID_MAP: Record<(typeof AVATAR_NAMES)[number], AvatarId> = {
  'avatar-1': 'A1',
  'avatar-2': 'A2',
  'avatar-3': 'A3',
  'avatar-4': 'A4',
  'avatar-5': 'A5',
  'avatar-6': 'A6',
  'avatar-7': 'A7',
  'avatar-8': 'A8',
};
