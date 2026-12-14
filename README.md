# Portfolio Website

## See it locally

1. Extract the ZIP. Open the separate Portfolio Website.html download in Edge for an instant preview.
2. To work with the source, install Node.js 24 LTS from https://nodejs.org and open the extracted folder in VS Code.
3. Choose Terminal → New Terminal. Run `npm ci` once to install packages.
4. Run `npm run dev` and open the Local address printed in the terminal. Press Ctrl+C to stop.
5. Edit main.jsx for text, links and projects. Edit style.css for colors, typography and the portrait mask. The mask uses the transparency of portrait.webp. Edit Artwork.jsx to customize the project stack logos.
6. Run `npm run build` to create dist/index.html. Open that file directly or run `npm run preview` to check the production version.

## Publish from a personal GitHub account

1. Go to https://github.com/new and create an empty repository named portfolio-website. Private is fine. Leave the README option off.
2. Choose uploading an existing file. Drag in the extracted source files together, including portrait.webp and both package files. Keep package.json and index.html at the top level. Skip node_modules and dist. Commit the changes.
3. Sign in at https://vercel.com/new with GitHub. Select Hobby if eligible for personal, non-commercial use. Review limits at https://vercel.com/docs/plans/hobby.
4. Allow access to this repository and choose Import. Select Vite, keep the root directory at the repository root, use npm run build and output directory dist. No environment variables are needed.
5. Click Deploy. Open the assigned .vercel.app address and test the menu, email and profile links before sharing. The page makes your photo and email public.
6. For updates, edit main.jsx on GitHub with the pencil button and commit to the production branch (usually main). Vercel automatically builds connected production branch changes. Check Deployments for the result.
