export function generateUUID(): string {
  return crypto.randomUUID();
}

export function generateShortUUID(): string {
  return generateUUID().split('-')[0] + '-' + generateUUID().split('-')[1];
}

export function generateNanoID(size: number = 21): string {
  const alphabet = 'ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789_-';
  const bytes = new Uint8Array(size);
  crypto.getRandomValues(bytes);
  return Array.from(bytes, b => alphabet[b % 62]).join('');
}

export function generateULID(): string {
  const TIME_LEN = 10;
  const RANDOM_LEN = 16;
  const CHARS = '0123456789ABCDEFGHJKMNPQRSTVWXYZ';
  const time = Date.now();
  let timeStr = '';
  let t = time;
  for (let i = TIME_LEN - 1; i >= 0; i--) {
    timeStr = CHARS[t % 32] + timeStr;
    t = Math.floor(t / 32);
  }
  const random = new Uint8Array(RANDOM_LEN);
  crypto.getRandomValues(random);
  const randomStr = Array.from(random, b => CHARS[b % 32]).join('');
  return timeStr + randomStr;
}

export type UUIDFormat = 'uuid4' | 'short' | 'nanoid' | 'ulid';

export const formats = [
  { id: 'uuid4' as UUIDFormat, name: 'UUID v4', example: '550e8400-e29b-41d4-a716-446655440000' },
  { id: 'short' as UUIDFormat, name: 'Short UUID', example: '550e8400-e29b' },
  { id: 'nanoid' as UUIDFormat, name: 'Nano ID', example: 'V1StGXR8_Z5jdHi6B-myT' },
  { id: 'ulid' as UUIDFormat, name: 'ULID', example: '01ARZ3NDEKTSV4RRFFQ69G5FAV' },
];

export function generate(format: UUIDFormat): string {
  switch (format) {
    case 'uuid4': return generateUUID();
    case 'short': return generateShortUUID();
    case 'nanoid': return generateNanoID();
    case 'ulid': return generateULID();
  }
}

export function generateBatch(format: UUIDFormat, count: number): string[] {
  return Array.from({ length: count }, () => generate(format));
}