echo "Building the project..."
npm run build

cd dist

git init

git add -A

git commit -m 'Deploy business card project'

git push -f https://github.com/venkitta/scrimba-solo-projects.git HEAD:gh-pages

cd ..

echo "Deployment complete!"