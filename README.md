# Wjood Soap

صفحة هبوط لصابون وجود الطبيعي: أربع فصول بتتغيّر مع السكرول (البداية، المكونات، الفوائد، تسوّق)، والصابونة بتتحرك بينهم، وفيه سلة تجريبية.

React 19 + TypeScript + Vite + Tailwind CSS v4 + Motion.

**الموقع:** https://salmamontasser.github.io/wjood-soap/

## الريبو متقسّم إزاي

- `source/`: الكود (المشروع اللي بتعدّل فيه).
- `index.html` و `assets/` و `favicon.png` في الجذر: الموقع بعد البناء، وده اللي GitHub Pages بينشره. **ما تعدّلش فيهم بإيدك.**

## التشغيل والتعديل

```bash
cd source
npm install
npm run dev
```

بعد ما تخلص تعديل، ابني الموقع عشان النسخة المنشورة تتحدّث، وبعدين اعمل commit و push:

```bash
cd source
npm run build
```

## فين إيه

| الملف (جوه `source/`) | فيه إيه |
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

