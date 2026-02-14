.PHONY: install dev build test typecheck lint go-test go-test-race

install:
	pnpm install

dev:
	pnpm dev

build:
	pnpm build

test:
	pnpm test

typecheck:
	pnpm typecheck

lint:
	pnpm lint

go-test:
	cd services/bot-engine && go test ./...
	cd services/market-data && go test ./...

go-test-race:
	cd services/bot-engine && go test -race ./...
	cd services/market-data && go test -race ./...
