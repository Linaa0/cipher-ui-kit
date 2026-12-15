# Using the kit in Cipher products

The kit is one repo. Every product (Land, Capital, Permit) is its own app in its own repo, with a copy of the kit inside it.

- **The site**, https://cipher-ui-kit.vercel.app, is the manual: look a component up, read when to use it, copy the code.
- **This repo** is where the components are changed. Nowhere else.
- **Each app** gets its copy with `scripts/sync.mjs`, and gets updates by running the same script again.

## Start a new app

You need Node 22 or newer and Git. Put the kit and your apps side by side in one folder.

```bash
git clone https://github.com/Linaa0/cipher-ui-kit.git
npx create-next-app@16 cipher-land --ts --tailwind --app --no-src-dir --import-alias "@/*"
cd cipher-ui-kit
node scripts/sync.mjs ../cipher-land
cd ../cipher-land
npm install
```

Delete `app/globals.css` and replace `app/layout.tsx` with this. Set `data-product` to `land`, `capital` or `permit`.

```tsx
import type { Metadata } from "next";
import type { ReactNode } from "react";
import { GeistSans } from "geist/font/sans";
import { GeistMono } from "geist/font/mono";
import { MotionProvider } from "@/components/motion/MotionProvider";
import "./cipher.css";

export const metadata: Metadata = { title: "Cipher Land" };

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html
      lang="en"
      data-theme="dark"
      data-density="comfortable"
      data-product="land"
      className={`${GeistSans.variable} ${GeistMono.variable}`}
    >
      <body>
        <MotionProvider>{children}</MotionProvider>
      </body>
    </html>
  );
}
```

Then build pages from kit components, for example `app/page.tsx`:

```tsx
import { Button } from "@/components/ui";
import { SealBadge } from "@/components/cipher";

export default function Home() {
  return (
    <main className="grid justify-items-start gap-6 p-8">
      <h1 className="text-h2 text-fg">My land titles</h1>
      <SealBadge state="verified" />
      <Button variant="primary">Verify a title</Button>
    </main>
  );
}
```

Commit the copied files with the app. `cipher-kit.json` records which version of the kit the app has.

## What belongs to whom

| In an app | Who changes it |
| --- | --- |
| `components/ui`, `cipher`, `seal`, `motion`, `brand`, `icon`, `surface`, `blocks` | The kit. Replaced on every sync |
| `tokens`, `public/brand`, `app/cipher.css`, `cipher-kit.json` | The kit. Replaced on every sync |
| `app` pages, and your own folders such as `components/land` | The app |

An edit made to a kit folder inside an app is lost at the next sync. Make it here instead.

## Change or add something

1. Make a branch in this repo. Change the component, or the value in `tokens/tokens.json` followed by `npm run tokens`.
2. Check it on the site with `npm run dev`, then add a line to `CHANGELOG.md` and raise the version in `package.json`.
3. Open a pull request so a teammate sees it before every product gets it.
4. After it is merged, update each app: `git pull` in the kit, `node scripts/sync.mjs ../cipher-land`, `npm install` in the app, look at the changes with `git diff`, commit.

## When to add to the kit

Needed by two products, or part of the Cipher look: put it in the kit. Needed by one screen in one product: keep it in that app, built from kit components and token classes (`bg-raised`, `text-fg-secondary`, `border-line`).

## Apps that are not React

A Flutter or other native app cannot use the components. It can use the values in `tokens/tokens.json` and the logos and seals in `brand`.
