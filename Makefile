help:
	@echo "Available commands:"
	@echo "  make install  - Install dependencies"
	@echo "  make dev      - Start development server"
	@echo "  make build    - Build for production"
	@echo "  make clean    - Remove node_modules and dist"

install:
	npm install

dev:
	npm run dev  

build:
	npm run build

clean:
	rm -rf node_modules
	rm -rf dist