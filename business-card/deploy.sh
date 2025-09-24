echo "Building the project..."
npm run build

mkdir -p temp-deploy/business-card

cp -r dist/* temp-deploy/business-card/

cd temp-deploy

git init

git add -A

git commit -m 'Deploy business card project to /business-card'

git push -f https://github.com/Venkitta/scrimba-solo-projects.git HEAD:gh-pages

cd ..
rm -rf temp-deploy

echo "Deployment complete! Site will be at /business-card/"