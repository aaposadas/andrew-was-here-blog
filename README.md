# Andrew Was Here | Personal Blog

A personal blog built with **Next.js 15**, **Tailwind CSS**, and **Contentful CMS**.
This project showcases blog posts, server-side rendering, dark/light theme toggling, and interactive **Lottie animations** in the footer.

[![Next.js](https://img.shields.io/badge/Next.js-15-black?style=flat-square&logo=next.js)](https://nextjs.org/)
[![Tailwind CSS](https://img.shields.io/badge/Tailwind_CSS-4-blue?style=flat-square&logo=tailwind-css)](https://tailwindcss.com/)
[![Contentful](https://img.shields.io/badge/Contentful-CMS-202933?style=flat-square&logo=contentful&logoColor=white)](https://www.contentful.com/)
[![TypeScript](https://img.shields.io/badge/TypeScript-5.9-blue?style=flat-square&logo=typescript)](https://www.typescriptlang.org/)

---

## 🚀 Demo

[View the live blog](https://andrew-was-here-blog.vercel.app/) · [Andrew's professional portfolio](https://andrew-posadas.dev)

---

## ✨ Features

- ✅ Responsive personal homepage
- ✅ Blog listing powered by Contentful CMS
- ✅ Server-side rendered blog pages for fast loading
- ✅ Dark/Light theme toggle with smooth transition
- ✅ Animated **Lottie footer** with dynamic stars
- ✅ Responsive images using `next/image` and Tailwind breakpoints

---

## 🛠 Tech Stack

| Technology     | Purpose                                             |
| -------------- | --------------------------------------------------- |
| Next.js 15     | React framework with App Router & server components |
| Tailwind CSS   | Utility-first CSS for responsive design             |
| Contentful CMS | Headless CMS for blog content                       |
| Lottie         | Animated footer graphics                            |
| TypeScript     | Type-safe JavaScript                                |

---

## 🏁 Getting Started

1. **Clone the repository**

```bash
git clone https://github.com/aaposadas/andrew-was-here-blog.git
cd andrew-was-here-blog
```

2. **Install dependencies**

```bash
npm install
# or yarn
```

3. **Add environment variables**
   Create a `.env.local` file in the root:

```env
NEXT_PUBLIC_SITE_URL=http://localhost:3000
CONTENTFUL_SPACE_ID=your_space_id
CONTENTFUL_ACCESS_TOKEN=your_access_token
```

4. **Run the development server**

```bash
npm run dev
# or yarn dev
```

5. **Open the app**
   Visit [http://localhost:3000](http://localhost:3000)

---

## 🎯 Usage

- Navigate to the homepage to view your profile and blog list.
- Click a blog title to read the full post.
- Toggle dark/light mode using the button in the footer.
- Enjoy dynamic **Lottie star animations** and responsive layouts on all screen sizes.

---

## 📂 Folder Structure

```
app/                # Next.js App Router pages
  ├─ posts/         # Blog post dynamic routes
  └─ page.tsx       # Home page
api/                # Serverless API routes
  └─ posts/         # API endpoints for blog posts
components/         # Reusable UI components
public/             # Static assets (images)
```

---

## 🔮 Future Improvements

- Pagination for blog posts
- Client-side search/filter for blog listing
- Further Lottie animation optimization
- SEO and OpenGraph enhancements
- loading animation/splash screen

---

## Author

Andrew Posadas · [GitHub](https://github.com/aaposadas) · [Portfolio](https://andrew-posadas.dev)
