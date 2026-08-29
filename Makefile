.PHONY: install build dev-backend dev-frontend test clean

install:
 npm install

build:
 npm run build

dev-backend:
 npm run dev:backend

dev-frontend:
 npm run dev:frontend

test:
 npm test

clean:
 rm -rf node_modules dist .turbo
