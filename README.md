# Setup (Angular 17+)

```bash
ng new kia-supp-estimation --standalone --routing=false --style=css
cd kia-supp-estimation
rm -rf src/app src/main.ts
# copy from this folder:  src/app, src/environments, src/main.ts, src/styles.css, proxy.conf.json
ng serve --proxy-config proxy.conf.json
```
Open http://localhost:4200
