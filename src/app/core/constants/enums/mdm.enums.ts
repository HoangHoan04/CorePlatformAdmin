/**
 * - Mã dùng chung của danh mục MDM — khớp ràng buộc CHECK trong database. Mã là dữ liệu;
 * - tên hiển thị lấy từ khóa dịch. Khóa được ghi tường minh (không ghép chuỗi) để "Đồng bộ khóa" quét được.
 */

type KeyMap<TKey extends string | number> = Record<TKey, string>;

function defineKeyMap<TMap extends Record<string, string>>(map: TMap) {
  type Code = keyof TMap & string;
  const keys = Object.keys(map) as Code[];
  const getKey = (code?: string | null): string =>
    code && code in map ? map[code as Code] : (code ?? '');

  return { map, keys, getKey };
}

function defineNumberKeyMap<TMap extends Record<number, string>>(map: TMap) {
  type NumKey = keyof TMap & number;
  const values = Object.keys(map).map(Number) as NumKey[];
  const getKey = (value?: number | null): string =>
    value != null && value in map ? map[value as NumKey] : String(value ?? '');

  return { map, values, getKey };
}

// 1. Vị trí ký hiệu tiền tệ (currencies.symbol_position)
const symbolPosition = defineKeyMap({
  PREFIX: 'enums.symbolPosition.PREFIX',
  SUFFIX: 'enums.symbolPosition.SUFFIX',
} as const);
export const SYMBOL_POSITION_KEYS = symbolPosition.map;
export type SymbolPosition = keyof typeof SYMBOL_POSITION_KEYS;
export const SYMBOL_POSITIONS = symbolPosition.keys;
export const symbolPositionKey = symbolPosition.getKey;

// 2. Loại tỷ giá (exchange_rates.rate_type)
const exchangeRateType = defineKeyMap({
  BUY_CASH: 'enums.exchangeRateType.BUY_CASH',
  BUY_TRANSFER: 'enums.exchangeRateType.BUY_TRANSFER',
  SELL: 'enums.exchangeRateType.SELL',
  TRANSFER: 'enums.exchangeRateType.TRANSFER',
  CENTRAL: 'enums.exchangeRateType.CENTRAL',
  ACCOUNTING: 'enums.exchangeRateType.ACCOUNTING',
} as const);
export const EXCHANGE_RATE_TYPE_KEYS = exchangeRateType.map;
export type ExchangeRateType = keyof typeof EXCHANGE_RATE_TYPE_KEYS;
export const EXCHANGE_RATE_TYPES = exchangeRateType.keys;
export const exchangeRateTypeKey = exchangeRateType.getKey;

// 3. Loại đơn vị hành chính (administrative_units.unit_type)
const adminUnitType = defineKeyMap({
  CENTRAL_CITY: 'enums.adminUnitType.CENTRAL_CITY',
  PROVINCE: 'enums.adminUnitType.PROVINCE',
  DISTRICT: 'enums.adminUnitType.DISTRICT',
  URBAN_DISTRICT: 'enums.adminUnitType.URBAN_DISTRICT',
  TOWN: 'enums.adminUnitType.TOWN',
  PROVINCIAL_CITY: 'enums.adminUnitType.PROVINCIAL_CITY',
  WARD: 'enums.adminUnitType.WARD',
  COMMUNE: 'enums.adminUnitType.COMMUNE',
  TOWNSHIP: 'enums.adminUnitType.TOWNSHIP',
  SPECIAL_ZONE: 'enums.adminUnitType.SPECIAL_ZONE',
} as const);
export const ADMIN_UNIT_TYPE_KEYS = adminUnitType.map;
export type AdminUnitType = keyof typeof ADMIN_UNIT_TYPE_KEYS;
export const ADMIN_UNIT_TYPES = adminUnitType.keys;
export const adminUnitTypeKey = adminUnitType.getKey;

// 4. Cấp đơn vị hành chính: 1 = tỉnh, 2 = huyện / xã (mô hình 2 cấp), 3 = xã (mô hình 3 cấp)
const adminUnitLevel = defineNumberKeyMap({
  1: 'enums.adminUnitLevel.level1',
  2: 'enums.adminUnitLevel.level2',
  3: 'enums.adminUnitLevel.level3',
} as const);
export const ADMIN_UNIT_LEVEL_KEYS: KeyMap<number> = adminUnitLevel.map;
export const ADMIN_UNIT_LEVELS = adminUnitLevel.values;
export const adminUnitLevelKey = adminUnitLevel.getKey;

// 5. Hình thức thay đổi địa giới (administrative_unit_mappings.mapping_type)
const adminUnitMappingType = defineKeyMap({
  MERGE: 'enums.adminUnitMappingType.MERGE',
  SPLIT: 'enums.adminUnitMappingType.SPLIT',
  RENAME: 'enums.adminUnitMappingType.RENAME',
  PARTIAL: 'enums.adminUnitMappingType.PARTIAL',
} as const);
export const ADMIN_UNIT_MAPPING_TYPE_KEYS = adminUnitMappingType.map;
export type AdminUnitMappingType = keyof typeof ADMIN_UNIT_MAPPING_TYPE_KEYS;
export const ADMIN_UNIT_MAPPING_TYPES = adminUnitMappingType.keys;
export const adminUnitMappingTypeKey = adminUnitMappingType.getKey;

// 6. Cách tính thuế (tax_rates.calc_method)
const taxCalcMethod = defineKeyMap({
  PERCENT: 'enums.taxCalcMethod.PERCENT',
  NOT_SUBJECT: 'enums.taxCalcMethod.NOT_SUBJECT',
  NOT_DECLARED: 'enums.taxCalcMethod.NOT_DECLARED',
  EXEMPT: 'enums.taxCalcMethod.EXEMPT',
} as const);
export const TAX_CALC_METHOD_KEYS = taxCalcMethod.map;
export type TaxCalcMethod = keyof typeof TAX_CALC_METHOD_KEYS;
export const TAX_CALC_METHODS = taxCalcMethod.keys;
export const taxCalcMethodKey = taxCalcMethod.getKey;
