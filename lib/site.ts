export const siteUrl = process.env.NEXT_PUBLIC_SITE_URL ?? 'https://nurul-ar-bag.example';

export const company = {
  thaiName: 'บริษัท นูรุล อา แบ็ก จำกัด',
  englishName: 'NURUL AR BAG Co., Ltd.',
  owner: 'นส.นูรุลอาซีรัณย์ เจ๊ะแม',
  registrationNumber: '0905569009517',
  email: 'Arbag005@hotmail.com',
  phone: '0934296332',
  address: 'เลขที่ 2 ซอย 8 ถนนเทศาพัฒนา ตำบลหาดใหญ่ อำเภอหาดใหญ่ จังหวัดสงขลา',
  shortAddress: 'หาดใหญ่, สงขลา',
};

export const siteMetadata = {
  title: 'NURUL AR BAG | กระเป๋าที่เข้ากับทุกวัน',
  description: 'แคตตาล็อกกระเป๋าแฟชั่น กระเป๋าถือ กระเป๋าสะพาย กระเป๋าสตางค์ กระเป๋าเป้ และกระเป๋าผ้าจาก NURUL AR BAG',
};

export const categoryLabels = {
  all: 'ทุกใบ',
  shoulder: 'สะพาย',
  backpack: 'เป้',
  anello: 'ไลฟ์สไตล์',
  utility: 'อเนกประสงค์',
} as const;
