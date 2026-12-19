import { copyFileSync, renameSync } from 'node:fs'

// Preserve the React bundle for classic and recruiter routes.
renameSync('dist/index.html', 'dist/classic.html')
for (const file of ['index.html','upgrades.js','upgrades.css']) {
  copyFileSync('docs/' + file, 'dist/' + file)
}
