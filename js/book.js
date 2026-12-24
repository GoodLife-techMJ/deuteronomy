// 這一卷書的基本資料：書名、存檔名稱、封面經文、前面幾卷書的入口
export const BOOK = {
  name: '申命記',
  chapterCount: 34,
  saveKey: 'deuteronomy-journey',
  cover: { text: '我將生死禍福陳明在你面前，所以你要揀選生命', ref: '申命記 30:19' }, // 信望愛站 FHL和合本
  closing: '申命記三十四章，到這裡走完了',
  companions: [
    { label: '創世記', url: 'https://goodlife-techmj.github.io/genesis/' },
    { label: '出埃及記', url: 'https://goodlife-techmj.github.io/exodus/' },
  ],
};
