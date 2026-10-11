import { defineType, defineField, defineArrayMember } from "sanity";
export const artworkType = defineType({
  name: "artwork",
  title: "作品／Instagram 圖庫",
  type: "document",
  fields: [
    defineField({
      name: "title",
      title: "作品名稱",
      type: "string",
      validation: (r) => r.required(),
    }),
    defineField({ name: "titleEn", title: "英文名稱（選填）", type: "string" }),
    defineField({
      name: "slug",
      title: "作品網址",
      type: "slug",
      options: { source: "title" },
      validation: (r) => r.required(),
    }),
    defineField({
      name: "description",
      title: "作品內文",
      type: "text",
      rows: 8,
    }),
    defineField({
      name: "descriptionEn",
      title: "英文內文（選填）",
      type: "text",
      rows: 8,
    }),
    defineField({
      name: "images",
      title: "作品照片（拖曳排序，第一張為主圖）",
      type: "array",
      of: [
        defineArrayMember({
          type: "image",
          options: { hotspot: true },
          fields: [{ name: "alt", title: "圖片說明", type: "string" }],
        }),
      ],
      validation: (r) => r.required().min(1),
    }),
    defineField({
      name: "category",
      title: "分類",
      type: "string",
      options: {
        list: [
          "Object",
          "Commission",
          "Study",
          "Journal",
          "Collaboration",
          "Film",
        ],
      },
    }),
    defineField({
      name: "sourceMediaKind",
      title: "原始媒體類型",
      type: "string",
      readOnly: true,
    }),
    defineField({
      name: "materials",
      title: "材質",
      type: "array",
      of: [defineArrayMember({ type: "string" })],
    }),
    defineField({
      name: "status",
      title: "接單狀態",
      type: "string",
      initialValue: "archive",
      options: {
        list: [
          { title: "作品紀錄／詢問", value: "archive" },
          { title: "可訂製", value: "commission" },
          { title: "現貨（另連結商品）", value: "available" },
          { title: "已售出", value: "sold" },
        ],
      },
    }),
    defineField({
      name: "product",
      title: "對應商品（價格與庫存）",
      type: "reference",
      to: [{ type: "product" }],
    }),
    defineField({
      name: "hidden",
      title: "隱藏作品",
      type: "boolean",
      initialValue: false,
    }),
    defineField({
      name: "sourceId",
      title: "IG 貼文 ID",
      type: "string",
      readOnly: true,
    }),
    defineField({
      name: "sourceUrl",
      title: "IG 原始連結",
      type: "url",
      readOnly: true,
    }),
    defineField({
      name: "originalCaption",
      title: "原始 IG 內文（保留備份）",
      type: "text",
      readOnly: true,
    }),
    defineField({
      name: "sortOrder",
      title: "排序（越大越前）",
      type: "number",
      initialValue: 0,
    }),
  ],
  preview: {
    select: { title: "title", subtitle: "category", media: "images.0" },
  },
});
