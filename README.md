# Wjood Soap

صفحة هبوط لصابون وجود الطبيعي: أربع فصول بتتغيّر مع السكرول (البداية، المكونات، الفوائد، تسوّق)، والصابونة بتتحرك بينهم، وفيه سلة تجريبية.

React 19 + TypeScript + Vite + Tailwind CSS v4 + Motion.

## التشغيل

```bash
npm install
npm run dev
```

للبناء: `npm run build` (الناتج في `dist/`).

## فين إيه

| الملف | فيه إيه |
| --- | --- |
| `src/content.ts` | **كل النصوص والألوان والسعر**: ابدأ من هنا لأي تعديل في الكلام |
| `src/App.tsx` | الصفحة: الهيدر، شريط التقدّم، ربط السكرول بالفصول، السلة |
| `src/sections/` | الفصول الأربعة: `Hero`, `Ingredients`, `Benefits`, `Shop` |
| `src/components/FloatingSoap.tsx` | الصابونة ومكانها وحجمها ودورانها في كل فصل |
| `src/components/Frame.tsx` | الطبقة اللي بتظهر وتختفي مع السكرول |
| `src/components/CartDialog.tsx` | درج السلة |
| `src/components/Icon.tsx` | الأيقونات (SVG) |
| `src/styles.css` | الخطوط (Amiri, Tajawal, Cormorant Garamond) والأنيميشن |
| `src/assets/` | اللوجو وصورة الصابونة |

## ملاحظات

- المشروع ده اتعاد بناؤه من النسخة المنشورة على Figma Make، والشكل مطابق لها.
- السلة تجريبية: مفيش دفع، وبتتمسح لما الصفحة تتقفل.
- اللي بيفضّلوا تقليل الحركة في إعدادات الجهاز بتظهرلهم الفصول من غير أنيميشن.

## النشر على GitHub Pages

الموقع بيتبني ويتنشر لوحده مع كل push على `main` عن طريق `.github/workflows/deploy.yml`.
لازم في إعدادات الريبو: **Settings ← Pages ← Source** تختار **GitHub Actions**.

الرابط: https://salmamontasser.github.io/wjood-soap/
