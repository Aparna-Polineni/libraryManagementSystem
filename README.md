Building a MEAN stack application (MongoDB, Express, Angular, Node.js) - Library Management System.

Four Layers:
    Database : 
                Technology - MongoDB
                Language - NA (NoSQL)
                Purpose - Store books, users, loans.
    Backend : 
                Technology - Node.js + Express
                Language - Javascript 
                Purpose - REST API endpoints, authentication, CRUD operations.
    Frontend :
                Technology - Angular 
                Language - Typescript
                Purpose - UI Component, feature modules, service calls to backend APIs.
    Build Tools:
                Technology - Webpack + TypeScript
                Language - JavaScript/TypeScript
                Purpose - Compile TypeScript -> JavaScript, bundle modules, dev server.

Initialize packages for both frontend and backend by running the command "npm init -y" which will manually set up package.json files separately.

Run the below command

"npm install @angular/core @angular/common @angular/compiler @angular/platform-browser @angular/platform-browser-dynamic rxjs zone.js"

Next run the below command

"npm install typescript tslib --save-dev"

After that run the below command

"npm install webpack webpack-cli webpack-dev-server ts-loader html-webpack-plugin --save-dev"

Lets work on frontend first.
     frontend/              
    ├── package.json
    ├── tsconfig.json
    ├── webpack.config.js
    └── src/
        ├── index.html
        ├── main.ts
        └── app/
            ├── app.module.ts
            ├── app.component.ts
            ├── app.component.html
            └── modules/
                └── books/
                    ├── books.module.ts
                    ├── books.component.ts
                    └── books.component.html


here is the breakdown:-
    Project Root (frontend/)
        - tsconfig.json -> typeScript compiler configuration
        - webpack.config.js -> Webpack bundling configuration
    Source (frontend/src/)
        - index.html -> the HTML entry point(contains <app-root></app-root>)
        - main.ts -> the app entry point that bootstraps angular(platformBrowserDynamic().bootstrapModule(AppModule))
    App (frontend/src/app/)
        - app.module.ts -> Root Angular module (decorated with @NgModule)
        - app.component.ts -> Root component logic (decorated with @Component)
        - app.component.html -> Root component template.
    Feature Module (frontend/src/app/modules/books/)
        - books.module.ts - feature module for books
        - books.component.ts - books component logic
        - books.component.html - books component template

Add the details for typescript configurations as per tsconfig.json file

Later add required webpack configurations as well in webpack.config.json

week 2 - CRUD operations implementation for books, user authentication with JWT and frontend integration via Angular.

Features implemented:
Backend:

Frontend: